"use strict";
// ④ 异域奖励专属页签与数据源辅助：
// 整合 6 部官方战役模组 + 9 部第三方扩展/模组的全部异域武器、异域系统、异域 NHP、异域改装、驾驶员装备与战役奖励。
// 所有只读筛选状态留在 exoticUiState；授予记录存于角色档案 p.exoticUnlocked 与 p.exoticRewards。

const EXO_CATS = [
	{ id: "all", label: "全部" },
	{ id: "weapon", label: "机甲武器" },
	{ id: "system", label: "系统与 NHP" },
	{ id: "mod", label: "武器改装" },
	{ id: "pilot_gear", label: "驾驶员装备" },
	{ id: "reward", label: "核心奖励与战役特权" },
];

const EXO_REWARD_SUBTYPES = {
	core_bonus: "异域核心奖励",
	permanent_reward: "永久战役奖励",
	salvage_reserve: "回收装备 / 战役储备",
	exotic_frame_note: "异域变体骨架档案",
};

const exoticUiState = {
	cat: "all",       // all | weapon | system | mod | pilot_gear | reward
	group: "all",     // all | official | thirdparty
	pack: "",         // "" | pack.id
	q: "",
	nhpOnly: false,
	countsOnly: false,
	grantedOnly: false,
	equippedOnly: false,
};

function exoData() {
	return (typeof window !== "undefined" && window.LANCER_EXOTICS) || { packs: [], weapons: [], systems: [], mods: [], pilot_gear: [], rewards: [] };
}

function exoPackMap() {
	return Object.fromEntries(exoData().packs.map(pk => [pk.id, pk]));
}

function allExoticEntries() {
	const ex = exoData();
	return [
		...ex.weapons.map(it => ({ kind: "weapon", it })),
		...ex.systems.map(it => ({ kind: "system", it })),
		...ex.mods.map(it => ({ kind: "mod", it })),
		...ex.pilot_gear.map(it => ({ kind: "pilot_gear", it })),
		...ex.rewards.map(it => ({ kind: "reward", it })),
	];
}

function isExoticGranted(p, id, kind) {
	if (!p) return false;
	if (kind === "reward") return (p.exoticRewards || []).includes(id);
	return (p.exoticUnlocked || []).includes(id);
}

function isExoticEquipped(p, m, it, kind) {
	if (!p || !it) return false;
	if (kind === "reward") return (p.exoticRewards || []).includes(it.id);
	if (kind === "pilot_gear") {
		const g = p.gear || {};
		return g.armor === it.id || (g.weapons || []).includes(it.id) || (g.items || []).includes(it.id);
	}
	if (!m) return false;
	if (kind === "system") return (m.systems || []).includes(it.id);
	if (kind === "weapon") return equippedWeapons(p, m).some(e => e.w.id === it.id);
	if (kind === "mod") return equippedWeapons(p, m).some(e => (e.mods || (e.mod ? [e.mod] : [])).some(md => md.id === it.id));
	return false;
}

function exoticItemMatches(entry, p, m) {
	const s = exoticUiState;
	const { kind, it } = entry;
	if (s.cat !== "all" && kind !== s.cat) return false;
	if (s.group === "official" && !it.official) return false;
	if (s.group === "thirdparty" && it.official) return false;
	if (s.pack && it.pack !== s.pack) return false;
	if (s.nhpOnly) {
		const isAi = it.is_nhp || it.type === "AI" || (it.tags || []).some(t => t.id === "tg_ai");
		if (!isAi) return false;
	}
	if (s.countsOnly && !it.counts_as_exotic) return false;
	if (s.grantedOnly && !isExoticGranted(p, it.id, kind)) return false;
	if (s.equippedOnly && !isExoticEquipped(p, m, it, kind)) return false;
	const q = s.q.trim().toLocaleLowerCase();
	if (!q) return true;
	const words = q.split(/\s+/);
	const hay = [
		it.zh_name || "",
		it.name || "",
		it.pack_name || "",
		it.official ? "官方 官模" : "第三方",
		it.is_nhp ? "nhp ai" : "",
		kind === "weapon" ? `${T.mount[it.mount] || ""} ${T.wtype[it.type] || ""}` : "",
		kind === "reward" ? (EXO_REWARD_SUBTYPES[it.subtype] || "") : "",
		tagsPlain(it.tags),
		stripHtml(it.effect || ""),
		stripHtml(it.on_hit || ""),
		stripHtml(it.on_crit || ""),
		stripHtml(it.on_attack || ""),
		stripHtml(actsHtml(it)),
		it.description || "",
	].join(" ").toLocaleLowerCase();
	return words.every(w => hay.includes(w));
}

function exoticFilterActive() {
	const s = exoticUiState;
	return !!(s.cat !== "all" || s.group !== "all" || s.pack || s.q.trim() || s.nhpOnly || s.countsOnly || s.grantedOnly || s.equippedOnly);
}

function exoticMetaLine(entry, p, m) {
	const { kind, it } = entry;
	if (kind === "weapon") {
		const prof = it.profiles?.[0] || it;
		const parts = [
			`${T.mount[it.mount] || it.mount}${T.wtype[it.type] || it.type}`,
			summaryRangeText(it, prof),
			summaryDmgText(it, prof),
			it.sp ? `${it.sp} SP` : "0 SP",
		].filter(Boolean);
		return `${esc(parts.join(" · "))} ${tagsHtml(it.tags)}`;
	}
	if (kind === "system") {
		const parts = [
			it.is_nhp ? "异域 NHP" : (T.stype[it.type] || "机甲系统"),
			`${it.sp || 0} SP`,
		];
		return `${esc(parts.join(" · "))} ${tagsHtml(systemTags(it, p, m))}`;
	}
	if (kind === "mod") {
		const restr = modRestrictionsText(it);
		const parts = ["武器改装", `${it.sp || 0} SP`, restr].filter(Boolean);
		return `${esc(parts.join(" · "))} ${tagsHtml(limitedTags(it.tags, p, m))}`;
	}
	if (kind === "pilot_gear") {
		const kindLbl = { Armor: "驾驶员装甲", Weapon: "驾驶员武器", Gear: "驾驶员装备" }[it.type] || "驾驶员装备";
		const parts = [
			kindLbl,
			it.range ? rngText(it.range) : "",
			it.damage ? dmgText(it.damage) : "",
			armorText(it),
			pilotGearActionText(it),
		].filter(Boolean);
		return `${esc(parts.join(" · "))} ${tagsHtml(it.tags)}`;
	}
	const subLbl = EXO_REWARD_SUBTYPES[it.subtype] || "战役奖励";
	return `${esc(subLbl)} ${tagsHtml(it.tags)}`;
}

function exoticBodyHtml(entry, p, m) {
	const { kind, it } = entry;
	let h = "";
	if (kind === "weapon") {
		if (it.effect) h += `<p>${it.effect}</p>`;
		if (it.on_attack) h += `<p><b>攻击时：</b>${txt(it.on_attack)}</p>`;
		if (it.on_hit) h += `<p><b>命中时：</b>${txt(it.on_hit)}</p>`;
		if (it.on_crit) h += `<p><b>会心一击时：</b>${txt(it.on_crit)}</p>`;
		if (it.profiles?.length) {
			h += it.profiles.map(pf => `<div class="blk"><div class="blk-h">${esc(pf.name)}</div><div class="wstat">${esc([rngText(pf.range), dmgText(pf.damage)].filter(Boolean).join(" · "))} ${tagsHtml(pf.tags)}</div>${pf.effect ? `<p>${pf.effect}</p>` : ""}</div>`).join("");
		}
		h += actsHtml(it);
	} else {
		if (it.effect) h += `<div class="exo-eff">${it.effect}</div>`;
		h += actsHtml(it);
	}
	return h || '<p class="muted">—</p>';
}

function exoticCardHtml(entry, p, m) {
	const { kind, it } = entry;
	const granted = isExoticGranted(p, it.id, kind);
	const equipped = isExoticEquipped(p, m, it, kind);
	const isAi = !it.is_nhp && (it.type === "AI" || (it.tags || []).some(t => t.id === "tg_ai"));

	const badges = [];
	if (it.is_nhp) badges.push('<span class="tag exo-nhp">异域 NHP</span>');
	else if (it.counts_as_exotic) badges.push('<span class="tag exo">异域</span>');
	else badges.push('<span class="tag exo-free" title="此项不计入 2 件异域装备安装上限">不占异域槽</span>');
	if (isAi) badges.push('<span class="tag exo-ai">AI</span>');
	if (granted) badges.push('<span class="tag exo-granted">已授予</span>');
	if (equipped && kind !== "reward") badges.push('<span class="tag exo-equipped">已装</span>');

	const loreText = (it.description || "").trim();
	const pk = exoPackMap()[it.pack];
	const pageNote = it.pdf_page ? `第 ${it.pdf_page} 页` : "";
	const loreHtml = loreText
		? det(`exo-lore-${it.id}`, "风味文本", `<div class="equipment-lore equipment-lore-box">${loreText.split(/\n+/).filter(Boolean).map(s => `<p>${esc(s)}</p>`).join("")}<div class="lore-inline-foot"><span>来源：${esc(pk?.source_book || it.pack_name)}${pageNote ? " · " + pageNote : ""}</span>${typeof openLoreCodex === "function" ? `<button type="button" class="lore-open-btn" data-ui="openLoreCodex" data-lore-id="${esc(it.id)}">在风味典藏中阅读 ↗</button>` : ""}</div></div>`)
		: "";

	let actionButtons = "";
	if (kind === "reward") {
		actionButtons = `<button type="button" class="${granted ? "exo-btn-on" : "primary"}" data-exo="toggleReward" data-id="${esc(it.id)}">${granted ? "✓ 已启用此奖励（点击移除）" : "＋ 授予并启用此奖励"}</button>`;
		if (it.subtype === "exotic_frame_note" && (it.pack === "wallflower" || it.pack === "sotw")) {
			actionButtons += `<button type="button" data-exo="browseFrames">查看机甲骨架图鉴 →</button>`;
		}
	} else {
		actionButtons = `<button type="button" class="${granted ? "exo-btn-on" : ""}" data-exo="grant" data-id="${esc(it.id)}">${granted ? "✓ 已授予此角色" : "＋ 授予此角色"}</button>`;
		if (kind === "system") {
			const installed = (m?.systems || []).includes(it.id);
			actionButtons += `<button type="button" class="${installed ? "danger" : "primary"}" data-exo="toggleSys" data-id="${esc(it.id)}">${installed ? "从当前机甲卸下" : "装入当前机甲"}</button>`;
		} else if (kind === "weapon" || kind === "mod") {
			actionButtons += `<button type="button" class="primary" data-exo="goMechWeapon" data-id="${esc(it.id)}">${equipped ? "已装配 · 前往机甲调整 →" : "授予并前往机甲选装 →"}</button>`;
		} else if (kind === "pilot_gear") {
			actionButtons += `<button type="button" class="${equipped ? "danger" : "primary"}" data-exo="togglePilotGear" data-id="${esc(it.id)}">${equipped ? "从驾驶员卸下" : "装备给驾驶员"}</button>`;
		}
	}

	return `<article class="exo-card ${granted ? "is-granted" : ""} ${equipped ? "is-equipped" : ""}" data-exo-card="${esc(it.id)}">
		<div class="exo-card-head">
			<div class="exo-card-title">
				<b>${esc(it.zh_name || it.name)}</b>
				${it.name && it.name !== it.zh_name ? `<small>${esc(it.name)}</small>` : ""}
			</div>
			<div class="exo-badges">${badges.join("")}${pageNote ? `<span class="exo-page">${esc(pageNote)}</span>` : ""}</div>
		</div>
		<div class="wstat exo-meta">${exoticMetaLine(entry, p, m)}</div>
		<div class="desc exo-body">${exoticBodyHtml(entry, p, m)}</div>
		${loreHtml}
		<div class="exo-card-actions">${actionButtons}</div>
	</article>`;
}

function renderExotics(p) {
	const m = M();
	const ex = exoData();
	const all = allExoticEntries();
	const s = exoticUiState;
	const sum = typeof mechExoticSummary === "function" ? mechExoticSummary(p, m) : { used: 0, cap: 2, entries: [] };
	const grantedCount = (p.exoticUnlocked || []).length + (p.exoticRewards || []).length;

	const prevCtx = STAT_CTX;
	const st = m && FRAMES[m.frame] ? mechStats(p, m) : null;
	STAT_CTX = st ? { ...st, grit: LV(p.ll).grit, drone_hp: staticBonus(p, m, "drone_hp"), deployable_hp: staticBonus(p, m, "deployable_hp") } : { grit: LV(p.ll).grit };

	try {
		// 按类别统计（在当前来源/模组条件下）
		const catCounts = {};
		for (const c of EXO_CATS) {
			catCounts[c.id] = all.filter(e => {
				if (c.id !== "all" && e.kind !== c.id) return false;
				if (s.group === "official" && !e.it.official) return false;
				if (s.group === "thirdparty" && e.it.official) return false;
				if (s.pack && e.it.pack !== s.pack) return false;
				return true;
			}).length;
		}

		const visiblePacks = ex.packs.filter(pk => s.group === "all" || (s.group === "official" ? pk.official : !pk.official));
		const packItemCounts = Object.fromEntries(visiblePacks.map(pk => [pk.id, all.filter(e => e.it.pack === pk.id).length]));
		const filtered = all.filter(e => exoticItemMatches(e, p, m));

		// 按模组分组渲染
		const grouped = [];
		for (const pk of visiblePacks) {
			const items = filtered.filter(e => e.it.pack === pk.id);
			if (items.length) grouped.push({ pk, items });
		}

		const slotPills = sum.entries.length
			? sum.entries.map(e => `<span class="exo-slot-pill">${esc(e.name)}${e.note ? ` <small>${esc(e.note)}</small>` : ""}</span>`).join("")
			: '<span class="muted">当前机甲尚未占用异域装备槽位</span>';

		const statusBar = `<section class="exo-status-bar">
			<div class="exo-status-main">
				<div class="exo-kpi">
					<span class="exo-kpi-lbl">已授予当前角色</span>
					<strong>${grantedCount} <small>项</small></strong>
				</div>
				<div class="exo-kpi ${sum.used > sum.cap ? "over" : sum.used === sum.cap ? "full" : ""}">
					<span class="exo-kpi-lbl">异域装备上限（${esc(m?.name || "当前机甲")}）</span>
					<strong>${sum.used} / ${sum.cap}</strong>
				</div>
				<div class="exo-slot-list">${slotPills}</div>
			</div>
			<div class="exo-status-right">
				<label class="chk"><input type="checkbox" data-exo-f="grantedOnly" ${s.grantedOnly ? "checked" : ""}>只看已授予</label>
				<label class="chk"><input type="checkbox" data-exo-f="equippedOnly" ${s.equippedOnly ? "checked" : ""}>只看已装备</label>
				${db.ignoreLimits ? '<span class="tag exo-gm">GM 模式：全部可选装</span>' : ""}
			</div>
		</section>`;

		const ruleTip = `<details class="exo-rule-box" data-open-id="exo-rules-note" ${openSet.has("exo-rules-note") ? "open" : ""}>
			<summary>异域装备通用规则与使用流程（点击展开）</summary>
			<div class="desc">
				<p><b>规则要点：</b>异域装备为传统牌照体系之外的战役奖励，不提升 LL、不计入核心奖励所需的牌照等级；被摧毁后可如常修理或重新打印，仅可在<b>全面维修</b>时安装或拆卸。角色可拥有任意数量异域装备，但同一时间<b>最多安装 2 件</b>计入上限的异域装备（特例：任意数量 <code>ID-820 训诫</code> 合并计 1 件；<code>黄金之手 + 深红之手</code> 装在同一挂载点计 1 件；<code>“牧歌”登舰外甲</code> 计 1 件而其子武器/装备不计；<code>利安德骑士团勋章</code> 计 1 件）。</p>
				<p><b>车卡器用法：</b>在此页点「授予此角色」后，对应武器/系统/改装即可在「③ 机甲」选装，驾驶员装备可在「① 驾驶员」选用，战役奖励会自动同步到「⑤ 角色卡 / 实战速查卡」与文字角色卡中。</p>
			</div>
		</details>`;

		const nhpCount = ex.systems.filter(x => x.is_nhp).length;
		const aiOnlyCount = all.filter(({ it }) => !it.is_nhp && (it.type === "AI" || (it.tags || []).some(t => t.id === "tg_ai"))).length;
		const toolbar = `<section class="card wide exo-toolbar-card">
			<div class="exo-cat-tabs" role="tablist" aria-label="异域奖励分类">
				${EXO_CATS.map(c => `<button type="button" role="tab" aria-selected="${s.cat === c.id}" class="exo-cat-btn ${s.cat === c.id ? "on" : ""}" data-exo-cat="${c.id}">${c.label}<small>${catCounts[c.id]}</small></button>`).join("")}
			</div>
			<div class="exo-filters">
				<div class="exo-group-seg" role="group" aria-label="来源筛选">
					<button type="button" class="${s.group === "all" ? "on" : ""}" data-exo-group="all">全部 (${ex.packs.length}书)</button>
					<button type="button" class="${s.group === "official" ? "on" : ""}" data-exo-group="official">官方模组 (${ex.packs.filter(x => x.official).length})</button>
					<button type="button" class="${s.group === "thirdparty" ? "on" : ""}" data-exo-group="thirdparty">第三方扩展 (${ex.packs.filter(x => !x.official).length})</button>
				</div>
				<label class="filter-field exo-pack-select">
					<span>指定模组 / 设定书</span>
					<select data-exo-f="pack">
						<option value="">全部模组（${visiblePacks.length} 部）</option>
						${visiblePacks.map(pk => `<option value="${esc(pk.id)}" ${s.pack === pk.id ? "selected" : ""}>${pk.official ? "【官方】" : "【第三方】"}${esc(pk.name)}（${packItemCounts[pk.id]}）</option>`).join("")}
					</select>
				</label>
				<label class="search-field exo-search">
					<span>搜索异域装备 / NHP / 奖励</span>
					<input type="search" data-exo-f="q" value="${esc(s.q)}" placeholder="搜中文名、英文名、NHP、标签、效果或风味…">
				</label>
				<div class="exo-toggles">
					<label class="chk"><input type="checkbox" data-exo-f="nhpOnly" ${s.nhpOnly ? "checked" : ""}>仅看 NHP / AI</label>
					<label class="chk"><input type="checkbox" data-exo-f="countsOnly" ${s.countsOnly ? "checked" : ""}>只看占异域槽位</label>
					<button type="button" data-exo="reset" ${exoticFilterActive() ? "" : "disabled"}>重置筛选</button>
				</div>
			</div>
			<div class="exo-count-row">
				<span class="muted" role="status">当前显示 <b>${filtered.length}</b> / ${all.length} 项（跨越 ${grouped.length} 部书目）</span>
				<span class="muted">含 ${nhpCount} 台异域 NHP、${aiOnlyCount} 件 AI/伙伴单元、${ex.weapons.length} 件机甲武器、${ex.systems.length} 项系统、${ex.mods.length} 件改装、${ex.pilot_gear.length} 件驾驶员装备与 ${ex.rewards.length} 项战役奖励</span>
			</div>
		</section>`;

		const body = grouped.length
			? grouped.map(({ pk, items }) => `<section class="exo-pack-section" data-exo-pack="${esc(pk.id)}">
				<header class="exo-pack-head ${pk.official ? "is-official" : "is-thirdparty"}">
					<div class="exo-pack-title">
						<span class="tag ${pk.official ? "exo-src-off" : "exo-src-3p"}">${pk.official ? "官方模组" : "第三方扩展"}</span>
						<h3>${esc(pk.name)} <small>${esc(pk.en)}</small></h3>
						<span class="cnt">${items.length} 项</span>
					</div>
					<p class="muted exo-pack-meta">${esc(pk.source_book)} · ${esc(pk.spoiler)}</p>
				</header>
				<div class="exo-grid">${items.map(e => exoticCardHtml(e, p, m)).join("")}</div>
			</section>`).join("")
			: '<div class="card wide"><p class="empty-state">没有符合条件的异域装备或战役奖励，试试清空筛选条件或切换来源。</p></div>';

		return `${statusBar}${ruleTip}${toolbar}${body}`;
	} finally {
		STAT_CTX = prevCtx;
	}
}

function grantExoticToPilot(p, id) {
	if (!p) return;
	p.exoticUnlocked = Array.isArray(p.exoticUnlocked) ? p.exoticUnlocked : [];
	if (!p.exoticUnlocked.includes(id)) p.exoticUnlocked.push(id);
}

function toggleExoticGrant(p, id) {
	p.exoticUnlocked = Array.isArray(p.exoticUnlocked) ? p.exoticUnlocked : [];
	if (p.exoticUnlocked.includes(id)) p.exoticUnlocked = p.exoticUnlocked.filter(x => x !== id);
	else p.exoticUnlocked.push(id);
}

function toggleExoticReward(p, id) {
	p.exoticRewards = Array.isArray(p.exoticRewards) ? p.exoticRewards : [];
	if (p.exoticRewards.includes(id)) p.exoticRewards = p.exoticRewards.filter(x => x !== id);
	else p.exoticRewards.push(id);
}

function toggleExoticSystemOnMech(p, m, id) {
	const s = SYSTEMS[id];
	if (!s || !m) return;
	const idx = m.systems.indexOf(id);
	if (idx >= 0) {
		m.systems.splice(idx, 1);
		cleanMechSystemRefs(m);
		return;
	}
	grantExoticToPilot(p, id);
	m.systems.push(id);
}

function toggleExoticPilotGear(p, id) {
	const g = GEAR[id];
	if (!g || !p) return;
	grantExoticToPilot(p, id);
	if (g.type === "Armor") {
		p.gear.armor = p.gear.armor === id ? "" : id;
		return;
	}
	if (g.type === "Weapon") {
		const idx = p.gear.weapons.indexOf(id);
		if (idx >= 0) { p.gear.weapons[idx] = ""; return; }
		const empty = p.gear.weapons.findIndex(x => !x);
		if (empty >= 0) p.gear.weapons[empty] = id;
		else p.gear.weapons[p.gear.weapons.length - 1] = id;
		return;
	}
	if (g.type === "Gear") {
		const idx = p.gear.items.indexOf(id);
		if (idx >= 0) { p.gear.items[idx] = ""; return; }
		const empty = p.gear.items.findIndex(x => !x);
		if (empty >= 0) p.gear.items[empty] = id;
		else p.gear.items[p.gear.items.length - 1] = id;
	}
}

// ---------- 事件委托 ----------
if (typeof document !== "undefined") {
	document.addEventListener("input", e => {
		if (e.target.dataset?.exoF === "q") {
			exoticUiState.q = e.target.value;
			const pos = e.target.selectionStart;
			render();
			const next = document.querySelector('[data-exo-f="q"]');
			if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (_) {} }
		}
	});
	document.addEventListener("change", e => {
		const fk = e.target.dataset?.exoF;
		if (!fk || fk === "q") return;
		if (e.target.type === "checkbox") exoticUiState[fk] = e.target.checked;
		else exoticUiState[fk] = e.target.value;
		render();
	});
	document.addEventListener("click", e => {
		const catBtn = e.target.closest("[data-exo-cat]");
		if (catBtn) { exoticUiState.cat = catBtn.dataset.exoCat; return render(); }
		const grpBtn = e.target.closest("[data-exo-group]");
		if (grpBtn) {
			exoticUiState.group = grpBtn.dataset.exoGroup;
			// 若当前选定模组不在新来源分组中，自动重置 pack
			const pk = exoPackMap()[exoticUiState.pack];
			if (pk && ((exoticUiState.group === "official" && !pk.official) || (exoticUiState.group === "thirdparty" && pk.official))) {
				exoticUiState.pack = "";
			}
			return render();
		}
		const btn = e.target.closest("[data-exo]");
		if (!btn) return;
		const act = btn.dataset.exo, id = btn.dataset.id, p = P(), m = M();
		if (act === "reset") {
			Object.assign(exoticUiState, { cat: "all", group: "all", pack: "", q: "", nhpOnly: false, countsOnly: false, grantedOnly: false, equippedOnly: false });
			return render();
		}
		if (act === "grant") { toggleExoticGrant(p, id); return render(); }
		if (act === "toggleReward") { toggleExoticReward(p, id); return render(); }
		if (act === "toggleSys") { toggleExoticSystemOnMech(p, m, id); return render(); }
		if (act === "togglePilotGear") { toggleExoticPilotGear(p, id); return render(); }
		if (act === "goMechWeapon") {
			grantExoticToPilot(p, id);
			tab = "mech";
			render();
			setTimeout(() => { if (typeof flashAndScrollTo === "function") flashAndScrollTo("#card-mech-weapons"); }, 30);
			return;
		}
		if (act === "browseFrames") {
			tab = "mech";
			if (typeof frameBrowse === "object" && frameBrowse) frameBrowse.open = true;
			render();
			setTimeout(() => document.querySelector(".frame-catalog")?.scrollIntoView?.({ block: "start" }), 30);
		}
	});
	document.addEventListener("click", e => {
		const jump = e.target.closest?.('[data-ui="openExoticsCat"]');
		if (!jump) return;
		if (typeof closeWeaponTable === "function") closeWeaponTable();
		if (typeof closeSystemLibrary === "function") closeSystemLibrary();
		exoticUiState.cat = jump.dataset.exoJump || "all";
		if (P().wizard != null) P().wizard = null;
		tab = "exotic";
		window.scrollTo?.(0, 0);
		render();
	});
}
