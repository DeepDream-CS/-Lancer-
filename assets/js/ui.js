"use strict";
// UI-only state stays separate from character exports.
const uiState = { talentQuery: '', selectedTalents: false, systemQuery: '', frame: { q: '', maker: '', role: '', src: '', book: '', groupBy: 'maker', unlocked: false, mounts: [], mountExact: false, sizes: [], flags: [], sort: '', advOpen: false } };

// 全部常规挂载点类型（全库 321 台机甲完整枚举）+ 骨架内建武器
const FRAME_MOUNT_FILTER_TYPES = [
  { key: 'Flex', short: '灵活', label: '灵活挂载点（1 主或 2 副）' },
  { key: 'Main', short: '主', label: '主武器挂载点' },
  { key: 'Heavy', short: '重', label: '重型挂载点' },
  { key: 'Main/Aux', short: '主/副', label: '主/副挂载点' },
  { key: 'Aux/Aux', short: '副/副', label: '副/副挂载点' },
  { key: 'Superheavy', short: '超重', label: '超重型挂载点' },
  { key: 'Integrated', short: '内建', label: '骨架内建武器（不占常规挂载位）', isIntegrated: true },
];
const FRAME_MOUNT_SHORT_MAP = Object.fromEntries(FRAME_MOUNT_FILTER_TYPES.map(x => [x.key, x.short]));

// 机甲进阶筛选：体型（多选 OR）、属性/核心速筛（多选 AND）、排序
const FRAME_SIZE_OPTS = [
  { key: '0.5', label: '½' },
  { key: '1', label: '1' },
  { key: '2', label: '2' },
  { key: '3', label: '3' },
];
const FRAME_FLAG_OPTS = [
  { key: 'armor2', label: '装甲 ≥2', title: '基础装甲达到 2 或 3 的重甲骨架' },
  { key: 'speed5', label: '速度 ≥5', title: '基础速度达到 5 及以上的高机动骨架' },
  { key: 'sensor10', label: '感应 ≥10', title: '感应范围达到 10 及以上的长距侦察/支援骨架' },
  { key: 'techPos', label: '科技 ≥+1', title: '科技攻击加值为正数的电子战/黑客骨架' },
  { key: 'sp7', label: 'SP ≥7', title: '基础系统点数达到 7 及以上的高容量骨架' },
  { key: 'efficient', label: '⚡ 高效核心', title: '核心系统带「高效」标签，场景结束返还 1 CP' },
];
const FRAME_SORT_OPTS = [
  ['', '默认排序'],
  ['hp_desc', 'HP 高→低'],
  ['armor_desc', '装甲 高→低'],
  ['speed_desc', '速度 高→低'],
  ['evasion_desc', '回避 高→低'],
  ['edef_desc', '电子防御 高→低'],
  ['tech_desc', '科技攻击 高→低'],
  ['sensor_desc', '感应 高→低'],
  ['heat_desc', '热度上限 高→低'],
  ['sp_desc', 'SP 高→低'],
  ['rep_desc', '维修上限 高→低'],
  ['size_asc', '体型 小→大'],
  ['size_desc', '体型 大→小'],
  ['mounts_desc', '挂载数 多→少'],
];

function frameAdvancedMatches(stats, isEfficient, sizes, flags) {
  const s = stats || {};
  if (sizes && sizes.length) {
    if (!sizes.includes(String(s.size))) return false;
  }
  if (flags && flags.length) {
    for (const fl of flags) {
      if (fl === 'armor2' && (s.armor || 0) < 2) return false;
      if (fl === 'speed5' && (s.speed || 0) < 5) return false;
      if (fl === 'sensor10' && (s.sensor_range || 0) < 10) return false;
      if (fl === 'techPos' && (s.tech_attack || 0) < 1) return false;
      if (fl === 'sp7' && (s.sp || 0) < 7) return false;
      if (fl === 'efficient' && !isEfficient) return false;
    }
  }
  return true;
}

function frameSortMetric(stats, mounts, sortKey) {
  const s = stats || {};
  switch (sortKey) {
    case 'hp_desc': return { v: s.hp ?? 0, dir: -1, text: `HP ${s.hp ?? 0}` };
    case 'armor_desc': return { v: s.armor ?? 0, dir: -1, text: `装甲 ${s.armor ?? 0}` };
    case 'speed_desc': return { v: s.speed ?? 0, dir: -1, text: `速度 ${s.speed ?? 0}` };
    case 'evasion_desc': return { v: s.evasion ?? 0, dir: -1, text: `回避 ${s.evasion ?? 0}` };
    case 'edef_desc': return { v: s.edef ?? 0, dir: -1, text: `电防 ${s.edef ?? 0}` };
    case 'tech_desc': return { v: s.tech_attack ?? 0, dir: -1, text: `科技 ${(s.tech_attack ?? 0) >= 0 ? '+' : ''}${s.tech_attack ?? 0}` };
    case 'sensor_desc': return { v: s.sensor_range ?? 0, dir: -1, text: `感应 ${s.sensor_range ?? 0}` };
    case 'heat_desc': return { v: s.heatcap ?? 0, dir: -1, text: `热限 ${s.heatcap ?? 0}` };
    case 'sp_desc': return { v: s.sp ?? 0, dir: -1, text: `SP ${s.sp ?? 0}` };
    case 'rep_desc': return { v: s.repcap ?? 0, dir: -1, text: `维修 ${s.repcap ?? 0}` };
    case 'size_asc': return { v: s.size ?? 1, dir: 1, text: `大小 ${s.size === 0.5 ? '½' : (s.size ?? 1)}` };
    case 'size_desc': return { v: s.size ?? 1, dir: -1, text: `大小 ${s.size === 0.5 ? '½' : (s.size ?? 1)}` };
    case 'mounts_desc': return { v: (mounts || []).length, dir: -1, text: `${(mounts || []).length} 挂点` };
    default: return null;
  }
}

function sortFramesBy(list, sortKey, getStats, getMounts, getName) {
  if (!sortKey) return list;
  return [...list].sort((a, b) => {
    const ma = frameSortMetric(getStats(a), getMounts(a), sortKey);
    const mb = frameSortMetric(getStats(b), getMounts(b), sortKey);
    if (!ma || !mb) return 0;
    const diff = (ma.v - mb.v) * ma.dir;
    if (diff !== 0) return diff;
    return String(getName(a) || '').localeCompare(String(getName(b) || ''), 'zh');
  });
}

function frameAdvFilterBarHtml(sizes, flags, attrName, extraClass = '') {
  const szSet = new Set(sizes || []);
  const flSet = new Set(flags || []);
  const activeCount = szSet.size + flSet.size;
  const szBtns = FRAME_SIZE_OPTS.map(o => `<button type="button" class="flt-chip${szSet.has(o.key) ? ' is-on' : ''}" ${attrName}="sizeToggle" data-val="${esc(o.key)}" aria-pressed="${szSet.has(o.key)}" title="体型 ${esc(o.label)}（可多选）">大小 ${esc(o.label)}</button>`).join('');
  const flBtns = FRAME_FLAG_OPTS.map(o => `<button type="button" class="flt-chip${flSet.has(o.key) ? ' is-on' : ''}" ${attrName}="flagToggle" data-val="${esc(o.key)}" aria-pressed="${flSet.has(o.key)}" title="${esc(o.title)}">${esc(o.label)}</button>`).join('');
  return `<div class="adv-filter-bar ${extraClass}" role="region" aria-label="体型与属性进阶筛选"><span class="mf-label">体型</span><div class="flt-chip-group">${szBtns}</div><span class="flt-sep" aria-hidden="true"></span><span class="mf-label">属性</span><div class="flt-chip-group">${flBtns}</div>${activeCount ? `<button type="button" class="mf-clear" ${attrName}="advClear">清空属性</button>` : ''}</div>`;
}

// 通用：装备（武器 / 系统 / 改装）精确规则书映射与牌照等级分类
const ITEM_BOOK_OVERRIDES = {
  mw_ext_tempest_charged_blade: 'dustgrave',
  mw_ext_hurricane_cluster_projector: 'dustgrave',
  ms_ext_redundant_armament: 'dustgrave',
  ms_ext_unstable_nhp: 'dustgrave',
  ms_spaceborn_1: 'long_rim',
  ms_ext_demolitions_toolkit: 'suldan',
};
const ITEM_PACK_TO_BOOK = {
  '核心规则书': 'core',
  '星际公司 3.2': 'intercorp',
  '特尔克机甲与科技': 'tmt',
  '阈限空间实地指南': 'liminal_space',
  'GMS 危机核心扩展目录': 'gms_crisis_core',
  '姆费卡内实地指南': 'mfecane',
  '死环实地指南': 'dead_rings',
  '格林父子公司': 'grimm_sons',
  '扎莱夫斯基兵工厂': 'waffenfabrik_zalewski',
  '奥德翁实地指南': 'odeon',
  '新狂野西部': 'new_wild_west',
  '第六之声': 'sixth_voice',
  '短环带实地指南': 'short_rim',
};
let itemBookCache = null;
function itemBookId(it) {
  if (!it) return 'core';
  if (it.exotic) return it.pack ? `exo:${it.pack}` : 'exotic';
  if (ITEM_BOOK_OVERRIDES[it.id]) return ITEM_BOOK_OVERRIDES[it.id];
  if (it.book_id) return it.book_id;
  if (it.professional_license) return 'professional_licenses';
  if (it.pack && ITEM_PACK_TO_BOOK[it.pack]) return ITEM_PACK_TO_BOOK[it.pack];
  if (typeof licenseOf === 'function' && it.license) {
    const lf = licenseOf(it);
    if (lf?.book_id) return lf.book_id;
  }
  if (it.frame_only && typeof FRAMES === 'object' && FRAMES[it.frame_only]?.book_id) return FRAMES[it.frame_only].book_id;
  if (!itemBookCache && typeof D === 'object' && D?.frames) {
    itemBookCache = {};
    for (const f of D.frames) {
      if (!f.book_id) continue;
      for (const id of [...(f.core_system?.integrated || []), ...(f.traits || []).flatMap(t => t.integrated || [])]) {
        if (!itemBookCache[id]) itemBookCache[id] = f.book_id;
      }
    }
  }
  if (itemBookCache && itemBookCache[it.id]) return itemBookCache[it.id];
  return it.ext ? 'other_ext' : 'core';
}
function itemBookLabel(bid) {
  if (bid === 'professional_licenses') return '专业牌照';
  if (bid && bid.startsWith('exo:')) {
    const pid = bid.slice(4);
    const pk = typeof window !== 'undefined' && window.LANCER_EXOTICS?.packs?.find(x => x.id === pid);
    return pk ? `异域 · ${pk.name}` : '异域装备';
  }
  const bk = (D.frame_books || []).find(b => b.id === bid);
  return bk ? bk.name : (bid === 'core' ? '核心规则书 v3.5' : '其他扩展');
}
function itemBookSelectOptions(items, cur) {
  const books = D.frame_books || [];
  const groups = D.frame_book_groups || [];
  const counts = {};
  for (const it of items) {
    const b = itemBookId(it);
    counts[b] = (counts[b] || 0) + 1;
  }
  let html = '<option value="">全部规则书</option>';
  for (const g of groups) {
    const list = books.filter(b => b.group === g.id && counts[b.id]);
    if (!list.length) continue;
    html += `<optgroup label="${esc(g.label)}">${list.map(b => `<option value="${esc(b.id)}" ${b.id === cur ? 'selected' : ''}>${esc(b.name)}（${counts[b.id]}）</option>`).join('')}</optgroup>`;
  }
  if (counts.professional_licenses) {
    html += `<optgroup label="专业牌照"><option value="professional_licenses" ${cur === 'professional_licenses' ? 'selected' : ''}>专业牌照（${counts.professional_licenses}）</option></optgroup>`;
  }
  const exoKeys = Object.keys(counts).filter(k => k.startsWith('exo:'));
  if (exoKeys.length) {
    html += `<optgroup label="异域奖励">${exoKeys.map(k => `<option value="${esc(k)}" ${cur === k ? 'selected' : ''}>${esc(itemBookLabel(k))}（${counts[k]}）</option>`).join('')}</optgroup>`;
  }
  return html;
}
function itemLicenseTier(it) {
  if (!it) return 'special';
  if (it.exotic || it.talent_item || !it.source) return 'special';
  if (it.professional_license) return 'prof';
  if (it.source === 'GMS' && (!it.license || it.license === 'GMS')) return '0';
  const lv = Number(it.license_level);
  if (lv === 1 || lv === 2 || lv === 3) return String(lv);
  return 'special';
}
const ITEM_TIER_OPTS = [
  ['', '全部等级'],
  ['0', 'LL0 / GMS 通用'],
  ['1', '牌照 I 级'],
  ['2', '牌照 II 级'],
  ['3', '牌照 III 级'],
  ['prof', '专业牌照'],
  ['special', '天赋 / 内建 / 异域'],
];

// 通用：多选标签芯片条（武器表 / 系统库 / 装备选装弹窗共用）
function tagChipBarHtml(label, posChips, negChips, activeTags, activeExcl, attrName, extraClass = '') {
  const tSet = new Set(activeTags || []);
  const eSet = new Set(activeExcl || []);
  const total = tSet.size + eSet.size;
  const posHtml = posChips.map(c => `<button type="button" class="flt-chip${tSet.has(c.key) ? ' is-on' : ''}" ${attrName}="tagToggle" data-val="${esc(c.key)}" aria-pressed="${tSet.has(c.key)}" title="${esc(c.title || c.label)}">${esc(c.label)}</button>`).join('');
  const negHtml = negChips.map(c => `<button type="button" class="flt-chip is-excl${eSet.has(c.key) ? ' is-on' : ''}" ${attrName}="exclToggle" data-val="${esc(c.key)}" aria-pressed="${eSet.has(c.key)}" title="${esc(c.title || c.label)}">${esc(c.label)}</button>`).join('');
  return `<div class="tag-filter-bar ${extraClass}" role="region" aria-label="${esc(label)}"><span class="mf-label">${esc(label)}</span><div class="flt-chip-group">${posHtml}</div>${negHtml ? `<span class="flt-sep" aria-hidden="true"></span><span class="mf-label">排除</span><div class="flt-chip-group">${negHtml}</div>` : ''}${total ? `<button type="button" class="mf-clear" ${attrName}="tagClear">清空标签</button>` : ''}</div>`;
}

// 武器多维元数据与共用筛选引擎（武器表 + 车卡器武器选装弹窗共用）
const WEAPON_DMG_OPTS = [
  ['', '全部伤害'],
  ['Kinetic', '动能'],
  ['Energy', '能量'],
  ['Explosive', '爆炸'],
  ['Burn', '燃烧'],
  ['Heat', '热度'],
  ['Variable', '可变'],
];
const WEAPON_RANGE_OPTS = [
  ['', '全部射程/范围'],
  ['Range', '远程（射程）'],
  ['Threat', '近战（威胁）'],
  ['aoe', '任意范围（AoE）'],
  ['Blast', '溅射（Blast）'],
  ['Line', '线形（Line）'],
  ['Cone', '锥形（Cone）'],
  ['Burst', '爆发（Burst）'],
];
const WEAPON_TAG_CHIPS = [
  { key: 'tg_ap', label: '穿甲 AP' },
  { key: 'tg_accurate', label: '精准' },
  { key: 'tg_reliable', label: '可靠' },
  { key: 'tg_knockback', label: '击退' },
  { key: 'tg_smart', label: '智慧' },
  { key: 'tg_seeking', label: '导引' },
  { key: 'tg_arcing', label: '抛射' },
  { key: 'tg_overkill', label: '杀绝' },
  { key: 'tg_thrown', label: '投掷' },
  { key: 'tg_loading', label: '装填' },
  { key: 'tg_heat_self', label: '自热' },
  { key: 'tg_limited', label: '受限' },
  { key: 'tg_ordnance', label: '重火器' },
  { key: 'tg_inaccurate', label: '不准' },
  { key: 'tg_unique', label: '独特' },
  { key: 'multi', label: '多模式', title: '包含多种射击/架势形态的武器' },
];
const WEAPON_EXCL_CHIPS = [
  { key: 'tg_loading', label: '非装填', title: '排除带「装填」标签的武器' },
  { key: 'tg_ordnance', label: '非重火器', title: '排除带「重火器」标签的武器' },
  { key: 'tg_heat_self', label: '非自热', title: '排除带「自身热度」标签的武器' },
];
const WEAPON_SORT_OPTS = [
  ['', '默认（按来源）'],
  ['size_asc', '尺寸 小→大'],
  ['size_desc', '尺寸 大→小'],
  ['ll_asc', '牌照等级 低→高'],
  ['sp_asc', 'SP 低→高'],
  ['reach_desc', '射程/威胁 高→低'],
  ['name', '名称 A→Z'],
];
const WEAPON_SIZE_RANK = { Auxiliary: 1, Main: 2, Heavy: 3, Superheavy: 4, Drone: 5, 'Ship-class': 6 };

function weaponAllTypes(w, m) {
  const out = new Set();
  if (m && typeof mechWeaponTypes === 'function') {
    for (const t of mechWeaponTypes(w, m)) if (t) out.add(t);
  } else {
    if (w.type) out.add(w.type);
    for (const t of w.types || []) if (t) out.add(t);
  }
  for (const pf of w.profiles || []) if (pf.type) out.add(pf.type);
  return [...out];
}
function weaponAllDamageTypes(w) {
  const out = new Set();
  const valid = new Set(['Kinetic', 'Energy', 'Explosive', 'Burn', 'Heat', 'Variable']);
  for (const d of [...(w.damage || []), ...(w.profiles || []).flatMap(p => p.damage || [])]) {
    if (d?.type && valid.has(d.type)) out.add(d.type);
  }
  return [...out];
}
function weaponAllRangeTypes(w) {
  const out = new Set();
  for (const r of [...(w.range || []), ...(w.profiles || []).flatMap(p => p.range || [])]) {
    if (r?.type) out.add(r.type);
  }
  return [...out];
}
function weaponAllTagIds(w) {
  const out = new Set();
  for (const t of [...(w.tags || []), ...(w.profiles || []).flatMap(p => p.tags || [])]) {
    if (t?.id) out.add(t.id);
  }
  return out;
}
function weaponMaxReach(w) {
  let best = 0;
  for (const r of [...(w.range || []), ...(w.profiles || []).flatMap(p => p.range || [])]) {
    const v = Number(r?.val);
    if (Number.isFinite(v) && v > best) best = v;
  }
  return best;
}
function weaponMatchesExtraFilters(w, s) {
  if (s.book && itemBookId(w) !== s.book) return false;
  if (s.tier && itemLicenseTier(w) !== s.tier) return false;
  if (s.sp === '0' && (w.sp || 0) !== 0) return false;
  if (s.sp === '1+' && (w.sp || 0) < 1) return false;
  if (s.dmg && !weaponAllDamageTypes(w).includes(s.dmg)) return false;
  if (s.rangeType) {
    const rts = weaponAllRangeTypes(w);
    if (s.rangeType === 'aoe') {
      if (!rts.some(r => r === 'Blast' || r === 'Line' || r === 'Cone' || r === 'Burst')) return false;
    } else if (!rts.includes(s.rangeType)) return false;
  }
  if ((s.tags && s.tags.length) || (s.excl && s.excl.length)) {
    const tids = weaponAllTagIds(w);
    for (const t of s.tags || []) {
      if (t === 'multi') { if (!(w.profiles && w.profiles.length > 1)) return false; }
      else if (!tids.has(t)) return false;
    }
    for (const ex of s.excl || []) {
      if (tids.has(ex)) return false;
    }
  }
  return true;
}
function sortWeaponsList(list, sortKey, fallbackCmp) {
  if (!sortKey) return list.sort(fallbackCmp);
  return list.sort((a, b) => {
    if (sortKey === 'size_asc') return (WEAPON_SIZE_RANK[a.mount] || 9) - (WEAPON_SIZE_RANK[b.mount] || 9) || fallbackCmp(a, b);
    if (sortKey === 'size_desc') return (WEAPON_SIZE_RANK[b.mount] || 0) - (WEAPON_SIZE_RANK[a.mount] || 0) || fallbackCmp(a, b);
    if (sortKey === 'll_asc') return (a.license_level || 0) - (b.license_level || 0) || fallbackCmp(a, b);
    if (sortKey === 'sp_asc') return (a.sp || 0) - (b.sp || 0) || fallbackCmp(a, b);
    if (sortKey === 'reach_desc') return weaponMaxReach(b) - weaponMaxReach(a) || fallbackCmp(a, b);
    if (sortKey === 'name') return plain('item', a).localeCompare(plain('item', b), 'zh');
    return fallbackCmp(a, b);
  });
}

function frameIntegratedWeaponCount(f) {
  if (!f) return 0;
  if (typeof f.integratedWeaponCount === 'number') return f.integratedWeaponCount;
  const ids = [...new Set([...(f.core_system?.integrated || []), ...(f.traits || []).flatMap(t => t.integrated || [])])];
  if (typeof WEAPONS === 'object' && WEAPONS) return ids.filter(id => !!WEAPONS[id]).length;
  return ids.length;
}

function mountsMatchFilter(frameMounts, integratedCount, selectedMounts, exactMode) {
  if (!selectedMounts || !selectedMounts.length) return true;
  const regNeed = {};
  let regTotal = 0, intNeed = 0;
  for (const mt of selectedMounts) {
    if (mt === 'Integrated') intNeed++;
    else { regNeed[mt] = (regNeed[mt] || 0) + 1; regTotal++; }
  }
  if (intNeed > 0) {
    if (exactMode ? integratedCount !== intNeed : integratedCount < intNeed) return false;
  }
  if (regTotal > 0) {
    const list = frameMounts || [];
    if (exactMode && list.length !== regTotal) return false;
    const have = {};
    for (const mt of list) have[mt] = (have[mt] || 0) + 1;
    for (const [k, need] of Object.entries(regNeed)) {
      if (exactMode ? (have[k] || 0) !== need : (have[k] || 0) < need) return false;
    }
  }
  return true;
}

function mountFilterBarHtml(selected, exactMode, attrName, extraClass = '') {
  const counts = {};
  for (const k of selected || []) counts[k] = (counts[k] || 0) + 1;
  const addBtns = FRAME_MOUNT_FILTER_TYPES.map(t => {
    const c = counts[t.key] || 0;
    const cls = `mf-add-btn${c ? ' is-on' : ''}${t.isIntegrated ? ' is-integ' : ''}`;
    return `<button type="button" class="${cls}" ${attrName}="mountAdd" data-val="${esc(t.key)}" title="点击添加 1 个「${esc(t.label)}」（可重复点击叠加数量）">+ ${esc(t.short)}${c ? `<span class="mf-cnt">×${c}</span>` : ''}</button>`;
  }).join('');
  const chips = (selected || []).map((k, idx) => {
    const isInt = k === 'Integrated';
    return `<button type="button" class="mf-chip${isInt ? ' is-integ' : ''}" ${attrName}="mountDel" data-idx="${idx}" title="点击移除此挂载点条件">${esc(FRAME_MOUNT_SHORT_MAP[k] || k)}<span aria-hidden="true">✕</span></button>`;
  }).join('');
  const activeBar = (selected && selected.length)
    ? `<div class="mf-selected"><div class="mf-chips" aria-label="已选挂载点条件">${chips}</div><div class="mf-mode-seg" role="group" aria-label="挂载点匹配方式"><button type="button" class="${!exactMode ? 'on' : ''}" ${attrName}="mountMode" data-val="contains" title="机甲至少具备所选的挂载点及数量">至少包含</button><button type="button" class="${exactMode ? 'on' : ''}" ${attrName}="mountMode" data-val="exact" title="机甲的常规挂载点组合与所选完全一致（不多不少）">完全一致</button></div><button type="button" class="mf-clear" ${attrName}="mountClear" title="清空挂载点条件">清空</button></div>`
    : `<span class="mf-hint">可重复点击叠加数量（如点 2 次「主」筛选双主挂载机甲）</span>`;
  return `<div class="mount-filter-bar ${extraClass}" role="region" aria-label="按挂载点筛选"><span class="mf-label">挂载点</span><div class="mf-buttons">${addBtns}</div>${activeBar}</div>`;
}

// ---------- 骨架筛选（机甲页选单与引导式「选择骨架」共用） ----------
function frameMatches(f, p) {
  const s = uiState.frame;
  if (s.maker && f.source !== s.maker) return false;
  if (s.role && !f.mechtype.includes(s.role)) return false;
  if (s.src === 'core' && f.ext) return false;
  if (s.src === 'ext' && !f.ext) return false;
  if (s.src === 'official' && f.official === false) return false;
  if (s.src === 'official_ext' && f.book_group !== 'official_ext') return false;
  if (s.src === 'official_mod' && f.book_group !== 'official_mod') return false;
  if (s.src === 'thirdparty' && f.book_group !== 'thirdparty') return false;
  if (s.src === 'variant' && !f.variant_of) return false;
  if (s.src === 'license' && (!f.ext || f.variant_of || f.no_license)) return false;
  if (s.book && f.book_id !== s.book) return false;
  if (s.unlocked && !frameAvailable(p, f)) return false;
  if (s.mounts?.length && !mountsMatchFilter(f.mounts, frameIntegratedWeaponCount(f), s.mounts, !!s.mountExact)) return false;
  if (!frameAdvancedMatches(f.stats, !!f.core_system?.efficient, s.sizes, s.flags)) return false;
  const q = s.q.trim().toLocaleLowerCase();
  if (!q) return true;
  const bi = typeof frameBookInfo === 'function' ? frameBookInfo(f) : null;
  const text = [frameName(f), f.name, f.variant_of ? frameName(FRAMES[f.variant_of]) : '', ...f.mechtype.map(r => T.role[r] || r),
    ...f.traits.map(t => t.name), f.core_system?.name, f.core_system?.active_name, f.pack, bi?.short, bi?.groupLabel, bi?.file, f.source].join(' ').toLocaleLowerCase();
  return q.split(/\s+/).every(w => text.includes(w));
}
const frameFilterActive = () => { const s = uiState.frame; return !!(s.q.trim() || s.maker || s.role || s.src || s.book || s.unlocked || (s.mounts && s.mounts.length) || (s.sizes && s.sizes.length) || (s.flags && s.flags.length) || s.sort); };
function frameBookSelectOptions(cur) {
  const books = D.frame_books || [];
  const groups = D.frame_book_groups || [];
  if (!books.length) return '<option value="">全部规则书</option>';
  const counts = {};
  for (const f of D.frames) counts[f.book_id] = (counts[f.book_id] || 0) + 1;
  const activeCount = books.filter(b => counts[b.id]).length;
  return '<option value="">全部规则书（' + activeCount + ' 本）</option>' + groups.map(g => {
    const list = books.filter(b => b.group === g.id && counts[b.id]);
    if (!list.length) return '';
    return `<optgroup label="${esc(g.label)}">${list.map(b => `<option value="${esc(b.id)}" ${b.id === cur ? 'selected' : ''}>${esc(b.name)}（${counts[b.id]}）</option>`).join('')}</optgroup>`;
  }).join('');
}
function frameToolbar() {
  const s = uiState.frame, sel = (ui, cur, opts) => `<select data-ui="${ui}">${opts.map(([v, t]) => `<option value="${esc(v)}" ${v === cur ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select>`;
  const advCnt = (s.sizes?.length || 0) + (s.flags?.length || 0);
  const advShow = !!(s.advOpen || advCnt);
  return `<div class="catalog-toolbar frame-toolbar"><label class="search-field"><span>查找骨架</span><input type="search" data-ui="frameSearch" value="${esc(s.q)}" placeholder="名称、规则书、特征、核心系统或定位（空格多词）"></label>
    <label class="filter-field"><span>厂商</span>${sel('frameMaker', s.maker, [['', '全部厂商'], ...MAKERS.map(m => [m, makerName(m)])])}</label>
    <label class="filter-field"><span>定位</span>${sel('frameRole', s.role, [['', '全部定位'], ...Object.entries(T.role)])}</label>
    <label class="filter-field"><span>来源</span>${sel('frameSrc', s.src, [['', '全部来源'], ['official', '官方（全部）'], ['core', '　└ 核心规则书'], ['official_ext', '　└ 官方扩展'], ['official_mod', '　└ 官方模组'], ['thirdparty', '第三方扩展与模组'], ['ext', '全部扩展'], ['license', '扩展授权骨架'], ['variant', '变体骨架']])}</label>
    <label class="filter-field"><span>规则书</span><select data-ui="frameBook">${frameBookSelectOptions(s.book)}</select></label>
    <label class="filter-field"><span>排序</span>${sel('frameSort', s.sort || '', FRAME_SORT_OPTS)}</label>
    <label class="chk"><input type="checkbox" data-ui="frameUnlocked" ${s.unlocked ? 'checked' : ''}>只看可用</label>
    <button type="button" class="flt-adv-toggle${advCnt ? ' is-on' : ''}" data-ui="frameAdvToggle" aria-expanded="${advShow}">体型/属性${advCnt ? ` (${advCnt})` : ''} ${advShow ? '▴' : '▾'}</button>
    <button data-ui="resetFrames" ${frameFilterActive() ? '' : 'disabled'}>重置</button><span class="muted" data-frame-count role="status"></span>
    <div class="fc-mount-filter-host" data-mount-bar="frame">${mountFilterBarHtml(s.mounts, s.mountExact, 'data-ui', 'is-fc')}</div>
    <div class="fc-adv-filter-host" data-adv-bar="frame" ${advShow ? '' : 'hidden'}>${frameAdvFilterBarHtml(s.sizes, s.flags, 'data-ui', 'is-fc')}</div></div>
    <p class="empty-state" data-frame-empty hidden>没有符合条件的骨架，试试其他条件或重置筛选。</p>`;
}
function syncFrameMountBar() {
  const s = uiState.frame;
  document.querySelectorAll('[data-mount-bar="frame"]').forEach(host => {
    host.innerHTML = mountFilterBarHtml(s.mounts, s.mountExact, 'data-ui', 'is-fc');
  });
  const advCnt = (s.sizes?.length || 0) + (s.flags?.length || 0);
  const advShow = !!(s.advOpen || advCnt);
  document.querySelectorAll('[data-adv-bar="frame"]').forEach(host => {
    host.hidden = !advShow;
    host.innerHTML = frameAdvFilterBarHtml(s.sizes, s.flags, 'data-ui', 'is-fc');
  });
  document.querySelectorAll('[data-ui="frameAdvToggle"]').forEach(btn => {
    btn.classList.toggle('is-on', advCnt > 0);
    btn.setAttribute('aria-expanded', String(advShow));
    btn.textContent = `体型/属性${advCnt ? ` (${advCnt})` : ''} ${advShow ? '▴' : '▾'}`;
  });
}
function filterFrames() {
  const p = P(), m = M();
  if(document.querySelector('.frame-catalog')) { updateFrameCatalog(); document.querySelectorAll('[data-ui="resetFrames"]').forEach(el=>el.disabled=!frameFilterActive()); return; }
  let shown = 0, total = D.frames.length;
  // 机甲页：重建骨架选单，当前骨架始终保留
  const select = document.querySelector('select[data-k="mech.frame"]');
  if (select && m) {
    select.innerHTML = frameOptions(p, m, f => frameMatches(f, p));
    shown = D.frames.filter(f => frameMatches(f, p)).length;
  }
  // 引导式：隐藏不符合条件的卡片
  const cards = [...document.querySelectorAll('[data-frame-card]')];
  if (cards.length) { shown = 0; cards.forEach(c => { c.hidden = !frameMatches(FRAMES[c.dataset.frameCard], p); if (!c.hidden) shown++; }); total = cards.length; }
  // 引导式：符合条件的骨架只在「尚未解锁」折叠区时，自动展开它，避免看起来像没有结果
  let lockedShown = 0;
  document.querySelectorAll('details[data-open-id="lockedFrames"]').forEach(d => {
    lockedShown = [...d.querySelectorAll('[data-frame-card]')].filter(c => !c.hidden).length;
    if (frameFilterActive() && lockedShown) d.open = true;
  });
  document.querySelectorAll('[data-frame-count]').forEach(el => el.textContent = `显示 ${shown} / ${total} 部` + (cards.length && lockedShown ? `（其中 ${lockedShown} 部尚未解锁）` : ''));
  document.querySelectorAll('[data-frame-empty]').forEach(el => el.hidden = shown > 0);
  document.querySelectorAll('[data-ui="resetFrames"]').forEach(el => el.disabled = !frameFilterActive());
}

function pageIntro(p) {
  const content = {
    pilot: ['驾驶员档案','从身份与背景开始，记录你的触发和随身装备。'],
    progress: ['等级与成长','分配能力、牌照和天赋；随时核对剩余点数。'],
    mech: ['机甲整备','选择骨架，配置武器与系统，检查你的出击准备。'],
    exotic: ['异域装备与 NHP','浏览官方与第三方模组的异域武器、系统、NHP、武器改装与驾驶员装备，一键授予并装入当前角色。'],
    sheet: ['角色卡与备份','把角色卡带到游戏桌，也为下一次编辑保留备份。']
  }[tab];
  const level=LV(p.ll), spent=Object.values(p.talents).reduce((n,r)=>n+r,0);
  return `<section class="page-intro"><div><p class="eyebrow">${esc(p.callsign || p.name || '新驾驶员')} · LL${p.ll}</p><h1>${content[0]}</h1><p>${content[1]}</p></div><div class="resource-summary"><span>毅力 <b>+${level.grit}</b></span><span>天赋 <b>${spent}/${talentBudget(p)}</b></span><span>机甲 <b>${p.mechs.length}</b></span></div></section>${db.ignoreLimits ? '<div class="gm-banner" role="status"><span class="gm-banner-message">GM 模式已开启：可选未解锁的装备与骨架。</span><button data-ui="disableGM">恢复牌照限制</button></div>' : ''}`;
}
function talentToolbar() {
  return `<div class="catalog-toolbar"><label class="search-field"><span>查找天赋</span><input type="search" data-ui="talentSearch" value="${esc(uiState.talentQuery)}" placeholder="中文、英文名称或效果关键词"></label><label class="chk"><input type="checkbox" data-ui="selectedTalents" ${uiState.selectedTalents?'checked':''}>只看已选</label><button data-ui="resetTalents">重置筛选</button><span class="muted" data-talent-count role="status"></span></div><p class="empty-state" data-talent-empty hidden>没有匹配的天赋，试试其他关键词或重置筛选。</p>`;
}
function filterTalents() {
  const q=uiState.talentQuery.trim().toLocaleLowerCase();
  const rows=[...document.querySelectorAll('[data-talent-row]')];
  let count=0;
  rows.forEach(row=>{
    row.hidden=!(row.textContent.toLocaleLowerCase().includes(q) && (!uiState.selectedTalents || row.dataset.selected==='true'));
    if(!row.hidden) count++;
  });
  document.querySelectorAll('[data-talent-count]').forEach(el=>el.textContent=`显示 ${count} / ${rows.length} 项`);
  document.querySelectorAll('[data-talent-empty]').forEach(el=>el.hidden=count>0);
}
// 系统搜索文字：名称、厂商、类型（如「可展开」）、标签（如「可展开」「受限」「独特」）与效果
const systemSearchText=s=>`${plain('item',s)} ${s.name} ${s.source} ${T.stype[s.type]||s.type||''} ${systemTags(s).map(tagText).join(' ')} ${stripHtml(s.effect)}`.toLocaleLowerCase();
function filterSystems() {
  const select=document.getElementById('sysAdd');
  if(!select?.options) return;
  const current=select.value, q=uiState.systemQuery.trim().toLocaleLowerCase(), p=P(), m=M();
  const available=s=>!(isUnique(s)&&m.systems.includes(s.id)) && (!q || systemSearchText(s).includes(q));
  select.innerHTML='<option value="">— 选择系统 —</option>'+itemOptions(p,allSystems(),'',available);
  if([...select.options].some(o=>o.value===current)) select.value=current;
  const count=select.options.length-1;
  const hint=document.getElementById('systemSearchCount');
  if(hint) hint.textContent=count ? `${count} 项可用系统` : '没有匹配的可用系统；试试其他关键词。';
  const install=document.querySelector('[data-act="addSys"]');
  if(install) install.disabled=!select.value;
}
function changeFrame(m,id) {
  if(m.frame===id) return true;
  const equipped=Object.values(m.loadout).some(s=>s.slots?.some(slot=>slot.w));
  if(equipped&&!confirm('切换骨架会清空当前机甲的武器挂载与挂载点设置。系统会保留。\n\n建议先通过「角色管理」复制角色或导出备份。确定切换吗？')) return false;
  m.frame=id; m.loadout={}; m.retrofit=-1; m.stabilized=''; m.truestrike=''; m.drinkMount=''; m.smartfireMount=''; m.stetindSpSpeed=0; m.stetindSpSave=0; m.stetindSpSensor=0; m.overpower=''; m.extraModSlot=''; m.narrowband=''; m.aftermarketTrait=''; m.wfzHardpointSys=''; m.integratedMods={}; m.beltMount=''; m.sentryWeapon='';
  return true;
}
function enhanceUI() {
  const app=document.getElementById('app');
  if(!app.querySelector) return; // Headless rule tests do not implement a browser DOM.
  document.querySelectorAll('.tabs [data-tab]').forEach(b=>{if(b.dataset.tab===tab)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current');});
  const names={name:'驾驶员名字',callsign:'呼号',player:'玩家名字',background:'背景',bgCustom:'自创背景',bio:'外貌与经历','mech.name':'机甲名称','mech.frame':'机甲骨架','mech.notes':'机甲备注'};
  app.querySelectorAll('input,select,textarea').forEach(el=>{
    if(el.getAttribute('aria-label')||el.id&&document.querySelector(`label[for="${el.id}"]`)||el.closest('label')) return;
    const label=names[el.dataset.k] || el.closest('.row')?.querySelector('label')?.textContent || el.closest('.slot')?.previousElementSibling?.textContent || el.placeholder || el.closest('.card')?.querySelector('h3')?.textContent || '配置';
    el.setAttribute('aria-label',label.trim());
  });
  app.querySelectorAll('[data-act="delSys"]').forEach(el=>el.setAttribute('aria-label','移除系统 '+el.closest('.list-item').querySelector('.li-title').textContent));
  app.querySelectorAll('[data-act="delTrig"]').forEach(el=>el.setAttribute('aria-label',`移除触发 ${+el.dataset.arg+1}`));
  filterTalents(); filterSystems(); filterFrames();
  if (typeof uxEnhanceUI === 'function') uxEnhanceUI();
  highlightTerms(app);
}
document.addEventListener('input',e=>{
  if(e.target.dataset.ui==='talentSearch'){uiState.talentQuery=e.target.value;filterTalents();}
  if(e.target.dataset.ui==='systemSearch'){uiState.systemQuery=e.target.value;filterSystems();}
  if(e.target.dataset.ui==='frameSearch'){uiState.frame.q=e.target.value;filterFrames();}
});
document.addEventListener('change',e=>{
  if(e.target.dataset.ui==='selectedTalents'){uiState.selectedTalents=e.target.checked;filterTalents();}
  const fk={frameMaker:'maker',frameRole:'role',frameSrc:'src',frameBook:'book',frameSort:'sort'}[e.target.dataset.ui];
  if(fk){uiState.frame[fk]=e.target.value;filterFrames();}
  if(e.target.dataset.ui==='frameUnlocked'){uiState.frame.unlocked=e.target.checked;filterFrames();}
  if(e.target.id==='sysAdd'){const b=document.querySelector('[data-act="addSys"]');if(b)b.disabled=!e.target.value;}
});
document.addEventListener('click',e=>{
  const btnEl=e.target.closest('[data-ui]');
  const action=btnEl?.dataset.ui;
  if(action==='resetTalents') {uiState.talentQuery='';uiState.selectedTalents=false;render();document.querySelector('[data-ui="talentSearch"]')?.focus();}
  if(action==='disableGM'){db.ignoreLimits=false;render();}
  if(action==='frameGroupBy'){uiState.frame.groupBy=btnEl.dataset.group==='book'?'book':'maker';uiState.frame.sort='';const root=document.querySelector('.frame-catalog');const selSort=root?.querySelector('[data-ui="frameSort"]');if(selSort)selSort.value='';filterFrames();return;}
  if(action==='mountAdd'){const mt=btnEl.dataset.val;if(mt){uiState.frame.mounts=[...(uiState.frame.mounts||[]),mt];syncFrameMountBar();filterFrames();}return;}
  if(action==='mountDel'){const idx=Number(btnEl.dataset.idx);if(Number.isInteger(idx)&&idx>=0){uiState.frame.mounts=(uiState.frame.mounts||[]).filter((_,i)=>i!==idx);syncFrameMountBar();filterFrames();}return;}
  if(action==='mountMode'){uiState.frame.mountExact=btnEl.dataset.val==='exact';syncFrameMountBar();filterFrames();return;}
  if(action==='mountClear'){uiState.frame.mounts=[];uiState.frame.mountExact=false;syncFrameMountBar();filterFrames();return;}
  if(action==='frameAdvToggle'){uiState.frame.advOpen=!uiState.frame.advOpen;syncFrameMountBar();return;}
  if(action==='sizeToggle'){const v=btnEl.dataset.val;if(v){const cur=uiState.frame.sizes||[];uiState.frame.sizes=cur.includes(v)?cur.filter(x=>x!==v):[...cur,v];syncFrameMountBar();filterFrames();}return;}
  if(action==='flagToggle'){const v=btnEl.dataset.val;if(v){const cur=uiState.frame.flags||[];uiState.frame.flags=cur.includes(v)?cur.filter(x=>x!==v):[...cur,v];syncFrameMountBar();filterFrames();}return;}
  if(action==='advClear'){uiState.frame.sizes=[];uiState.frame.flags=[];syncFrameMountBar();filterFrames();return;}
  if(action==='resetFrames'){const gb=uiState.frame.groupBy||'maker';uiState.frame={q:'',maker:'',role:'',src:'',book:'',groupBy:gb,unlocked:false,mounts:[],mountExact:false,sizes:[],flags:[],sort:'',advOpen:false};const root=document.querySelector('.frame-catalog');if(root){root.querySelectorAll('[data-ui]').forEach(el=>{if(el.tagName==='INPUT'){if(el.type==='checkbox')el.checked=false;else el.value='';}if(el.tagName==='SELECT')el.value='';});syncFrameMountBar();filterFrames();}else render();document.querySelector('[data-ui="frameSearch"]')?.focus();}
  const menu=document.getElementById('characterMenu');
  if(menu && (!e.target.closest('.character-menu') || e.target.closest('button'))) menu.open=false;
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') {const menu=document.getElementById('characterMenu');if(menu?.open){menu.open=false;menu.querySelector('summary').focus();}}
});
// Details elements must actually open for reliable printing across browsers.
let printClosed=[];
window.addEventListener?.('beforeprint',()=>{
  printClosed=[...document.querySelectorAll('.text-sheet:not([open])')];
  printClosed.forEach(el=>el.open=true);
});
window.addEventListener?.('afterprint',()=>{printClosed.forEach(el=>el.open=false);printClosed=[];});

// ---------- 术语库与术语悬停说明 ----------
// 术语 = glossary.js 的手写术语 + 全部标签（D.tags）+ 扩展规则（D.ext_rules）。
// 首次使用时才建立（esc 等函数定义在之后载入的 app.js 里）。
let glossaryCache = null;
function getGlossary() {
  if (glossaryCache) return glossaryCache;
  if (typeof GLOSSARY_SRC === 'undefined') return (glossaryCache = { list: [], re: null, byIdx: [], cats: [] });
  const escRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const list = [], patterns = [], byTerm = {};
  const add = (entry, pats) => { const i = list.push(entry) - 1; pats.forEach(src => patterns.push({ src, i })); return entry; };
  // 带数值的标签（精准X、投掷X……）：后接数字，或在「获得不准」「、独特」这类标签位置才标记，避免「精准无误」「投掷盾牌」之类的字面用法
  const strict = name => `(?<=^|[、，,。；：:（(\\s「]|获得|得到|具有|带有|失去)${name}(?=$|[、，,。；：）)\\s」]|标签|并|和)`;
  const strictTags = typeof GLOSSARY_STRICT_TAGS === 'undefined' ? [] : GLOSSARY_STRICT_TAGS;
  const strictNames = new Set(D.tags.filter(t => strictTags.includes(t.id)).map(t => t.name));
  for (const g of GLOSSARY_SRC) {
    if (g.stop) { patterns.push({ src: escRe(g.t), i: -1 }); continue; } // 多义词：匹配但不标记
    const pats = g.re || (strictNames.has(g.t) ? [strict(escRe(g.t))] : [g.t, ...(g.a || [])].map(escRe));
    byTerm[g.t] = add({ term: g.t, cat: g.cat, def: g.d, alias: g.a || [] }, pats);
  }
  // 扩展规则：替换占位说明
  for (const r of D.ext_rules || []) {
    const t = r.term === '变体' ? '变体骨架' : r.term;
    if (byTerm[t]) { byTerm[t].def = r.html; byTerm[t].cat = '扩展规则'; }
    else byTerm[t] = add({ term: t, cat: '扩展规则', def: r.html, alias: [] }, [escRe(t)]);
  }
  // 标签：与手写术语同名时并入说明，否则单独成条
  const skip = /^tg_(npc_|set_|pilot_weapon|gear|no_cascade|irreducible|recharge|range|modded|exotic|archaic|personal_armor|sidearm)/;
  for (const t of D.tags) {
    if (skip.test(t.id) || !t.name) continue;
    const shown = t.name.replace(/\{VAL\}/g, 'X'), key = t.name.replace(/\{VAL\}/g, '').replace(/（AP）$/, '').trim();
    const hasVal = t.name.includes('{VAL}'), base = escRe(t.name.replace(/\{VAL\}/g, '').trim());
    const pats = hasVal ? [escRe(t.name).replace(/\\\{VAL\\\}/g, '\\d+'), strict(base)]
      : t.id === 'tg_ai' ? ['(?<![A-Za-z])AI(?![A-Za-z])']
      : strictTags.includes(t.id) ? [strict(base)] : [escRe(t.name)];
    const desc = esc(String(t.description || '').replace(/\{VAL\}/g, 'X'));
    const own = byTerm[key];
    if (own) {
      // Reviewed definitions may replace an obsolete tag summary instead of contradicting it.
      if (!GLOSSARY_SRC.find(g => g.t === key)?.tagOverride) own.def += `<p class="muted">标签「${esc(shown)}」：${desc}</p>`;
      // 手写术语有自己的上下文规则时，只补上「名称+数字」的写法，不再加入宽松的字面匹配
      const extra = GLOSSARY_SRC.find(g => g.t === key)?.re ? (hasVal ? pats.slice(0, 1) : []) : pats;
      extra.forEach(src => patterns.push({ src, i: list.indexOf(own) }));
    }
    else byTerm[key] = add({ term: shown, cat: '标签', def: desc, alias: [] }, pats);
  }
  // 长的写法优先（「热度上限」先于「热度」）：按实际匹配文字的长度排序，不计前后文条件
  const litLen = src => src.replace(/\(\?<?[=!](?:[^()]|\([^()]*\))*\)/g, '').replace(/\\[ds]\+?|[\\^$?+*]/g, '').length;
  patterns.sort((a, b) => litLen(b.src) - litLen(a.src));
  return (glossaryCache = { list, re: new RegExp(patterns.map(p => `(${p.src})`).join('|'), 'g'), byIdx: patterns.map(p => p.i), cats: [...new Set(list.map(g => g.cat))] });
}
// 不在这些位置标记术语：表单控件、按钮、标题、名称等
const TERM_SKIP = 'select,option,textarea,input,button,script,style,summary,h1,h2,h3,h4,h5,a,label,.term,.tag,.stepper,.li-title,.blk-h,.mount-h,.rank-h,.lic-head,.lic-rank-h,.mfr,.gear-label,.pick b,.eyebrow,.glossary,.wt-name,.stat,.mech-sticky-bar,.play-tracker,.play-src,.ep-card-title,.ep-origin,.ux-subnav,.exo-card-title,.exo-badges,.exo-pack-title,.exo-kpi,.exo-meta,.exo-prof-list,.exo-list-meta,.fc-source,.fc-cur-source,.fc-entry-mounts,.fc-sort-pill,.mount-filter-bar,.adv-filter-bar,.tag-filter-bar,.sc-hero,.sc-shelf,.sc-meta-badges,.sc-stat-cell,.sc-hex-box,.sc-mounts-wrap,.sc-stat-chips,.sc-gal-stats,.sc-item-title,.sc-roster,.sc-lic-rank-head,.sc-kicker-tag,.sc-core-head,.sc-part-head,.sc-trait-head,.sc-sub-head,.sc-panel-h,.sc-stat-group-title,.sc-lore-kicker,.sc-rule-card-head,.sc-talent-head,.sc-talent-rank-head,.sc-downtime-head,.sc-mfr-intro-head,.mc-hero,.mc-book-bar,.mc-toolbar,.mc-roster,.mc-meta-badges,.mc-dossier-name,.mc-role-row,.mc-quick-strip,.mc-text-telemetry,.mc-stat-cell,.mc-hex-box,.mc-mounts-wrap,.mc-stat-chips,.mc-card-stats,.mc-item-title,.mc-lic-rank-head,.mc-ed-card-badges,.mc-ed-highlights,.mc-grid-banner,.mc-kicker-tag,.mc-core-head,.mc-part-head,.mc-trait-head,.mc-sub-head,.mc-panel-h,.mc-stat-group-title,.mc-lore-head,.mc-rule-card-head,.mc-ed-card-head';
// 动作、可展开物标题里的说明部分（「快速动作」「可展开 · 大小1 · 10 HP」）仍要标记，名称不标
const termSkipped = el => { const sk = el?.closest(TERM_SKIP); return !!sk && !(sk.matches('.blk-h') && el.closest('.blk-h > .muted') && !sk.parentElement?.closest(TERM_SKIP)); };
function highlightTerms(root) {
  if (typeof document.createTreeWalker !== 'function' || !root?.querySelectorAll) return;
  const G = getGlossary();
  if (!G.re) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, { acceptNode: n => n.nodeValue.trim() && !termSkipped(n.parentElement) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  for (const node of nodes) {
    const text = node.nodeValue;
    G.re.lastIndex = 0;
    let m, last = 0, frag = null;
    while ((m = G.re.exec(text))) {
      const idx = G.byIdx[m.findIndex((x, k) => k > 0 && x !== undefined) - 1];
      if (idx < 0) continue; // 多义词，跳过
      frag = frag || document.createDocumentFragment();
      frag.append(text.slice(last, m.index));
      const span = document.createElement('span');
      span.className = 'term'; span.dataset.term = idx; span.textContent = m[0];
      frag.append(span); last = m.index + m[0].length;
    }
    if (frag) { frag.append(text.slice(last)); node.replaceWith(frag); }
  }
}
// 悬停说明
function showTermTip(el) {
  const g = getGlossary().list[+el.dataset.term];
  if (!g) return;
  let tip = document.getElementById('termTip');
  if (!tip) { tip = document.createElement('div'); tip.id = 'termTip'; tip.className = 'term-tip'; tip.setAttribute('role', 'tooltip'); document.body.append(tip); }
  tip.innerHTML = `<div class="term-tip-h"><b>${esc(g.term)}</b><span class="tag">${esc(g.cat)}</span></div><div class="term-tip-d">${g.def}</div><div class="term-tip-f">点击术语可在术语库中查看</div>`;
  tip.hidden = false;
  const r = el.getBoundingClientRect(), w = Math.min(340, innerWidth - 16);
  tip.style.width = w + 'px';
  tip.style.left = Math.max(8, Math.min(r.left, innerWidth - w - 8)) + 'px';
  const h = tip.offsetHeight;
  tip.style.top = (r.bottom + 8 + h > innerHeight - 8 ? Math.max(8, r.top - h - 8) : r.bottom + 8) + 'px';
}
const hideTermTip = () => { const tip = document.getElementById('termTip'); if (tip) tip.hidden = true; };
document.addEventListener('mouseover', e => { const t = e.target.closest?.('.term'); if (t) showTermTip(t); });
document.addEventListener('mouseout', e => { if (e.target.closest?.('.term') && !e.relatedTarget?.closest?.('.term')) hideTermTip(); });
document.addEventListener('scroll', hideTermTip, true);
// 术语库面板
const glossaryState = { q: '', cat: '' };
function renderGlossary(focus) {
  const box = document.getElementById('glossary');
  if (!box?.querySelector) return;
  const G = getGlossary(), q = glossaryState.q.trim().toLocaleLowerCase();
  const items = G.list.map((g, i) => ({ g, i })).filter(({ g }) => (!glossaryState.cat || g.cat === glossaryState.cat) &&
    (!q || `${g.term} ${g.alias.join(' ')} ${stripHtml(g.def)}`.toLocaleLowerCase().includes(q)));
  box.querySelector('.glossary-cats').innerHTML = ['', ...G.cats].map(c => `<button data-gcat="${esc(c)}" class="${glossaryState.cat === c ? 'on' : ''}">${esc(c || '全部')}</button>`).join('');
  box.querySelector('.glossary-count').textContent = `${items.length} / ${G.list.length} 条`;
  box.querySelector('.glossary-list').innerHTML = items.length ? items.map(({ g, i }) => `<div class="glossary-item" id="g-${i}"><div class="glossary-h"><b>${esc(g.term)}</b>${g.alias.length ? ` <small>${esc(g.alias.join('、'))}</small>` : ''}<span class="tag">${esc(g.cat)}</span></div><div class="glossary-d">${g.def}</div></div>`).join('') : '<p class="empty-state">没有匹配的术语。</p>';
  if (focus != null) { const el = document.getElementById('g-' + focus); if (el) { el.scrollIntoView({ block: 'center' }); el.classList.add('flash'); } }
}
function openGlossary(focus) {
  const box = document.getElementById('glossary');
  if (!box) return;
  const input = box.querySelector('[data-ui="glossarySearch"]');
  if (focus != null) { glossaryState.q = ''; glossaryState.cat = ''; input.value = ''; }
  box.hidden = false; document.body.classList.add('glossary-open');
  renderGlossary(focus);
  if (focus == null) input.focus();
}
function closeGlossary() { const box = document.getElementById('glossary'); if (box) { box.hidden = true; document.body.classList.remove('glossary-open'); } }
document.addEventListener('input', e => { if (e.target.dataset?.ui === 'glossarySearch') { glossaryState.q = e.target.value; renderGlossary(); } });
document.addEventListener('click', e => {
  const t = e.target.closest?.('.term');
  if (t && !t.closest('[data-wiz],[data-act],button,a,summary,label,select')) { hideTermTip(); openGlossary(+t.dataset.term); return; }
  if (e.target.closest?.('[data-ui="openGlossary"]')) openGlossary();
  if (e.target.closest?.('[data-ui="closeGlossary"]')) closeGlossary();
  const c = e.target.closest?.('[data-gcat]');
  if (c) { glossaryState.cat = c.dataset.gcat; renderGlossary(); }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !document.getElementById('glossary')?.hidden) closeGlossary(); });

// ---------- 武器表（全部机甲武器，多维筛选与排序） ----------
const weaponTableDefaults = () => ({ q: '', mount: '', type: '', dmg: '', rangeType: '', src: '', book: '', tier: '', sp: '', sort: '', tags: [], excl: [], avail: false });
const weaponTableState = weaponTableDefaults();
// 武器来源：厂商牌照 / GMS / 天赋 / 骨架内建
function weaponOrigin(w) {
  if (w.exotic) return { key: w.official ? 'exotic_official' : 'exotic_3p', text: `异域 · ${w.pack_name || ''}${w.official ? '' : '（第三方）'}` };
  if (w.talent_item) return { key: 'talent', text: `天赋：${plain('talent', TALENTS[w.talent_id]) || ''}` };
  if (!w.source) {
    if (w.frame_only && FRAMES[w.frame_only]) return { key: 'integrated', text: `核心专属：${frameName(FRAMES[w.frame_only])}` };
    const f = D.frames.find(f => [...(f.core_system?.integrated || []), ...f.traits.flatMap(t => t.integrated || [])].includes(w.id));
    if (f) {
      const dup = D.frames.filter(x => frameName(x) === frameName(f)).length > 1;
      return { key: 'integrated', text: `内建：${frameName(f)}${dup && f.book_short ? `（${f.book_short}）` : ''}` };
    }
    const cb = D.core_bonuses.find(c => (c.integrated || []).includes(w.id));
    if (cb) return { key: 'integrated', text: `核心奖励：${plain('cb', cb)}` };
    return { key: 'integrated', text: '内建：骨架' };
  }
  if (w.source === 'GMS' && (!w.license || w.license === 'GMS')) return { key: 'GMS', text: 'GMS' };
  return { key: w.source, text: `${w.source} · ${Z.frames[nk(w.license)] || w.license} ${['', 'I', 'II', 'III'][w.license_level] || ''}` };
}
function weaponEffectHtml(w) {
  let h = '';
  if (w.effect) h += `<p>${w.effect}</p>`;
  if (w.on_attack) h += `<p><b>攻击时：</b>${txt(w.on_attack)}</p>`;
  if (w.on_hit) h += `<p><b>命中时：</b>${txt(w.on_hit)}</p>`;
  if (w.on_crit) h += `<p><b>会心一击时：</b>${txt(w.on_crit)}</p>`;
  const sharedEffect = w.profiles?.length > 1 && w.profiles.every(pf => pf.effect && pf.effect === w.profiles[0].effect) ? w.profiles[0].effect : '';
  if (sharedEffect) h += `<p>${sharedEffect}</p>`;
  for (const pf of w.profiles || []) h += `<div class="wt-profile"><b>${esc(pf.name || '')}</b>：${esc([rngText(pf.range || w.range), dmgText(pf.damage || w.damage), tagsPlain(pf.tags)].filter(Boolean).join(' · '))}${pf.effect && pf.effect !== sharedEffect ? `<p>${pf.effect}</p>` : ''}${pf.on_hit ? `<p><b>命中时：</b>${txt(pf.on_hit)}</p>` : ''}${pf.on_crit ? `<p><b>会心一击时：</b>${txt(pf.on_crit)}</p>` : ''}${pf.on_attack ? `<p><b>攻击时：</b>${txt(pf.on_attack)}</p>` : ''}${actsHtml(pf)}</div>`;
  h += actsHtml(w);
  h += equipmentLoreHtml(w);
  return h || '<span class="muted">—</span>';
}
function weaponTableMatches(w, p) {
  const s = weaponTableState, o = weaponOrigin(w);
  const wtypes = weaponAllTypes(w);
  if (s.mount && w.mount !== s.mount) return false;
  if (s.type && !wtypes.includes(s.type)) return false;
  if (s.src === 'ext' ? !w.ext : s.src === 'core' ? w.ext : s.src && o.key !== s.src) return false;
  if (!weaponMatchesExtraFilters(w, s)) return false;
  if (s.avail && !(w.source ? itemAvailable(p, w) : true)) return false;
  const q = s.q.trim().toLocaleLowerCase();
  if (!q) return true;
  const allTagsText = tagsPlain([...(w.tags || []), ...(w.profiles || []).flatMap(pf => pf.tags || [])]);
  const hay = `${plain('item', w)} ${w.name} ${o.text} ${itemBookLabel(itemBookId(w))} ${wtypes.map(t => T.wtype[t] || '').join(' ')} ${stripHtml(weaponEffectHtml(w))} ${allTagsText}`.toLocaleLowerCase();
  return q.split(/\s+/).every(wd => hay.includes(wd));
}
function renderWeaponTable() {
  const box = document.getElementById('weaponTable');
  if (!box?.querySelector) return;
  const p = P(), s = weaponTableState;
  const mounts = ['Auxiliary', 'Main', 'Heavy', 'Superheavy', 'Ship-class', 'Drone'];
  const types = [...new Set(D.weapons.flatMap(w => weaponAllTypes(w)))];
  const sel = (key, label, cur, opts) => `<label class="filter-field"><span>${label}</span><select data-wt="${key}">${opts.map(([v, t]) => `<option value="${esc(v)}" ${v === cur ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
  box.querySelector('.wt-filters').innerHTML =
    sel('mount', '尺寸', s.mount, [['', '全部尺寸'], ...mounts.map(m => [m, T.mount[m] || m])]) +
    sel('type', '类型', s.type, [['', '全部类型'], ...types.map(t => [t, T.wtype[t] || (t === '???' ? '特殊' : t)])]) +
    sel('dmg', '伤害', s.dmg, WEAPON_DMG_OPTS) +
    sel('rangeType', '射程/范围', s.rangeType, WEAPON_RANGE_OPTS) +
    sel('src', '来源', s.src, [['', '全部来源'], ['GMS', 'GMS（无需牌照）'], ...MAKERS.slice(1).map(m => [m, makerName(m)]), ['talent', '天赋'], ['integrated', '骨架内建'], ['core', '核心规则书'], ['ext', '扩展']]) +
    `<label class="filter-field"><span>规则书</span><select data-wt="book">${itemBookSelectOptions(D.weapons, s.book)}</select></label>` +
    sel('tier', '牌照等级', s.tier, ITEM_TIER_OPTS) +
    sel('sp', 'SP', s.sp, [['', '全部 SP'], ['0', '0 SP'], ['1+', '耗 SP (≥1)']]) +
    sel('sort', '排序', s.sort, WEAPON_SORT_OPTS) +
    `<label class="chk"><input type="checkbox" data-wt="avail" ${s.avail ? 'checked' : ''}>只看当前角色可用</label>` +
    `<div class="wt-tag-host">${tagChipBarHtml('武器标签', WEAPON_TAG_CHIPS, WEAPON_EXCL_CHIPS, s.tags, s.excl, 'data-wt-act', 'is-wt')}</div>`;
  const order = ['GMS', ...MAKERS.slice(1), 'talent', 'integrated'];
  const prevCtx = STAT_CTX;
  STAT_CTX = {};
  try {
  const defaultCmp = (a, b) => {
    const oa = weaponOrigin(a), ob = weaponOrigin(b);
    return order.indexOf(oa.key) - order.indexOf(ob.key) || oa.text.localeCompare(ob.text, 'zh') || (a.license_level || 0) - (b.license_level || 0) || mounts.indexOf(a.mount) - mounts.indexOf(b.mount);
  };
  const rows = sortWeaponsList(D.weapons.filter(w => weaponTableMatches(w, p)), s.sort, defaultCmp);
  box.querySelector('.wt-count').textContent = `${rows.length} / ${D.weapons.length} 件武器`;
  box.querySelector('.wt-body').innerHTML = rows.length ? rows.map(w => {
    const o = weaponOrigin(w), ok = !w.source || itemAvailable(p, w);
    const tList = weaponAllTypes(w);
    return `<tr class="${ok ? '' : 'locked'}"><td class="wt-name"><b>${esc(plain('item', w))}</b>${extBadge(w)}${plain('item', w) !== w.name ? `<small>${esc(w.name)}</small>` : ''}</td>
      <td>${esc(o.text)}</td><td>${esc(T.mount[w.mount] || w.mount)}</td><td>${esc(tList.length > 1 ? tList.map(t => T.wtype[t] || t).join('/') : (T.wtype[w.type] || (w.type === '???' ? '特殊' : w.type)))}</td>
      <td>${esc(summaryRangeText(w)) || '—'}</td><td>${esc(summaryDmgText(w)) || '—'}</td><td>${esc(tagsPlain(w.tags?.length ? w.tags : w.profiles?.[0]?.tags)) || '—'}</td><td>${w.sp || '—'}</td>
      <td class="wt-effect">${weaponEffectHtml(w)}</td></tr>`;
  }).join('') : '<tr><td colspan="9" class="empty-state">没有符合条件的武器。可减少标签或筛选条件，或点击重置。</td></tr>';
  } finally { STAT_CTX = prevCtx; }
  highlightTerms(box.querySelector('.wt-body'));
}
function openWeaponTable() { const box = document.getElementById('weaponTable'); if (!box) return; box.hidden = false; renderWeaponTable(); box.querySelector('[data-wt="q"]').focus(); }
function closeWeaponTable() { const box = document.getElementById('weaponTable'); if (box) box.hidden = true; }
document.addEventListener('input', e => { if (e.target.dataset?.wt === 'q') { weaponTableState.q = e.target.value; renderWeaponTable(); } });
document.addEventListener('change', e => {
  const k = e.target.dataset?.wt;
  if (k && k !== 'q') { weaponTableState[k] = e.target.type === 'checkbox' ? e.target.checked : e.target.value; renderWeaponTable(); }
});
document.addEventListener('click', e => {
  if (e.target.closest?.('[data-ui="openWeaponTable"]')) openWeaponTable();
  if (e.target.closest?.('[data-ui="closeWeaponTable"]')) closeWeaponTable();
  if (e.target.closest?.('[data-ui="resetWeaponTable"]')) { Object.assign(weaponTableState, weaponTableDefaults()); document.querySelector('[data-wt="q"]').value = ''; renderWeaponTable(); return; }
  const wtAct = e.target.closest?.('[data-wt-act]');
  if (wtAct) {
    const act = wtAct.dataset.wtAct, val = wtAct.dataset.val;
    if (act === 'tagToggle' && val) weaponTableState.tags = weaponTableState.tags.includes(val) ? weaponTableState.tags.filter(x => x !== val) : [...weaponTableState.tags, val];
    if (act === 'exclToggle' && val) weaponTableState.excl = weaponTableState.excl.includes(val) ? weaponTableState.excl.filter(x => x !== val) : [...weaponTableState.excl, val];
    if (act === 'tagClear') { weaponTableState.tags = []; weaponTableState.excl = []; }
    renderWeaponTable();
  }
});
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !document.getElementById('weaponTable')?.hidden) closeWeaponTable(); });
