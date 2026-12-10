"use strict";
// ④ 异域奖励专属页签与数据源辅助：
// 整合 6 部官方战役模组 + 8 部第三方扩展/模组的全部异域武器、异域系统、异域 NHP、异域改装与驾驶员装备。
// 所有只读筛选状态留在 exoticUiState；授予记录存于角色档案 p.exoticUnlocked。

const EXO_CATS = [
	{ id: "all", label: "全部" },
	{ id: "weapon", label: "机甲武器" },
	{ id: "system", label: "系统与 NHP" },
	{ id: "mod", label: "武器改装" },
	{ id: "pilot_gear", label: "驾驶员装备" },
];

const exoticUiState = {
	cat: "all",       // all | weapon | system | mod | pilot_gear
	group: "all",     // all | official | thirdparty
	pack: "",         // "" | pack.id
	q: "",
	nhpOnly: false,
	countsOnly: false,
	grantedOnly: false,
	equippedOnly: false,
	view: "grid",     // grid | list
	expandAll: false, // 展开卡片内所有折叠动作/详述
};

function exoData() {
	return (typeof window !== "undefined" && window.LANCER_EXOTICS) || { packs: [], weapons: [], systems: [], mods: [], pilot_gear: [] };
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
	];
}

function isExoticGranted(p, id) {
	if (!p) return false;
	return (p.exoticUnlocked || []).includes(id);
}

function isExoticEquipped(p, m, it, kind) {
	if (!p || !it) return false;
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

// 异域卡片内部隐藏冗余的 tg_exotic 标签（卡片右上角已有紫金「异域 / 异域 NHP」徽章）
function exoCardTagsHtml(tags) {
	return tagsHtml((tags || []).filter(t => t.id !== "tg_exotic"));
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
	if (s.grantedOnly && !isExoticGranted(p, it.id)) return false;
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

function exoticStatChips(entry, p, m) {
	const { kind, it } = entry;
	const chip = (txtVal, cls = "") => `<span class="exo-chip ${cls}">${esc(txtVal)}</span>`;
	const chips = [];
	let tagMarkup = "";
	if (kind === "weapon") {
		const prof = it.profiles?.[0] || it;
		chips.push(chip(`${T.mount[it.mount] || it.mount}${T.wtype[it.type] || it.type}`, "is-kind"));
		const rng = summaryRangeText(it, prof);
		const dmg = summaryDmgText(it, prof);
		if (rng) chips.push(chip(rng, "is-rng"));
		if (dmg) chips.push(chip(dmg, "is-dmg"));
		if (it.sp) chips.push(chip(`${it.sp} SP`, "is-sp"));
		tagMarkup = exoCardTagsHtml(it.tags);
	} else if (kind === "system") {
		chips.push(chip(it.is_nhp ? "异域 NHP" : (T.stype[it.type] || "机甲系统"), "is-kind"));
		chips.push(chip(`${it.sp || 0} SP`, "is-sp"));
		tagMarkup = exoCardTagsHtml(systemTags(it, p, m));
	} else if (kind === "mod") {
		chips.push(chip("武器改装", "is-kind"));
		chips.push(chip(`${it.sp || 0} SP`, "is-sp"));
		const restr = modRestrictionsText(it);
		if (restr) chips.push(chip(restr, "is-restr"));
		tagMarkup = exoCardTagsHtml(limitedTags(it.tags, p, m));
	} else if (kind === "pilot_gear") {
		const kindLbl = { Armor: "驾驶员装甲", Weapon: "驾驶员武器", Gear: "驾驶员装备" }[it.type] || "驾驶员装备";
		chips.push(chip(kindLbl, "is-kind"));
		if (it.range) chips.push(chip(rngText(it.range), "is-rng"));
		if (it.damage) chips.push(chip(dmgText(it.damage), "is-dmg"));
		const arm = armorText(it);
		if (arm) chips.push(chip(arm, "is-dmg"));
		const act = pilotGearActionText(it);
		if (act) chips.push(chip(act, "is-sp"));
		tagMarkup = exoCardTagsHtml(it.tags);
	}
	return `<div class="exo-meta"><div class="exo-chips">${chips.join("")}</div>${tagMarkup ? `<span class="exo-meta-sep" aria-hidden="true"></span><div class="exo-tag-row">${tagMarkup}</div>` : ""}</div>`;
}

function exoticProfilesTableHtml(profiles) {
	if (!profiles?.length) return "";
	return `<div class="exo-prof-list">${profiles.map(pf => {
		const rng = rngText(pf.range);
		const dmg = dmgText(pf.damage);
		const tags = exoCardTagsHtml(pf.tags);
		return `<div class="exo-prof-item">
			<div class="exo-prof-top">
				<span class="exo-prof-name">${esc(pf.name || "")}</span>
				<span class="exo-prof-stats">${rng ? `<span class="exo-prof-rng">${esc(rng)}</span>` : ""}${dmg ? `<span class="exo-prof-dmg">${esc(dmg)}</span>` : ""}</span>
			</div>
			${tags ? `<div class="exo-prof-tags">${tags}</div>` : ""}
		</div>`;
	}).join("")}</div>`;
}

function exoticBodyHtml(entry) {
	const { kind, it } = entry;
	const subBlocks = actsHtml(it);
	const subCount = asList(it.actions).length + asList(it.deployables).length;
	let mainHtml = "";

	if (kind === "weapon") {
		if (it.effect) mainHtml += `<p>${it.effect}</p>`;
		if (it.on_attack) mainHtml += `<p><b>攻击时：</b>${txt(it.on_attack)}</p>`;
		if (it.on_hit) mainHtml += `<p><b>命中时：</b>${txt(it.on_hit)}</p>`;
		if (it.on_crit) mainHtml += `<p><b>会心一击时：</b>${txt(it.on_crit)}</p>`;
		if (it.profiles?.length) mainHtml += exoticProfilesTableHtml(it.profiles);
	} else if (it.effect) {
		mainHtml += `<div class="exo-eff">${it.effect}</div>`;
	}

	// 避免单个多动作或长列表卡片把整行卡片拉得过高：有较多动作/部署物或极长段落时收进干净的折叠区
	const subPlainLen = stripHtml(subBlocks).length;
	const shouldFoldSub = !!subBlocks && !exoticUiState.expandAll && (subCount >= 2 || (mainHtml && subPlainLen > 120) || (it.profiles?.length && subCount >= 1));
	let subHtml = "";
	if (subBlocks) {
		if (shouldFoldSub) {
			const names = [...asList(it.actions).map(a => a.name), ...asList(it.deployables).map(d => d.name)].filter(Boolean);
			const summaryLabel = names.length ? `展开动作与部署（${names.join(" / ")}）` : `展开动作与部署（${subCount} 项）`;
			subHtml = det(`exo-sub-${it.id}`, summaryLabel, subBlocks);
		} else {
			subHtml = `<div class="exo-sub-blocks">${subBlocks}</div>`;
		}
	}

	return (mainHtml || (!subHtml ? '<p class="muted">—</p>' : "")) + subHtml;
}

function exoticActionButtonsHtml(entry, p, m) {
	const { kind, it } = entry;
	const granted = isExoticGranted(p, it.id);
	const equipped = isExoticEquipped(p, m, it, kind);
	let btns = `<button type="button" class="${granted ? "exo-btn-on" : "exo-btn-ghost"}" data-exo="grant" data-id="${esc(it.id)}">${granted ? "✓ 已授予" : "＋ 授予角色"}</button>`;
	if (kind === "system") {
		const installed = (m?.systems || []).includes(it.id);
		btns += `<button type="button" class="${installed ? "exo-btn-remove" : "exo-btn-accent"}" data-exo="toggleSys" data-id="${esc(it.id)}">${installed ? "从机甲卸下" : "装入当前机甲"}</button>`;
	} else if (kind === "weapon" || kind === "mod") {
		btns += `<button type="button" class="${equipped ? "exo-btn-on" : "exo-btn-accent"}" data-exo="goMechWeapon" data-id="${esc(it.id)}">${equipped ? "已装 · 去调整 →" : "前往机甲选装 →"}</button>`;
	} else if (kind === "pilot_gear") {
		btns += `<button type="button" class="${equipped ? "exo-btn-remove" : "exo-btn-accent"}" data-exo="togglePilotGear" data-id="${esc(it.id)}">${equipped ? "从驾驶员卸下" : "装备给驾驶员"}</button>`;
	}
	return btns;
}

function exoticBadgesHtml(entry, p, m) {
	const { kind, it } = entry;
	const granted = isExoticGranted(p, it.id);
	const equipped = isExoticEquipped(p, m, it, kind);
	const isAi = !it.is_nhp && (it.type === "AI" || (it.tags || []).some(t => t.id === "tg_ai"));
	const badges = [];
	if (it.is_nhp) badges.push('<span class="tag exo-nhp">异域 NHP</span>');
	else if (it.counts_as_exotic) badges.push('<span class="tag exo">异域</span>');
	else badges.push('<span class="tag exo-free" title="此项不计入 2 件异域装备安装上限">不占槽</span>');
	if (isAi) badges.push('<span class="tag exo-ai">AI</span>');
	if (granted) badges.push('<span class="tag exo-granted">已授予</span>');
	if (equipped) badges.push('<span class="tag exo-equipped">已装</span>');
	return badges.join("");
}

function exoticLoreDetailsHtml(it) {
	const loreText = (it.description || "").trim();
	if (!loreText) return "";
	const pk = exoPackMap()[it.pack];
	const pageNote = it.pdf_page ? `第 ${it.pdf_page} 页` : "";
	return det(`exo-lore-${it.id}`, "风味文本", `<div class="equipment-lore equipment-lore-box">${loreText.split(/\n+/).filter(Boolean).map(s => `<p>${esc(s)}</p>`).join("")}<div class="lore-inline-foot"><span>来源：${esc(pk?.source_book || it.pack_name)}${pageNote ? " · " + pageNote : ""}</span>${typeof openLoreCodex === "function" ? `<button type="button" class="lore-open-btn" data-ui="openLoreCodex" data-lore-id="${esc(it.id)}">在风味典藏中阅读 ↗</button>` : ""}</div></div>`);
}

function exoticCardHtml(entry, p, m) {
	const { kind, it } = entry;
	const granted = isExoticGranted(p, it.id);
	const equipped = isExoticEquipped(p, m, it, kind);
	const pageNote = it.pdf_page ? `p.${it.pdf_page}` : "";

	return `<article class="exo-card ${granted ? "is-granted" : ""} ${equipped ? "is-equipped" : ""}" data-exo-card="${esc(it.id)}">
		<div class="exo-card-head">
			<div class="exo-card-title">
				<b>${esc(it.zh_name || it.name)}</b>
				${it.name && it.name !== it.zh_name ? `<small>${esc(it.name)}</small>` : ""}
			</div>
			<div class="exo-badges">${exoticBadgesHtml(entry, p, m)}${pageNote ? `<span class="exo-page">${esc(pageNote)}</span>` : ""}</div>
		</div>
		${exoticStatChips(entry, p, m)}
		<div class="desc exo-body">${exoticBodyHtml(entry)}</div>
		<div class="exo-card-foot">
			${exoticLoreDetailsHtml(it)}
			<div class="exo-card-actions">${exoticActionButtonsHtml(entry, p, m)}</div>
		</div>
	</article>`;
}

function exoticListRowHtml(entry, p, m) {
	const { kind, it } = entry;
	const granted = isExoticGranted(p, it.id);
	const equipped = isExoticEquipped(p, m, it, kind);
	const pageNote = it.pdf_page ? `p.${it.pdf_page}` : "";
	const shortSnippet = stripHtml(it.effect || it.on_hit || it.on_crit || it.on_attack || actsHtml(it) || it.description || "").slice(0, 96);

	return `<article class="exo-list-row ${granted ? "is-granted" : ""} ${equipped ? "is-equipped" : ""}" data-exo-card="${esc(it.id)}">
		<div class="exo-list-top">
			<div class="exo-list-left">
				<div class="exo-card-title">
					<b>${esc(it.zh_name || it.name)}</b>
					${it.name && it.name !== it.zh_name ? `<small>${esc(it.name)}</small>` : ""}
				</div>
				<div class="exo-badges">${exoticBadgesHtml(entry, p, m)}${pageNote ? `<span class="exo-page">${esc(pageNote)}</span>` : ""}</div>
			</div>
			<div class="exo-list-meta">${exoticStatChips(entry, p, m)}</div>
			<div class="exo-list-actions">${exoticActionButtonsHtml(entry, p, m)}</div>
		</div>
		<details class="exo-list-det" data-open-id="exo-row-${esc(it.id)}" ${openSet.has(`exo-row-${it.id}`) || exoticUiState.expandAll ? "open" : ""}>
			<summary><span class="exo-list-snip">${esc(shortSnippet || "查看规则与风味文本")}</span><span class="exo-list-open-lbl">收起完整规则</span></summary>
			<div class="desc exo-list-body">${exoticBodyHtml(entry)}${exoticLoreDetailsHtml(it)}</div>
		</details>
	</article>`;
}

function renderExotics(p) {
	const m = M();
	const ex = exoData();
	const all = allExoticEntries();
	const s = exoticUiState;
	const sum = typeof mechExoticSummary === "function" ? mechExoticSummary(p, m) : { used: 0, cap: 2, entries: [] };
	const grantedCount = (p.exoticUnlocked || []).length;

	const prevCtx = STAT_CTX;
	const st = m && FRAMES[m.frame] ? mechStats(p, m) : null;
	STAT_CTX = st ? { ...st, grit: LV(p.ll).grit, drone_hp: staticBonus(p, m, "drone_hp"), deployable_hp: staticBonus(p, m, "deployable_hp") } : { grit: LV(p.ll).grit };

	try {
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
				<p><b>规则要点：</b>异域装备为传统牌照体系之外的特殊装备，不提升 LL、不计入核心奖励所需的牌照等级；被摧毁后可如常修理或重新打印，仅可在<b>全面维修</b>时安装或拆卸。角色可拥有任意数量异域装备，但同一时间<b>最多安装 2 件</b>计入上限的异域装备（特例：任意数量 <code>ID-820 训诫</code> 合并计 1 件；<code>黄金之手 + 深红之手</code> 装在同一挂载点计 1 件；<code>“牧歌”登舰外甲</code> 计 1 件而其子武器/装备不计）。</p>
				<p><b>车卡器用法：</b>在此页点「授予角色」后，对应武器/系统/改装即可在「③ 机甲」选装，驾驶员装备可在「① 驾驶员」选用，系统与驾驶员装备也可在本页直接一键装卸。</p>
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
					<span>搜索异域装备 / NHP</span>
					<input type="search" data-exo-f="q" value="${esc(s.q)}" placeholder="搜中文名、英文名、NHP、标签、效果或风味…">
				</label>
				<div class="exo-toggles">
					<label class="chk"><input type="checkbox" data-exo-f="nhpOnly" ${s.nhpOnly ? "checked" : ""}>仅看 NHP / AI</label>
					<label class="chk"><input type="checkbox" data-exo-f="countsOnly" ${s.countsOnly ? "checked" : ""}>只看占槽</label>
					<button type="button" data-exo="reset" ${exoticFilterActive() ? "" : "disabled"}>重置</button>
				</div>
			</div>
			<div class="exo-count-row">
				<span class="muted" role="status">当前显示 <b>${filtered.length}</b> / ${all.length} 项（跨越 ${grouped.length} 部书目）· 含 ${nhpCount} 台异域 NHP、${aiOnlyCount} 件 AI/伙伴单元</span>
				<div class="exo-view-bar">
					<label class="chk"><input type="checkbox" data-exo-f="expandAll" ${s.expandAll ? "checked" : ""}>展开全部详述</label>
					<div class="exo-group-seg exo-view-seg" role="group" aria-label="版式切换">
						<button type="button" class="${s.view === "grid" ? "on" : ""}" data-exo-view="grid" title="对齐等高卡片视图">卡片视图</button>
						<button type="button" class="${s.view === "list" ? "on" : ""}" data-exo-view="list" title="紧凑目录列表视图">列表视图</button>
					</div>
				</div>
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
				${s.view === "list"
					? `<div class="exo-list">${items.map(e => exoticListRowHtml(e, p, m)).join("")}</div>`
					: `<div class="exo-grid">${items.map(e => exoticCardHtml(e, p, m)).join("")}</div>`}
			</section>`).join("")
			: '<div class="card wide"><p class="empty-state">没有符合条件的异域装备，试试清空筛选条件或切换来源。</p></div>';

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
	let exoComposing = false;
	const exoApplyQuery = el => {
		exoticUiState.q = el.value;
		const pos = el.selectionStart;
		render();
		const next = document.querySelector('[data-exo-f="q"]');
		if (next) { next.focus(); try { next.setSelectionRange(pos, pos); } catch (_) {} }
	};
	document.addEventListener("compositionstart", e => {
		if (e.target.dataset?.exoF === "q") exoComposing = true;
	});
	document.addEventListener("compositionend", e => {
		if (e.target.dataset?.exoF === "q") { exoComposing = false; exoApplyQuery(e.target); }
	});
	document.addEventListener("input", e => {
		if (e.target.dataset?.exoF === "q") {
			if (exoComposing || e.isComposing) return;
			exoApplyQuery(e.target);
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
		const viewBtn = e.target.closest("[data-exo-view]");
		if (viewBtn) { exoticUiState.view = viewBtn.dataset.exoView; return render(); }
		const grpBtn = e.target.closest("[data-exo-group]");
		if (grpBtn) {
			exoticUiState.group = grpBtn.dataset.exoGroup;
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
		if (act === "toggleSys") { toggleExoticSystemOnMech(p, m, id); return render(); }
		if (act === "togglePilotGear") { toggleExoticPilotGear(p, id); return render(); }
		if (act === "goMechWeapon") {
			grantExoticToPilot(p, id);
			tab = "mech";
			render();
			setTimeout(() => { if (typeof flashAndScrollTo === "function") flashAndScrollTo("#card-mech-weapons"); }, 30);
			return;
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
