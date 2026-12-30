"use strict";
// Core-book character-building helpers. No combat-state/conditional bonuses are applied here.
function inheritedTrait(m) {
  if(m.frame !== 'mf_ext_kanggeduo') return null;
  const source=FRAMES[m.legacyFrame], index=Number(m.legacyTrait);
  if(!source || source.required_core_bonus || m.legacyTrait==='' || !Number.isInteger(index)) return null;
  const trait=source.traits[index];
  return trait ? {...trait, name:`${trait.name}（遗产：${frameName(source)}）`, inherited_from:source.id} : null;
}
function mechTraits(m) {
  const extra=inheritedTrait(m);
  const raw = FRAMES[m?.frame]?.traits || [];
  const skipIdx = m?.aftermarketTrait !== '' && m?.aftermarketTrait != null && Number.isInteger(Number(m.aftermarketTrait)) ? Number(m.aftermarketTrait) : -1;
  const base = skipIdx >= 0 && skipIdx < raw.length ? raw.filter((_, i) => i !== skipIdx) : raw;
  return [...base, ...(extra?[extra]:[])];
}
function createKanggeduo(p, original) {
  if((!hasCB(p,'cb_ext_kanggeduo_chassis')&&!db.ignoreLimits) || !original || FRAMES[original.frame]?.required_core_bonus) return null;
  const backup=blankMech('mf_ext_kanggeduo');
  backup.name=`${original.name} · 康格多备用机`;
  backup.legacyFrame=original.frame;
  for(const k of ['prototypeType','prototypeDamage','prototypeOptics','prototypeSmart','prototypeReactor']) if(original[k]) backup[k]=original[k];
  p.mechs.push(backup);p.activeMech=p.mechs.length-1;
  return backup;
}
function kanggeduoSetup(p,m) {
  if(m.frame!=='mf_ext_kanggeduo') return hasCB(p,'cb_ext_kanggeduo_chassis') ? '<p><button data-act="addKanggeduo">配置康格多备用机</button></p>' : '';
  const ids=[...new Set([...p.mechs.filter(x=>!FRAMES[x.frame]?.required_core_bonus).map(x=>x.frame),m.legacyFrame])].filter(id=>FRAMES[id]&&!FRAMES[id].required_core_bonus);
  const source=FRAMES[m.legacyFrame];
  return `<section class="fc-note"><b>康格多备用配置 · 遗产</b><p>首次部署时选择原始机甲的一个特征，直到下次全面维修前保持该选择。武器与系统单独配置；部署、原机甲被毁及超限重置按核心奖励在战斗中结算。</p>
    <label>原始骨架 <select data-k="mech.legacyFrame"><option value="">— 选择原始机甲 —</option>${ids.map(id=>opt(id,esc(frameName(FRAMES[id])),id===m.legacyFrame)).join('')}</select></label>
    <label>继承特征 <select data-k="mech.legacyTrait"><option value="">— 选择一个特征 —</option>${(source?.traits||[]).map((t,i)=>opt(String(i),esc(t.name),String(i)===String(m.legacyTrait))).join('')}</select></label>
    <p class="muted">部署时自带 1 CP。继承特征的规则全文会列在下方，并随角色卡保存和导出。</p></section>`;
}
function talentEquipment(p, field) {
  const ids = [];
  for (const [id, rank] of Object.entries(p.talents)) {
    const ranks = (TALENTS[id]?.ranks || []).slice(0, rank);
    const exclusive = ranks.filter(r => r.exclusive && r[field]?.length);
    const active = [...ranks.filter(r => !r.exclusive), ...exclusive.slice(-1)];
    active.forEach(r => ids.push(...(r[field] || [])));
  }
  return [...new Set(ids)].map(id => WEAPONS[id] || SYSTEMS[id] || MODS[id]).filter(Boolean);
}
function evalPilotBonusVal(val, grit) {
  if (typeof val === 'number') return val;
  const s = String(val ?? '').replace(/\{grit\}/g, String(grit || 0));
  if (/^[\d\s+-]+$/.test(s)) return s.split('+').reduce((a, b) => a + (Number(b.trim()) || 0), 0);
  return Number(s) || 0;
}
function buildBonuses(p, m) {
  const f = FRAMES[m.frame];
  const sources = [
    ...new Set(p.coreBonuses.map(id => CBS[id]).filter(Boolean)),
    ...new Set(m.systems.map(id => SYSTEMS[id]).filter(Boolean)),
    ...mechTraits(m),
    ...Object.entries(p.talents).flatMap(([id, rank]) => (TALENTS[id]?.ranks || []).slice(0, rank)),
  ];
  return sources.flatMap(s => (s.bonuses || []).map(b=>({...b,coreBonus:!!CBS[s.id]})));
}
function isStaticBonusFilter(b) {
  return !b.weapon_types?.length && !b.weapon_sizes?.length && !b.damage_types?.length && !b.range_types?.length;
}
function staticBonus(p, m, id) {
  const list = buildBonuses(p, m).filter(b => b.id === id && isStaticBonusFilter(b) && !b.max_cap);
  const hasOtherCbBonus = list.some(b => b.coreBonus && !b.no_cb_stack && (Number(b.val) || 0) > 0);
  return list.reduce((n, b) => n + (b.coreBonus && b.no_cb_stack && hasOtherCbBonus ? 0 : (Number(b.val) || 0)), 0);
}
function cappedBonusDelta(p, m, id, baseWithoutCapped) {
  let cur = baseWithoutCapped;
  for (const b of buildBonuses(p, m).filter(x => x.id === id && isStaticBonusFilter(x) && x.max_cap)) {
    const v = Number(b.val) || 0;
    if (v > 0 && cur < b.max_cap) cur = Math.min(b.max_cap, cur + v);
  }
  return cur - baseWithoutCapped;
}
function stetindEmptyMounts(p, m) {
  if (!mechHasTrait(m, '极简')) return 0;
  const mounts = mountsOf(p, m), links = linkedMounts(p, m);
  let n = 0;
  for (const mt of mounts) {
    if (mt.type === 'Integrated' || mt.reserve || links.has(mt.key)) continue;
    if (m.systems?.includes('ms_pl_tactical_belt') && m.beltMount === mt.key) continue;
    const slots = m.loadout?.[mt.key]?.slots || [];
    if (!slots.some(sl => sl && sl.w)) n++;
  }
  return n;
}
function stetindSpAlloc(m) {
  if (!mechHasTrait(m, '再生能量循环')) return { speed: 0, save: 0, sensor: 0, total: 0 };
  const speed = Math.max(0, Math.min(3, Number(m.stetindSpSpeed) || 0));
  const save = Math.max(0, Math.min(3, Number(m.stetindSpSave) || 0));
  const sensor = Math.max(0, Math.min(3, Number(m.stetindSpSensor) || 0));
  return { speed, save, sensor, total: speed + save + sensor };
}
function staticBonusEntries(p, m, id) {
  const entries = [];
  const cbObjs = [...new Set(p.coreBonuses || [])].map(cbId => CBS[cbId]).filter(Boolean);
  const hasOtherCbBonus = cbObjs.some(c => (c.bonuses || []).some(b => b.id === id && isStaticBonusFilter(b) && !b.max_cap && !b.no_cb_stack && (Number(b.val) || 0) > 0));
  const collect = (label, list, isCb = false) => {
    for (const b of list || []) {
      if (b.id !== id || !isStaticBonusFilter(b) || b.max_cap) continue;
      if (isCb && b.no_cb_stack && hasOtherCbBonus) continue;
      const val = Number(b.val) || 0;
      if (val) entries.push({ label, val });
    }
  };
  for (const c of cbObjs) collect(`核心奖励「${plain('cb', c)}」`, c.bonuses, true);
  for (const sysId of new Set(m.systems || [])) {
    const s = SYSTEMS[sysId];
    if (s) collect(`系统「${plain('item', s)}」`, s.bonuses);
  }
  for (const t of mechTraits(m)) collect(`骨架特征「${t.name}」`, t.bonuses);
  for (const [tid, rank] of Object.entries(p.talents || {})) {
    const t = TALENTS[tid];
    if (!t) continue;
    (t.ranks || []).slice(0, rank).forEach((rk, i) => collect(`天赋「${plain('talent', t)} ${['I', 'II', 'III'][i] || i + 1}」`, rk.bonuses));
  }
  return entries;
}
function mechAiSummary(p, m) {
  const f = FRAMES[m.frame];
  const eq = equippedWeapons(p, m);
  const intMods = typeof integratedWeaponMods === 'function' ? integratedWeaponMods(p, m) : [];
  const all = [...eq.map(e => e.w), ...eq.flatMap(e => e.mods || (e.mod ? [e.mod] : [])), ...intMods, ...m.systems.map(id => SYSTEMS[id]).filter(Boolean)];
  const aiItems = all.filter(x => (x.tags || []).some(t => t.id === 'tg_ai'));
  const selfExemptAi = aiItems.filter(x => (x.bonuses || []).some(b => b.id === 'ai_cap' && Number(b.val) >= 1)).length;
  const nonCoreAi = aiItems.length - selfExemptAi;
  const coreAi = (f?.core_system?.tags || []).some(t => t.id === 'tg_ai') ? 1 : 0;
  const noOtherAi = !!(f?.no_other_ai || f?.core_system?.no_other_ai);
  const used = aiItems.length + coreAi;
  const cap = noOtherAi ? Math.max(coreAi, 1) + selfExemptAi : 1 + staticBonus(p, m, 'ai_cap');
  return { used, cap, coreAi, nonCoreAi, noOtherAi };
}
function mechExoticSummary(p, m) {
  const entries = [];
  if (m && FRAMES[m.frame]) {
    const eq = equippedWeapons(p, m);
    const groupCounts = {};
    const pairHandled = new Set();
    for (let idx = 0; idx < eq.length; idx++) {
      const e = eq[idx], w = e.w;
      if (w.counts_as_exotic) {
        if (w.exotic_group) {
          groupCounts[w.exotic_group] = groupCounts[w.exotic_group] || { name: plain('item', w), id: w.id, n: 0 };
          groupCounts[w.exotic_group].n++;
        } else if (w.exotic_pair_same_mount) {
          if (!pairHandled.has(idx)) {
            const partnerIdx = eq.findIndex((o, j) => j > idx && !pairHandled.has(j) && o.mount.key === e.mount.key && o.w.id === w.exotic_pair_same_mount);
            if (partnerIdx >= 0) {
              pairHandled.add(idx); pairHandled.add(partnerIdx);
              entries.push({ id: `${w.id}+${eq[partnerIdx].w.id}`, name: `${plain('item', w)}＋${plain('item', eq[partnerIdx].w)}`, kind: 'weapon', note: '同挂载点计 1 件' });
            } else {
              entries.push({ id: w.id, name: plain('item', w), kind: 'weapon' });
            }
          }
        } else {
          entries.push({ id: w.id, name: plain('item', w), kind: 'weapon' });
        }
      }
      for (const md of (e.mods || (e.mod ? [e.mod] : []))) {
        if (md.counts_as_exotic) entries.push({ id: md.id, name: plain('item', md), kind: 'mod' });
      }
    }
    for (const g of Object.values(groupCounts)) {
      entries.push({ id: g.id, name: g.n > 1 ? `${g.name} ×${g.n}` : g.name, kind: 'weapon', note: g.n > 1 ? '合并计 1 件' : '' });
    }
    for (const id of m.systems || []) {
      const s = SYSTEMS[id];
      if (s?.counts_as_exotic) entries.push({ id: s.id, name: plain('item', s), kind: 'system' });
    }
    for (const md of (typeof integratedWeaponMods === 'function' ? integratedWeaponMods(p, m) : [])) {
      if (md.counts_as_exotic) entries.push({ id: md.id, name: plain('item', md), kind: 'mod' });
    }
  }
  const pg = p?.gear || {};
  for (const id of [pg.armor, ...(pg.weapons || []), ...(pg.items || [])].filter(Boolean)) {
    const it = GEAR[id];
    if (it?.counts_as_exotic) entries.push({ id: it.id, name: plain('gear', it), kind: 'pilot_gear', note: it.madrigal_suit ? '含牧歌子装备' : '驾驶员装备' });
  }
  for (const id of p?.coreBonuses || []) {
    const cb = CBS[id];
    if (cb?.counts_as_exotic) entries.push({ id: cb.id, name: plain('cb', cb), kind: 'core_bonus', note: '核心奖励（奇异装备）' });
  }
  return { used: entries.length, cap: 2, entries };
}
function mechStatBreakdown(p, m) {
  const f = FRAMES[m.frame];
  if (!f) return null;
  const st = mechStats(p, m), s = f.stats, h = p.hase, L = LV(p.ll);
  const fmtSigned = n => (n >= 0 ? `+${n}` : `${n}`);
  const fmtSize = v => (v === 0.5 ? '½' : String(v));
  const addBonusRows = (rows, id) => {
    for (const e of staticBonusEntries(p, m, id)) rows.push([e.label, fmtSigned(e.val)]);
  };
  const noGritHp = !!(f.no_grit_hp || (inheritedTrait(m)?.inherited_from === 'mf_ext_emperor' && FRAMES[m.legacyFrame]?.traits[Number(m.legacyTrait)]?.name === '风暴盾'));
  const make = (label, value, base, rows, note = '') => ({
    label,
    value,
    base,
    delta: typeof value === 'number' && typeof base === 'number' ? value - base : 0,
    rows,
    note,
  });

  const emptyMounts = stetindEmptyMounts(p, m);
  const stSp = stetindSpAlloc(m);

  const hpRows = [['骨架基础', String(s.hp)]];
  if (noGritHp) hpRows.push(['风暴盾特征', '不计毅力']);
  else if (L.grit) hpRows.push([`毅力 (LL${p.ll})`, fmtSigned(L.grit)]);
  if (h.hull) hpRows.push([`机体 (+${h.hull}) × 2`, fmtSigned(h.hull * 2)]);
  addBonusRows(hpRows, 'hp');
  if (emptyMounts) hpRows.push([`骨架特征「极简」（空挂载点 ×${emptyMounts}）`, fmtSigned(emptyMounts)]);

  const armorRows = [['骨架基础', String(s.armor)]];
  addBonusRows(armorRows, 'armor');
  if (emptyMounts) armorRows.push([`骨架特征「极简」（空挂载点 ×${emptyMounts}）`, fmtSigned(emptyMounts)]);
  const rawArmor = s.armor + staticBonus(p, m, 'armor') + emptyMounts;

  const evaRows = [['骨架基础', String(s.evasion)]];
  if (h.agi) evaRows.push(['敏捷 AGI', fmtSigned(h.agi)]);
  addBonusRows(evaRows, 'evasion');

  const edefRows = [['骨架基础', String(s.edef)]];
  if (h.sys) edefRows.push(['系统 SYS', fmtSigned(h.sys)]);
  addBonusRows(edefRows, 'edef');

  const spdRows = [['骨架基础', String(s.speed)]];
  if (Math.floor(h.agi / 2)) spdRows.push([`敏捷 (+${h.agi}) ÷ 2`, fmtSigned(Math.floor(h.agi / 2))]);
  addBonusRows(spdRows, 'speed');
  if (stSp.speed) spdRows.push(['骨架特征「再生能量循环」', fmtSigned(stSp.speed)]);

  const sizeRows = [['骨架基础', fmtSize(s.size)]];
  addBonusRows(sizeRows, 'size');

  const heatRows = [['骨架基础', String(s.heatcap)]];
  if (h.eng) heatRows.push(['工程 ENG', fmtSigned(h.eng)]);
  addBonusRows(heatRows, 'heatcap');

  const repRows = [['骨架基础', String(s.repcap)]];
  if (Math.floor(h.hull / 2)) repRows.push([`机体 (+${h.hull}) ÷ 2`, fmtSigned(Math.floor(h.hull / 2))]);
  addBonusRows(repRows, 'repcap');

  const sensorRows = [['骨架基础', String(s.sensor_range)]];
  addBonusRows(sensorRows, 'sensor');
  if (stSp.sensor) sensorRows.push(['骨架特征「再生能量循环」', fmtSigned(stSp.sensor)]);

  const saveRows = [['骨架基础', String(s.save)]];
  if (L.grit) saveRows.push([`毅力 (LL${p.ll})`, fmtSigned(L.grit)]);
  addBonusRows(saveRows, 'save');
  if (stSp.save) saveRows.push(['骨架特征「再生能量循环」', fmtSigned(stSp.save)]);
  if (hasCB(p, 'cb_ode_swan_song')) {
    const baseSave = s.save + L.grit + staticBonus(p, m, 'save') + stSp.save;
    const swanDelta = cappedBonusDelta(p, m, 'save', baseSave);
    saveRows.push(['核心奖励「天鹅绝唱」（封顶 18）', swanDelta ? fmtSigned(swanDelta) : '+0（已达上限 18）']);
  }

  const techRows = [['骨架基础', fmtSigned(s.tech_attack)]];
  if (h.sys) techRows.push(['系统 SYS', fmtSigned(h.sys)]);
  addBonusRows(techRows, 'tech_attack');

  const limRows = [[`工程 (+${h.eng}) ÷ 2`, fmtSigned(Math.floor(h.eng / 2))]];
  addBonusRows(limRows, 'limited_bonus');

  const spRows = [['骨架基础', String(s.sp)]];
  if (L.grit) spRows.push([`毅力 (LL${p.ll})`, fmtSigned(L.grit)]);
  if (Math.floor(h.sys / 2)) spRows.push([`系统 (+${h.sys}) ÷ 2`, fmtSigned(Math.floor(h.sys / 2))]);
  addBonusRows(spRows, 'sp');

  return {
    hp: make('HP', st.hp, s.hp, hpRows),
    armor: make('装甲', st.armor, s.armor, armorRows, mechHasTrait(m, '柔性机体') ? '柔性机体：装甲恒为 0，无法从任何来源获得装甲' : (rawArmor > 4 ? '规则上限为 4 点装甲' : '')),
    structure: make('结构', st.structure, s.structure, [['骨架基础', String(s.structure)]]),
    stress: make('压力', st.stress, s.stress, [['骨架基础', String(s.stress)]]),
    evasion: make('回避', st.evasion, s.evasion, evaRows),
    edef: make('电子防御', st.edef, s.edef, edefRows),
    speed: make('速度', st.speed, s.speed, spdRows),
    size: make('大小', fmtSize(st.size), fmtSize(s.size), sizeRows, st.size !== s.size ? `基础 ${fmtSize(s.size)} → 最终 ${fmtSize(st.size)}（范围 ½–3）` : ''),
    heatcap: make('热度上限', st.heatcap, s.heatcap, heatRows),
    repcap: make('维修上限', st.repcap, s.repcap, repRows),
    sensor: make('感应', st.sensor, s.sensor_range, sensorRows),
    save: make('豁免目标', st.save, s.save, saveRows),
    tech: make('科技攻击', fmtSigned(st.tech), fmtSigned(s.tech_attack), techRows),
    attack: make('攻击加值', fmtSigned(st.attack), '+0', [[`毅力 (LL${p.ll})`, fmtSigned(L.grit)]]),
    limited: make('受限加成', fmtSigned(st.limited), '+0', limRows, hasCB(p, 'cb_piof_curveball') ? '另含「曲线球」：榴弹类系统额外 +2 受限次数' : ''),
    sp: make('系统点数 SP', st.sp, s.sp, spRows, `当前已用 ${st.spUsed} SP，剩余 ${st.sp - st.spUsed} SP`),
  };
}
function pilotStatBreakdown(p) {
  const L = LV(p.ll), ps = pilotStats(p), a = GEAR[p.gear.armor];
  const armorName = a ? `装甲「${plain('gear', a)}」` : '';
  const baseMap = { hp: 6, armor: 0, evasion: 10, edef: 10, speed: 4 };
  const labelMap = { hp: 'HP', armor: '装甲', evasion: '回避', edef: '电子防御', speed: '速度' };
  const out = {};
  for (const k of ['hp', 'armor', 'evasion', 'edef', 'speed']) {
    const rows = [['驾驶员基础', String(baseMap[k])]];
    if (k === 'hp' && L.grit) rows.push([`毅力 (LL${p.ll})`, `+${L.grit}`]);
    for (const b of (a?.bonuses || [])) {
      if (b.id === 'pilot_' + k) {
        const v = evalPilotBonusVal(b.val, L.grit);
        const exprNote = String(b.val).includes('{grit}') ? `（${String(b.val).replace(/\{grit\}/g, `毅力 +${L.grit}`)}）` : '';
        rows.push([armorName, b.replace ? `设为 ${v}${exprNote}` : `+${v}${exprNote}`]);
      }
    }
    out[k] = { label: labelMap[k], value: ps[k], base: baseMap[k], delta: ps[k] - baseMap[k], rows, note: '' };
  }
  out.size = { label: '大小', value: '½', base: '½', delta: 0, rows: [['驾驶员基础', '½']], note: '' };
  return out;
}
function slotAccepts(mount, index, slots, m = null) {
  if (mount.type === 'Flex' && index === 1 && WEAPONS[slots[0]?.w]?.mount === 'Main') return [];
  if (mount.type === 'Main/Aux' && !mount.reserve && m && mechHasTrait(m, '舞池溅血')) {
    if (index === 0) return ['Heavy', 'Main', 'Auxiliary'];
    if (index === 1 && WEAPONS[slots[0]?.w]?.mount === 'Heavy') return [];
  }
  return MOUNT_SLOTS[mount.type]?.[index] || [];
}
function mechHasTrait(m, name) {
  return !!m && mechTraits(m).some(t => t.name === name || t.name?.startsWith(name + '（遗产：'));
}
function fusilierEligible(w, m) {
  if (!w || w.no_bonus || w.no_bonuses || !mechHasTrait(m, '枪决')) return false;
  if (w.fusilier) return true;
  const cw = w.id?.startsWith('mw_prototype_') ? configuredWeapon(w, m) : w;
  const raw = cw.types || [cw.type];
  return (raw.includes('???') || raw.some(t => t && t !== 'Melee')) && !(raw.length === 1 && raw[0] === 'Rifle');
}
function mechWeaponTypes(w, m, base) {
  const src = base || w;
  const rawTypes = src.types || (src.type ? [src.type] : null) || w.types || [w.type];
  const out = rawTypes.includes('???') ? ['CQB','Rifle','Launcher','Cannon','Nexus'] : [...rawTypes];
  if (!src.no_bonuses && !w.no_bonus && !w.no_bonuses && mechHasTrait(m, '近威胁目标处理器') && out.includes('Launcher') && !out.includes('CQB')) out.push('CQB');
  const rawTags = [...(src.tags || []), ...(w.tags || [])];
  if (!src.no_bonuses && !w.no_bonus && !w.no_bonuses && mechHasTrait(m, '“军团”集群被甲') && out.some(t => t && t !== 'Melee') && rawTags.some(t => t.id === 'tg_loading') && !out.includes('Nexus')) out.push('Nexus');
  return out;
}
function canModify(w, mod, mount, m) {
  const wtypes = mechWeaponTypes(w, m);
  if ((mount.noMods && !w.allow_mods) || w.no_mods) return false;
  if (mod.frame_only && m?.frame !== mod.frame_only) return false;
  if (mod.allowed_types?.length && !wtypes.some(t => mod.allowed_types.includes(t))) return false;
  if (mod.allowed_sizes?.length && !mod.allowed_sizes.includes(w.mount)) return false;
  if (!wtypes.some(t => !(mod.restricted_types || []).includes(t))) return false;
  if ((mod.restricted_sizes || []).includes(w.mount)) return false;
  if (mod.no_aoe) {
    const aoeTypes = ['Blast', 'Burst', 'Line', 'Cone'];
    const ranges = [...(w.range || []), ...(w.profiles || []).flatMap(pf => pf.range || [])];
    if (ranges.some(r => aoeTypes.includes(r.type))) return false;
  }
  if (mod.restricted_range_types?.length) {
    const ranges = [...(w.range || []), ...(w.profiles || []).flatMap(pf => pf.range || [])];
    if (ranges.some(r => mod.restricted_range_types.includes(r.type))) return false;
  }
  if (mod.restricted_tags?.length) {
    const tags = [...(w.tags || []), ...(w.profiles || []).flatMap(pf => pf.tags || [])];
    if (tags.some(t => mod.restricted_tags.includes(t.id))) return false;
  }
  if (mod.allowed_damage_types?.length) {
    const dmgs = [...(w.damage || []), ...(w.profiles || []).flatMap(pf => pf.damage || [])];
    if (!dmgs.some(d => mod.allowed_damage_types.includes(d.type))) return false;
  }
  return true;
}
// 超重型武器可另占的挂载点。扩展核心奖励「超重挂载」（mt.key === 'sh'）的超重型挂载点：机甲有重型挂载点时，必须占用它；霎间军械库备用挂载点不与常规挂载点跨区链接。
function superheavyLinkTargets(mounts, mt) {
  const pool = mounts.filter(x => x.key !== mt.key && x.type !== 'Integrated' && !!x.reserve === !!mt.reserve);
  return mt.key === 'sh' && pool.some(x => x.type === 'Heavy') ? pool.filter(x => x.type === 'Heavy') : pool;
}
function linkedMounts(p, m) {
  const mounts = mountsOf(p, m), links = new Map();
  for (const mt of mounts) {
    const st = m?.loadout?.[mt.key];
    const target = superheavyLinkTargets(mounts, mt).find(x => x.key === st?.link);
    if (['Heavy', 'Superheavy'].includes(mt.type) && WEAPONS[st?.slots?.[0]?.w]?.mount === 'Superheavy' && target && !links.has(target.key)) {
      links.set(target.key, mt.key);
    }
  }
  return links;
}
function addLimitedVal(val, bonus) {
  if (Number.isFinite(+val)) return +val + bonus;
  const m = String(val).match(/^(.*\d)\+(\d+)$/);
  return m ? `${m[1]}+${+m[2] + bonus}` : `${val}+${bonus}`;
}
function limitedTags(tags, p, m, item) {
  if (item?.no_limited_bonus) return (tags || []).map(t => ({ ...t }));
  let bonus = (item?.no_eng_limited_bonus ? 0 : Math.floor(p.hase.eng / 2)) + staticBonus(p, m, 'limited_bonus');
  if (item && SYSTEMS[item.id] && hasCB(p, 'cb_piof_curveball') && systemCategories(item).includes('Grenade')) bonus += 2;
  if (item && SYSTEMS[item.id] && mechHasTrait(m, '内置挂点') && m?.wfzHardpointSys === item.id && systemCategories(item).some(c => c === 'Grenade' || c === 'Mine')) bonus += 1;
  return (tags || []).map(t => t.id === 'tg_limited' && bonus ? { ...t, val: addLimitedVal(t.val, bonus) } : t);
}
function configuredWeapon(w, m, slot) {
  let out = w;
  if(w.select_profile) { const pf=w.profiles[int(slot?.profile,0,w.profiles.length-1)]; out = {...w,...pf,effect:[w.effect,pf.effect].filter(Boolean).join(' '),id:w.id,name:w.name,profiles:w.profiles,selected_profile:pf.name}; }
  else if (w.id.startsWith('mw_prototype_')) {
    const type = ['Melee','CQB','Rifle','Cannon','Launcher','Nexus'].includes(m.prototypeType) ? m.prototypeType : 'Rifle';
    const damage = ['Kinetic','Explosive','Energy'].includes(m.prototypeDamage) ? m.prototypeDamage : 'Kinetic';
    out = { ...w, type, range: [{type: type === 'Melee' ? 'Threat' : 'Range', val: type === 'Melee' ? 1 : 10}],
      damage: w.damage.map(d => ({...d, type: damage})), tags: [...w.tags, ...(w.talent_rank >= 2 && m.prototypeSmart === 'yes' ? [{id:'tg_smart'}] : [])] };
  }
  if (slot?.fusilier && fusilierEligible(out, m)) {
    const addOk = tags => (tags || []).some(t => t.id === 'tg_overkill') ? [...(tags || [])] : [...(tags || []), { id: 'tg_overkill' }];
    out = {
      ...out, type: 'Rifle', types: ['Rifle'], tags: addOk(out.tags),
      ...(out.profiles ? { profiles: out.profiles.map(pf => ({ ...pf, type: 'Rifle', types: ['Rifle'], tags: addOk(pf.tags || out.tags) })) } : {}),
      fusilier: true,
    };
  }
  return out;
}
function holidaySiblingMainRange(p, m, ctx) {
  if (!ctx?.mount || !m?.loadout?.[ctx.mount.key]?.slots) return 0;
  let best = 0;
  for (const [idx, sl] of m.loadout[ctx.mount.key].slots.entries()) {
    if (idx === ctx.i || !sl?.w || !WEAPONS[sl.w]) continue;
    const sw = configuredWeapon(WEAPONS[sl.w], m, sl);
    if (sw.mount !== 'Main') continue;
    const spf = effectiveProfile(sw, sw.profiles ? sw.profiles[0] : sw, combinedWeaponMod(sw, sl), p, m);
    for (const r of spf.range || []) {
      if (r.type === 'Range' && Number.isFinite(+r.val)) best = Math.max(best, +r.val);
    }
  }
  return best;
}
function effectiveProfile(w, profile, mod, p, m, ctx = null) {
  const base = w.select_profile ? w : (profile || w);
  const wtypes = mechWeaponTypes(w, m, base);
  if (mod?.added_types?.length) for (const t of mod.added_types) if (!wtypes.includes(t)) wtypes.push(t);
  const isRanged = wtypes.some(t => t && t !== 'Melee');
  const isReserve = !!ctx?.mount?.reserve;
  const allowTraitBonus = !base.no_bonuses && !w.no_bonus && !w.no_bonuses && !isReserve;
  let rawRange = [...(base.range || w.range || [])];
  if (allowTraitBonus && mechHasTrait(m, '近威胁目标处理器') && wtypes.includes('Launcher')) {
    if (rawRange.some(r => r.type === 'Threat')) rawRange = rawRange.map(r => r.type === 'Threat' ? { ...r, val: Math.max(3, +r.val || 0) } : r);
    else rawRange.push({ type: 'Threat', val: 3 });
  }
  if (allowTraitBonus && mechHasTrait(m, '聚焦瞄准') && isRanged) {
    if (rawRange.some(r => r.type === 'Threat')) rawRange = rawRange.map(r => r.type === 'Threat' ? { ...r, val: Math.max(3, +r.val || 0) } : r);
    else rawRange.push({ type: 'Threat', val: 3 });
  }
  if (mod?.min_threat && allowTraitBonus) {
    if (rawRange.some(r => r.type === 'Threat')) rawRange = rawRange.map(r => r.type === 'Threat' ? { ...r, val: Math.max(mod.min_threat, +r.val || 0) } : r);
    else rawRange.push({ type: 'Threat', val: mod.min_threat });
  }
  const hasAcediaSlow = allowTraitBonus && mechHasTrait(m, '缓速瞄准') && ['Main', 'Heavy', 'Superheavy'].includes(w.mount) && isRanged;
  const rasputinSize = allowTraitBonus && mechHasTrait(m, '层叠外壳') ? (mechStats(p, m)?.size ?? FRAMES[m.frame]?.stats?.size ?? 0) : 0;
  const hasHoliday = allowTraitBonus && mechHasTrait(m, '神枪补偿器') && wtypes.includes('CQB');
  const range = rawRange.map(r => {
    let value = Number(r.val);
    if (!Number.isFinite(value) || !allowTraitBonus) return {...r};
    for (const b of buildBonuses(p, m).filter(b => b.id === 'range')) {
      if (w.no_core_bonus && b.coreBonus) continue;
      if (b.weapon_types?.length && !wtypes.some(t=>b.weapon_types.includes(t))) continue;
      if (b.weapon_sizes?.length && !b.weapon_sizes.includes(w.mount)) continue;
      if (b.range_types?.length && !b.range_types.includes(r.type)) continue;
      if (b.damage_types?.length && !(base.damage || []).some(d => b.damage_types.includes(d.type))) continue;
      value += Number(b.val) || 0;
    }
    value += (mod?.added_range || []).filter(b => b.type === r.type).reduce((n,b) => n + (+b.val || 0), 0);
    if (r.type === 'Range') {
      if (mod?.half_range) value = Math.ceil(value / 2);
      if (hasAcediaSlow) value += 3;
      if (rasputinSize > 0) value += rasputinSize;
      if (hasHoliday && value >= 1) {
        if (w.mount === 'Main') value += 2;
        else if (w.mount === 'Auxiliary') {
          const sibMain = holidaySiblingMainRange(p, m, ctx);
          if (sibMain > value) value = sibMain;
        }
      }
    }
    return {...r, val: value};
  });
  const tags = [...(base.tags || w.tags || [])];
  // stack_tags（扩展「超巨质量模块」）：同名数值标签相加，例如击退+1，而不是另列一个标签
  for (const t of mod?.added_tags || []) {
    const same = mod.stack_tags && tags.findIndex(x => x.id === t.id && Number.isFinite(+x.val));
    if (same >= 0 && same !== false) tags[same] = {...tags[same], val: +tags[same].val + (+t.val || 0)};
    else if (t.val == null && tags.some(x => x.id === t.id && x.val == null)) continue;
    else tags.push(t);
  }
  if (wtypes.includes('Melee') && w.mount === 'Auxiliary' && p.talents.t_hunter >= 2) {
    const t = tags.find(t => t.id === 'tg_thrown');
    if (t) tags[tags.indexOf(t)] = {...t, val: Math.max(5, +t.val || 0)};
    else tags.push({id:'tg_thrown',val:5});
  }
  if (allowTraitBonus && mechHasTrait(m, '制导刀刃') && wtypes.includes('Melee') && ['Main', 'Auxiliary'].includes(w.mount)) {
    if (!tags.some(t => t.id === 'tg_smart')) tags.push({ id: 'tg_smart' });
    if (tags.some(t => t.id === 'tg_thrown') && !tags.some(t => t.id === 'tg_seeking')) tags.push({ id: 'tg_seeking' });
  }
  if (allowTraitBonus && mechHasTrait(m, '一臂之距') && wtypes.includes('Melee')) {
    const thr = Number(range.find(r => r.type === 'Threat')?.val) || 1;
    const kbIdx = tags.findIndex(x => x.id === 'tg_knockback' && Number.isFinite(+x.val));
    if (kbIdx >= 0) tags[kbIdx] = { ...tags[kbIdx], val: +tags[kbIdx].val + thr };
    else tags.push({ id: 'tg_knockback', val: thr });
  }
  if (hasAcediaSlow && !tags.some(t => t.id === 'tg_ordnance')) tags.push({ id: 'tg_ordnance' });
  if (allowTraitBonus && mechHasTrait(m, '全封闭囊壳') && !tags.some(t => t.id === 'tg_smart')) tags.push({ id: 'tg_smart' });
  if (allowTraitBonus && mechHasTrait(m, '“军团”集群被甲') && isRanged && tags.some(t => t.id === 'tg_loading') && !tags.some(t => t.id === 'tg_smart')) tags.push({ id: 'tg_smart' });
  if (!isReserve && hasCB(p, 'cb_nww_broken_smartfire') && ctx?.mount && m.smartfireMount === ctx.mount.key && !w.no_core_bonus && !tags.some(t => t.id === 'tg_smart')) tags.push({ id: 'tg_smart' });
  if (allowTraitBonus && mechHasTrait(m, '火力倾泻') && w.mount !== 'Auxiliary') {
    const gritHalf = Math.ceil(LV(p.ll).grit / 2);
    if (gritHalf > 0) {
      const rIdx = tags.findIndex(x => x.id === 'tg_reliable' && Number.isFinite(+x.val));
      if (rIdx >= 0) tags[rIdx] = { ...tags[rIdx], val: +tags[rIdx].val + gritHalf };
      else tags.push({ id: 'tg_reliable', val: gritHalf });
    }
  }
  if (mod?.removed_tags?.length) {
    for (let i = tags.length - 1; i >= 0; i--) {
      if (mod.removed_tags.includes(tags[i].id)) tags.splice(i, 1);
    }
  }
  return {...base, range, tags: limitedTags(tags, p, m, w)};
}
function mk3DiffuserCone(w) {
  const ranges = [...(w.range || []), ...(w.profiles?.[0]?.range || [])];
  const line = ranges.find(r => r.type === 'Line');
  if (line) {
    const v = Number(line.val) || 0;
    return v <= 5 ? 3 : v <= 10 ? 5 : 7;
  }
  const rng = ranges.find(r => r.type === 'Range');
  if (rng) {
    const v = Number(rng.val) || 0;
    return v <= 10 ? 3 : v <= 20 ? 5 : 7;
  }
  return null;
}
function buildWeaponNote(p, m, entry) {
  const notes = [], w = entry.w;
  const mods = entry.mods || (entry.mod ? (entry.mod.parts || [entry.mod]) : []);
  if (w.selected_profile) notes.push('打印数据：' + w.selected_profile);
  if (w.fusilier) notes.push('枪决：类型改为步枪并获得杀绝');
  if (!w.no_bonus && !w.no_bonuses && mechHasTrait(m, '近威胁目标处理器') && (w.type === '???' || (w.types || [w.type]).includes('Launcher'))) notes.push('近威胁目标处理器：同时视为 CQB 武器（威胁3）');
  if (!w.no_bonus && !w.no_bonuses && mechHasTrait(m, '制导刀刃') && mechWeaponTypes(w, m).includes('Melee') && ['Main', 'Auxiliary'].includes(w.mount)) notes.push('制导刀刃：主/副近战武器获得智慧，投掷时额外获得导引');
  if (!w.no_bonus && !w.no_bonuses && mechHasTrait(m, '一臂之距') && mechWeaponTypes(w, m).includes('Melee')) notes.push('一臂之距：近战武器获得等同威胁值的击退');
  if (mods.some(md => md.id === 'bnm_carbine_conversion_kit')) notes.push('卡宾枪改装套件：同时视为 CQB 武器（威胁 3）');
  if (mods.some(md => md.id === 'bnm_mk3_beam_diffuser')) {
    const cone = mk3DiffuserCone(w);
    notes.push(`MK3 光束扩散器：范围模板转为锥形${cone ? ' ' + cone : ''}`);
  }
  if (entry.mount && ['Aux/Aux', 'Flex', 'Main/Aux'].includes(entry.mount.type) && w.id !== 'bnw_chain_blades') {
    const siblings = (m.loadout?.[entry.mount.key]?.slots || []).filter((_, idx) => idx !== entry.i);
    if (siblings.some(sl => sl?.w === 'bnw_chain_blades')) notes.push('同挂载点「链刃」：获得杀绝标签，触发杀绝时由链刃追加攻击');
  }
  const noAtkRoll = w.no_attack || w.id === 'mw_gravity_gun' || w.id === 'mw_autopod' || w.id === 'mw_autogun';
  if (hasCB(p, 'cb_auto_stabilizing_hardpoints') && m.stabilized === entry.mount.key && !w.no_core_bonus && !noAtkRoll) notes.push('+1准度');
  if (hasCB(p, 'cb_ic_truestrike_stabilizers') && m.truestrike === entry.mount.key && !w.no_core_bonus && !noAtkRoll) notes.push('真击稳定器：不受准度/难度影响');
  if (hasCB(p, 'cb_dr_drink_of_the_gods') && m.drinkMount === entry.mount.key && !w.no_core_bonus) notes.push(`诸神甘露：1/轮命中自由动作恢复 ${2 + LV(p.ll).grit} HP`);
  if (hasCB(p, 'cb_overpower_caliber') && m.overpower === `${entry.mount.key}|${entry.i}` && !w.no_core_bonus && !w.no_bonus_damage) notes.push('超功率口径：每轮一次，命中时+1d6额外伤害');
  const wtypes = mechWeaponTypes(w, m);
  const isRanged = wtypes.some(t => t && t !== 'Melee');
  if (!w.no_bonus && !w.no_bonuses && mechHasTrait(m, '“军团”集群被甲') && isRanged && [...(w.tags || []), ...(w.profiles || []).flatMap(pf => pf.tags || [])].some(t => t.id === 'tg_loading')) notes.push('“军团”集群被甲：装填远程武器同时视为带智慧标签的巢房武器');
  if (!w.no_bonus && !w.no_bonuses && mechHasTrait(m, '缓速瞄准') && ['Main', 'Heavy', 'Superheavy'].includes(w.mount) && isRanged) notes.push('缓速瞄准：主/重/超重远程武器获得重火器与 +3 射程');
  if (!w.no_bonus && !w.no_bonuses && mechHasTrait(m, '全封闭囊壳')) notes.push('全封闭囊壳：获得智慧标签');
  if (!w.no_bonus && !w.no_bonuses && mechHasTrait(m, '聚焦瞄准') && isRanged) notes.push('聚焦瞄准：远程武器获得威胁 3');
  if (!w.no_bonus && !w.no_bonuses && mechHasTrait(m, '层叠外壳')) {
    const curSize = mechStats(p, m)?.size ?? FRAMES[m.frame]?.stats?.size ?? 0;
    const hasRng = [...(w.range || []), ...(w.profiles || []).flatMap(pf => pf.range || [])].some(r => r.type === 'Range' && Number.isFinite(+r.val));
    if (curSize > 0 && hasRng) notes.push(`层叠外壳：射程 +${curSize}（当前大小）`);
  }
  if (!w.no_bonus && !w.no_bonuses && mechHasTrait(m, '神枪补偿器') && wtypes.includes('CQB')) {
    const baseRng = [...(w.range || []), ...(w.profiles || []).flatMap(pf => pf.range || [])].find(r => r.type === 'Range' && Number.isFinite(+r.val) && +r.val >= 1);
    if (baseRng) {
      if (w.mount === 'Main') notes.push('神枪补偿器：主 CQB 武器射程 +2');
      else if (w.mount === 'Auxiliary') {
        const sibMain = holidaySiblingMainRange(p, m, entry);
        if (sibMain > +baseRng.val) notes.push(`神枪补偿器：副 CQB 射程同步同挂载点主武器（射程 ${sibMain}）`);
      }
    }
  }
  const slotKey = entry.mount?.type === 'Integrated' ? `integrated|${w.id}` : `${entry.mount?.key}|${entry.i}`;
  if (hasCB(p, 'cb_ls_additional_device_rails') && m.extraModSlot === slotKey) notes.push('附加设备导轨：可额外安装一个武器改装（正常支付 SP）');
  if (hasCB(p, 'cb_ls_narrowband_targeting') && m.narrowband) {
    if (m.narrowband === slotKey) notes.push('窄带瞄准：1/回合命中时，同挂载点已就绪副武器立即自动命中同一目标');
    else if (entry.mount && w.mount === 'Auxiliary') {
      const [nbKey, nbIdx] = m.narrowband.split('|');
      if (nbKey === entry.mount.key && +nbIdx !== entry.i) notes.push('窄带瞄准：无法独立开火，随同挂载点指定武器命中自动齐射');
    }
  }
  if (entry.mount?.reserve) {
    notes.push('霎间军械库（备用挂载点）：不参与攻击与骨架特征交互，非系统创伤合法目标');
    if (mods.some(md => md.id === 'mm_sv_ripper_mod')) notes.push('撕裂者改装：失去穿甲（AP）且无法获得 AP；对拥有 ≥1 装甲的目标 +1d6 额外伤害');
    return notes.join('；');
  }
  if (entry.mount?.type === 'Main/Aux' && w.mount === 'Heavy' && mechHasTrait(m, '舞池溅血')) notes.push('舞池溅血：主/副挂载点装备重型武器（额外 +1 SP）');
  if (mods.some(md => md.id === 'mm_sv_ripper_mod')) notes.push('撕裂者改装：失去穿甲（AP）且无法获得 AP；对拥有 ≥1 装甲的目标 +1d6 额外伤害');
  if (hasCB(p, 'cb_nww_broken_smartfire') && m.smartfireMount === entry.mount?.key && !w.no_core_bonus) notes.push('残损智火瞄准套件：获得智慧标签（每回合开始自选：仅攻击回避/电子防御、改为近战/远程，或恢复常规）');
  if (!w.no_bonus && !w.no_bonuses && mechHasTrait(m, '火力倾泻') && w.mount !== 'Auxiliary') {
    const gh = Math.ceil(LV(p.ll).grit / 2);
    if (gh > 0) notes.push(`火力倾泻：非副武器可靠值 +${gh}（½ 毅力）`);
  }
  if (!w.no_bonus && !w.no_bonuses && mechHasTrait(m, '高阶瞄准演算')) {
    const allT = [...(w.tags || []), ...(w.profiles || []).flatMap(pf => pf.tags || []), ...mods.flatMap(md => md.added_tags || [])];
    if (allT.some(t => t.id === 'tg_smart') || (hasCB(p, 'cb_nww_broken_smartfire') && m.smartfireMount === entry.mount?.key)) {
      notes.push('高阶瞄准演算：智慧武器攻击掷骰 18+ 即视为会心一击');
    }
  }
  if (!w.no_bonus && !w.no_bonuses && mechHasTrait(m, '啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊啊') && isRanged && !noAtkRoll) notes.push('远程攻击 +2 难度');
  if (m.frame === 'mf_deaths_head' && isRanged && !noAtkRoll) notes.push('远程攻击掷骰+1');
  if (w.id.startsWith('mw_prototype_') && w.talent_rank >= 2 && m.prototypeOptics === 'yes') notes.push('+1准度（调整光学）');
  if (w.id.startsWith('mw_prototype_') && w.talent_rank >= 2 && m.prototypeReactor === 'yes') notes.push(w.type === 'Melee' ? '移除反应炉屏蔽（+2热度改爆发1）' : '移除反应炉屏蔽（+2热度改锥3/线5/溅1）');
  return notes.join('；');
}
function creationChecks(p) {
  const out = [];
  if (p.ll === 0 && (p.triggers.length !== 4 || p.triggers.some(t => t.val !== 2))) out.push(['err','LL0 必须选择四个不同的 +2 触发']);
  if (p.triggers.length < 4) out.push(['err','驾驶员至少保留四个触发']);
  if (p.triggers.some(t => ![2,4,6].includes(t.val))) out.push(['err','触发单项只能为 +2、+4 或 +6']);
  if (Object.values(p.hase).some(v => !Number.isInteger(v) || v < 0 || v > 6)) out.push(['err','机甲技能单项必须为 0–6 的整数']);
  if (p.ll === 0 && (Object.keys(p.talents).length !== 3 || Object.values(p.talents).some(v => v !== 1))) out.push(['err','LL0 必须选择三个不同的一级天赋']);
  if (new Set(p.coreBonuses).size !== p.coreBonuses.length) out.push(['err','核心奖励不能重复选择']);
  const gear = [[p.gear.armor, 'Armor'], ...p.gear.weapons.map(id => [id,'Weapon']), ...p.gear.items.map(id => [id,'Gear'])];
  if (gear.some(([id,type]) => id && GEAR[id]?.type !== type)) out.push(['err','驾驶员装备放入了错误的栏位']);
  const armorObj = GEAR[p.gear.armor];
  const carriedSub = [...p.gear.weapons, ...p.gear.items].filter(Boolean).map(id => GEAR[id]).filter(Boolean);
  if (armorObj?.madrigal_suit && carriedSub.some(g => !g.madrigal_sub)) out.push(['err', '驾驶员装备：穿戴「“牧歌”登舰外甲」时，只能携带名称含“牧歌”的驾驶员武器与装备']);
  if (!armorObj?.madrigal_suit && carriedSub.some(g => g.madrigal_sub)) out.push(['err', '驾驶员装备：“牧歌”系列驾驶员武器与装备只能在穿戴「“牧歌”登舰外甲」时装备']);
  const equippedPilotWeapons = p.gear.weapons.filter(Boolean).map(id => GEAR[id]).filter(Boolean);
  if (equippedPilotWeapons.some(g => g.exclusive_pilot_weapon) && equippedPilotWeapons.length > 1) out.push(['err', '驾驶员装备：携带「反器材招牌武器」时无法携带任何其他驾驶员武器']);
  return out;
}
function loadoutChecks(p, m) {
  const out = [], prefix = `机甲「${m.name}」：`, mounts = mountsOf(p,m), links = linkedMounts(p,m);
  const error = text => out.push(['err',prefix + text]);
  if(m.frame==='mf_ext_kanggeduo'&&!inheritedTrait(m)) out.push(['warn',prefix+'康格多尚未选择原始机甲的遗产特征']);
  const occupiedLinks = new Set();
  for (const mt of mounts) {
    const st = m.loadout[mt.key] || {slots:[],link:''};
    const first = WEAPONS[st.slots[0]?.w];
    if (st.link) {
      if (first?.mount !== 'Superheavy' || !['Heavy', 'Superheavy'].includes(mt.type) || links.get(st.link) !== mt.key || occupiedLinks.has(st.link)) error('超重型武器的额外挂载点无效或被重复占用');
      occupiedLinks.add(st.link);
    }
    if (links.has(mt.key) && st.slots.some(s => s.w || s.mod)) error('超重型武器占用的挂载点必须清空');
    if (mechHasTrait(m, '模块化武装')) {
      const modCountOnMount = st.slots.reduce((n, sl) => n + (sl?.mod ? 1 : 0) + (sl?.mod2 ? 1 : 0), 0);
      if (modCountOnMount > 1) error(`挂载点 ${mt.key}：骨架特征「模块化武装」规定每个挂载点最多只能装配一个模块`);
    }
    for (const [i,sl] of st.slots.entries()) {
      if (!sl.w) continue;
      const w = WEAPONS[sl.w], cw = w && configuredWeapon(w, m, sl);
      if (!w || !slotAccepts(mt,i,st.slots,m).includes(w.mount)) error(`挂载点 ${mt.key} 的武器尺寸或槽位组合不合法`);
      if (w && !itemAvailable(p,w)) error(`${plain('item',w)} 未解锁或属于内建装备`);
      if (cw && mechHasTrait(m, '无机械手') && mechWeaponTypes(cw, m).includes('Melee')) error(`${plain('item', w)} 为近战武器，骨架特征「无机械手」禁止挂载近战武器`);
      if (sl.mod && (!MODS[sl.mod] || !cw || !canModify(cw,MODS[sl.mod],mt,m))) error('武器模块不适用于该武器或内建挂载点');
      const maxMods = typeof slotMaxMods === 'function' ? slotMaxMods(p, m, cw || w, mt, i) : (w?.max_mods === 2 ? 2 : 1);
      if(sl.mod2 && (maxMods < 2 || !MODS[sl.mod2] || !cw || !canModify(cw,MODS[sl.mod2],mt,m))) error('第二模组仅可安装到支持双模组的武器（或附加设备导轨指定武器），且必须符合模组限制');
      if(sl.mod && sl.mod===sl.mod2) error('同一把武器不能重复安装同一模组');
    }
  }
  for (const [key,st] of Object.entries(m.loadout)) if (!mounts.some(mt=>mt.key===key) && st.slots?.some(s=>s.w)) error(`挂载点 ${key} 已不存在，请移除残留装备或重新选择骨架`);
  const f = FRAMES[m.frame];
  const intMt = { type: 'Integrated', key: 'integrated', noMods: true };
  if (f && m.integratedMods && typeof m.integratedMods === 'object') {
    const moddableInts = integratedOf(f, p, m).filter(w => w.mount && w.allow_mods);
    for (const [wid, raw] of Object.entries(m.integratedMods)) {
      const sl = typeof raw === 'string' ? { mod: raw, mod2: '' } : (raw || {});
      if (!sl.mod && !sl.mod2) continue;
      const w = moddableInts.find(x => x.id === wid);
      if (!w) { error('当前骨架不存在对应可改装内建武器，请清除残留改装'); continue; }
      if (sl.mod && (!MODS[sl.mod] || !canModify(w, MODS[sl.mod], intMt, m))) error(`内建武器「${plain('item', w)}」的武器模块不适用`);
      const maxMods = typeof slotMaxMods === 'function' ? slotMaxMods(p, m, w, intMt, 0) : 1;
      if (sl.mod2 && (maxMods < 2 || !MODS[sl.mod2] || !canModify(w, MODS[sl.mod2], intMt, m))) error(`内建武器「${plain('item', w)}」的第二模组需要附加设备导轨且符合模组限制`);
      if (sl.mod && sl.mod === sl.mod2) error(`内建武器「${plain('item', w)}」不能重复安装同一模组`);
    }
  }
  const eq = equippedWeapons(p,m);
  const intMods = typeof integratedWeaponMods === 'function' ? integratedWeaponMods(p, m) : [];
  const all = [...eq.map(e=>e.w),...eq.flatMap(e=>e.mods || (e.mod?[e.mod]:[])),...intMods,...m.systems.map(id=>SYSTEMS[id]).filter(Boolean)];
  const aiInfo = mechAiSummary(p, m);
  if (mechHasTrait(m, '模拟核心') && aiInfo.nonCoreAi > 0) error('骨架特征「模拟核心」禁止挂载带有 AI 标签的系统');
  else if (aiInfo.noOtherAi && aiInfo.nonCoreAi > 0) error('因布托内建「沙卡级 NHP」，无法再安装其他 AI 系统');
  else if (aiInfo.used > aiInfo.cap) error(`AI 数量超限（${aiInfo.used}/${aiInfo.cap}，含武器模块）`);
  const exo = mechExoticSummary(p, m);
  if (exo.used > exo.cap) error(`异域装备数量超限（${exo.used}/${exo.cap}：${exo.entries.map(x => x.name).join('、')}）`);
  const stNow = mechStats(p, m);
  for (const id of m.systems) {
    const s = SYSTEMS[id];
    if (s && !itemAvailable(p, s)) error(`${plain('item', s)} 未解锁或已由天赋内建提供`);
    if (s?.min_size && stNow && stNow.size < s.min_size) error(`${plain('item', s)} 仅可安装于大小 ${s.min_size === 0.5 ? '½' : s.min_size} 或更大的机甲（当前大小 ${stNow.size === 0.5 ? '½' : stNow.size}）`);
    if (s && mechHasTrait(m, '分布式电网')) {
      const hpDisc = (mechHasTrait(m, '内置挂点') && m.wfzHardpointSys === s.id && systemCategories(s).some(c => c === 'Grenade' || c === 'Mine')) ? 1 : 0;
      if ((s.sp || 0) - hpDisc > 2) error(`骨架特征「分布式电网」禁止挂载消耗超过 2 SP 的系统：${plain('item', s)}（${s.sp} SP）`);
    }
  }
  const families = all.filter(x=>x.talent_item).map(x=>x.talent_id);
  if (new Set(families).size < families.length) error('同一天赋提供的装备不能重复安装或同时安装多个等级');
  if (hasCB(p,'cb_ode_blinkspace_arsenal')) {
    const heavyIds = eq.filter(e => e.w.mount === 'Heavy').map(e => e.w.id);
    if (new Set(heavyIds).size < heavyIds.length) error('霎间军械库：不可在机甲上（含备用挂载点）挂载重复的重型武器');
  }
  if (mechHasTrait(m, '再生能量循环')) {
    const alloc = stetindSpAlloc(m);
    const spareSp = Math.max(0, stNow.sp - stNow.spUsed);
    if (alloc.total > spareSp) error(`骨架特征「再生能量循环」：分配的未用 SP（${alloc.total}）超过当前剩余 SP（${spareSp}）`);
  }
  if (hasCB(p,'cb_auto_stabilizing_hardpoints') && !mounts.some(mt=>mt.key===m.stabilized && !mt.reserve && !links.has(mt.key) && !(m.systems.includes('ms_pl_tactical_belt') && m.beltMount===mt.key) && mt.type!=='Integrated')) error('请为自稳定承力点选择一个可用的普通挂载点');
  if (hasCB(p,'cb_ic_truestrike_stabilizers') && !mounts.some(mt=>mt.key===m.truestrike && !mt.reserve && !links.has(mt.key) && !(m.systems.includes('ms_pl_tactical_belt') && m.beltMount===mt.key) && mt.type!=='Integrated')) error('请为真击稳定器选择一个可用的普通挂载点');
  if (hasCB(p,'cb_dr_drink_of_the_gods') && !mounts.some(mt=>mt.key===m.drinkMount && !mt.reserve && !links.has(mt.key) && !(m.systems.includes('ms_pl_tactical_belt') && m.beltMount===mt.key) && mt.type!=='Integrated')) error('请为诸神甘露选择一个可用的普通挂载点');
  if (hasCB(p,'cb_nww_broken_smartfire') && !mounts.some(mt=>mt.key===m.smartfireMount && !mt.reserve && !links.has(mt.key) && !(m.systems.includes('ms_pl_tactical_belt') && m.beltMount===mt.key) && mt.type!=='Integrated')) error('请为残损智火瞄准套件选择一个可用的普通挂载点');
  if (hasCB(p,'cb_ic_adaptive_solutions') && !['hull','agi','sys','eng'].includes(m.adaptiveHase)) error('请为自适应方案指定一项机甲技能（HASE）');
  if (hasCB(p,'cb_mount_retrofitting') && !mounts.some(mt=>mt.retro)) error('请指定挂载点改装的目标');
  if (hasCB(p,'cb_kkca_signature_move') && !(m.systems.includes(m.signature) && SYSTEMS[m.signature])) error('请为招牌动作指定一个已安装的系统');
  if (hasCB(p,'cb_overpower_caliber') && !eq.some(e=>`${e.mount.key}|${e.i}`===m.overpower && e.mount.type!=='Integrated' && !e.mount.reserve && !e.w.no_core_bonus && !e.w.no_bonus_damage)) error('请为超功率口径指定一件可用武器');
  if (hasCB(p,'cb_ls_additional_device_rails')) {
    const validExtra = eq.some(e => `${e.mount.key}|${e.i}` === m.extraModSlot && !e.mount.noMods && !e.w.no_mods)
      || (f && integratedOf(f, p, m).some(w => w.mount && w.allow_mods && `integrated|${w.id}` === m.extraModSlot));
    if (!validExtra) error('请为附加设备导轨指定一件可改装的武器');
  }
  if (hasCB(p,'cb_ls_narrowband_targeting') && !eq.some(e => `${e.mount.key}|${e.i}` === m.narrowband && !e.mount.reserve)) error('请为窄带瞄准指定一件已装备的常规武器');
  if (p.talents.t_engineer >= 2) {
    const count = [m.prototypeOptics,m.prototypeSmart,m.prototypeReactor].filter(x=>x==='yes').length;
    if (count !== 2) error('工程师原型武器须选择两项调整');
  }
  out.push(...professionalLoadoutChecks(p,m));
  return out;
}
function migratePilot(p, warn = []) {
  for (const m of p.mechs) {
    // Old exports identified Overpower by equipment ID, which is ambiguous for duplicates.
    if (WEAPONS[m.overpower]) {
      const matches = Object.entries(m.loadout).flatMap(([key,st]) => st.slots.map((s,i)=>s.w===m.overpower ? `${key}|${i}` : '').filter(Boolean));
      m.overpower = matches.length === 1 ? matches[0] : '';
      if (matches.length > 1) warn.push('超功率口径原来指向多个同名武器，请重新指定其中一件。');
    }
    for (const st of Object.values(m.loadout)) for (let i=0;i<st.slots.length;i++) {
      const sl = st.slots[i];
      if (!sl) continue;
      const w = WEAPONS[sl.w];
      if (w?.talent_item && talentEquipment(p,'integrated').some(x=>x.talent_id===w.talent_id)) {
        st.slots[i]={w:'',mod:''};
        warn.push(`${plain('item',w)} 已改为天赋武器一体化，不再占用普通挂载点。`);
        continue;
      }
      for (const mk of ['mod', 'mod2']) {
        const md = MODS[sl[mk]];
        if (md?.talent_item) {
          const next = talentEquipment(p,'special_equipment').find(x=>x.talent_id===md.talent_id);
          if (next) sl[mk] = next.id;
        }
      }
    }
    m.systems = m.systems.filter(id => !talentEquipment(p,'integrated').some(x=>x.talent_id && x.talent_id===SYSTEMS[id]?.talent_id));
    m.systems = m.systems.map(id => {
      const s=SYSTEMS[id];
      return s?.talent_item ? (talentEquipment(p,'special_equipment').find(x=>x.talent_id===s.talent_id)?.id || id) : id;
    });
  }
}
function prototypeEditor(p,m) {
  if (!p.talents.t_engineer) return '';
  const select = (key, options, current) => `<select data-k="mech.${key}">${options.map(([id,label])=>opt(id,label,id===current)).join('')}</select>`;
  const choices = [['Melee','近战'],['CQB','CQB'],['Rifle','步枪'],['Cannon','大炮'],['Launcher','发射器'],['Nexus','巢房']];
  return `<div class="blk"><b>原型武器配置（全面维修时选择）</b><div class="row">${select('prototypeType',choices,m.prototypeType || 'Rifle')}${select('prototypeDamage',[['Kinetic','动能'],['Explosive','爆炸'],['Energy','能量']],m.prototypeDamage || 'Kinetic')}</div>${p.talents.t_engineer>=2 ? ['Optics','Smart','Reactor'].map((k,i)=>`<label>${['调整光学（+1准度）','调整电脑（智慧）','移除反应炉屏蔽（可选范围攻击，承受2热度）'][i]} ${select('prototype'+k,[['no','未选'],['yes','选择']],m['prototype'+k] || 'no')}</label>`).join('<br>') : ''}</div>`;
}
const SYSTEM_SUBMODE_TYPES = [
  ['Grenade', /(?:[（(]|<span class="muted">|<div class="wstat">|<i>)\s*(?:<(?:b|i)>)*\s*(?:榴弹|手榴弹|手雷)\s*(?:<\/(?:b|i)>)*\s*[，,）)<]/],
  ['Mine', /(?:[（(]|<span class="muted">|<div class="wstat">|<i>)\s*(?:<(?:b|i)>)*\s*地雷\s*(?:<\/(?:b|i)>)*\s*[，,）)<]/],
  ['Deployable', /(?:[（(]|<span class="muted">|<div class="wstat">|<i>)\s*(?:<(?:b|i)>)*\s*可展开(?:物)?\s*(?:<\/(?:b|i)>)*\s*[，,）)<]/],
];
function systemCategories(it) {
  if (!it) return [];
  if (MODS[it.id]) return ['Mod'];
  const types = new Set(), mapping = { tg_ai: 'AI', tg_drone: 'Drone', tg_shield: 'Shield', tg_deployable: 'Deployable', tg_mine: 'Mine', tg_grenade: 'Grenade' };
  for (const tag of [...(it.tags || []), ...systemTags(it)]) if (mapping[tag.id]) types.add(mapping[tag.id]);
  if (['AI', 'Drone', 'Shield', 'Deployable', 'Mine', 'Grenade'].includes(it.type)) types.add(it.type);
  for (const dep of asList(it.deployables)) {
    if (['AI', 'Drone', 'Shield', 'Deployable', 'Mine', 'Grenade'].includes(dep.type)) types.add(dep.type);
    for (const tag of (dep.tags || [])) if (mapping[tag.id]) types.add(mapping[tag.id]);
  }
  const text = [it.effect || '', ...asList(it.actions).map(a => `${a.name || ''} ${a.detail || ''}`), ...asList(it.deployables).map(d => `${d.name || ''} ${d.detail || ''}`)].join('\n');
  for (const [kind, re] of SYSTEM_SUBMODE_TYPES) if (re.test(text)) types.add(kind);
  return [...types];
}
