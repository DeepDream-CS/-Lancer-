// Read-only equipment catalogue. Filters never alter the current loadout.
const systemLibraryDefaults=()=>({q:'',kind:'',type:'',src:'',book:'',tier:'',activation:'',sp:'',modType:'',modSize:'',sort:'',tags:[],excl:[],avail:false});
const systemLibraryState=systemLibraryDefaults();
const SYSTEM_LIBRARY_TYPES={AI:'AI / NHP',Tech:'科技',Drone:'无人机',Shield:'盾牌',Deployable:'可展开物',Mine:'地雷',Grenade:'榴弹',Flight:'飞行',Mod:'武器改装',Other:'其他系统'};
const SYSTEM_TAG_CHIPS=[
 {key:'tg_ai',label:'AI / NHP'},
 {key:'tg_limited',label:'受限'},
 {key:'tg_shield',label:'盾牌'},
 {key:'tg_overshield',label:'护盾'},
 {key:'tg_heat_self',label:'自热'},
 {key:'tg_drone',label:'无人机'},
 {key:'tg_deployable',label:'可展开'},
 {key:'tg_grenade',label:'榴弹'},
 {key:'tg_mine',label:'地雷'},
 {key:'tg_invade',label:'入侵'},
 {key:'tg_protocol',label:'协定'},
 {key:'tg_reaction',label:'反应'},
 {key:'tg_unique',label:'独特'},
 {key:'tg_ode_rhythm',label:'节拍'},
 {key:'tg_danger_zone',label:'超温危域'},
 {key:'tg_indestructible',label:'不可摧毁'},
];
const SYSTEM_EXCL_CHIPS=[
 {key:'tg_limited',label:'非受限',title:'排除带「受限」次数限制的装备'},
 {key:'tg_heat_self',label:'非自热',title:'排除带「自身热度」标签的装备'},
 {key:'tg_unique',label:'非独特',title:'排除「独特」装备（可重复安装）'},
];
const SYSTEM_SORT_OPTS=[
 ['','默认（按来源）'],
 ['sp_asc','SP 低→高'],
 ['sp_desc','SP 高→低'],
 ['ll_asc','牌照等级 低→高'],
 ['name','名称 A→Z'],
];
function systemLibraryItems(){return [...D.systems,...D.mods];}
function systemLibraryOrigin(it){
 if(it.professional_license){const lic=(D.professional_licenses||[]).find(x=>x.id===it.professional_license);return {key:it.source,text:`${makerName(it.source)} · ${lic?.name||it.license}（专业牌照）`};}
 return weaponOrigin(it);
}
function systemLibraryAvailable(it,p){
 if(it.frame_only)return !!FRAMES[it.frame_only]&&frameAvailable(p,FRAMES[it.frame_only]);
 if(it.talent_item)return [...talentEquipment(p,'integrated'),...talentEquipment(p,'special_equipment')].some(x=>x.id===it.id);
 if(it.source)return itemAvailable(p,it);
 return D.frames.some(f=>frameAvailable(p,f)&&[...(f.core_system?.integrated||[]),...f.traits.flatMap(t=>t.integrated||[])].includes(it.id))
  || D.core_bonuses.some(cb=>hasCB(p,cb.id)&&(cb.integrated||[]).includes(it.id));
}
function systemLibraryTypes(it){
 const types=new Set(systemCategories(it));
 if(!MODS[it.id]){
  if(it.type==='Tech')types.add('Tech');
  if(it.type==='Flight System')types.add('Flight');
 }
 return types.size?[...types]:['Other'];
}
function systemLibraryActivations(it){
 const out=new Set(),mapping={tg_quick_action:'Quick',tg_full_action:'Full',tg_protocol:'Protocol',tg_reaction:'Reaction',tg_free_action:'Free',tg_quick_tech:'Quick Tech',tg_full_tech:'Full Tech',tg_invade:'Invade'};
 for(const tag of systemTags(it))if(mapping[tag.id])out.add(mapping[tag.id]);
 if(systemCategories(it).some(t=>t==='Grenade'||t==='Mine'))out.add('Quick');
 function collect(o){for(const k of ['actions','active_actions','passive_actions'])for(const a of asList(o[k])){const act=a.name==='钩索摆荡'&&a.activation==='None'?'Free':a.activation;if(act&&act!=='None')out.add(act);}for(const k of ['deployables','active_deployables'])for(const d of asList(o[k])){if(d.activation&&d.activation!=='None')out.add(d.activation);collect(d);}}
 collect(it);if(it.activation&&it.activation!=='None')out.add(it.activation);
 return out.size?[...out]:['Passive'];
}
function modSupportsWeaponType(md,type){
 if(!md||!MODS[md.id])return false;
 if(md.allowed_types?.length&&!md.allowed_types.includes(type))return false;
 if(md.restricted_types?.length&&md.restricted_types.includes(type))return false;
 return true;
}
function modSupportsWeaponSize(md,size){
 if(!md||!MODS[md.id])return false;
 if(md.allowed_sizes?.length&&!md.allowed_sizes.includes(size))return false;
 if(md.restricted_sizes?.length&&md.restricted_sizes.includes(size))return false;
 return true;
}
function systemItemTagIds(it){
 const out=new Set();
 for(const t of systemTags(it))if(t?.id)out.add(t.id);
 for(const d of asList(it.deployables))for(const t of (d.tags||[]))if(t?.id)out.add(t.id);
 return out;
}
function systemMatchesExtraFilters(it,s){
 if(s.book&&typeof itemBookId==='function'&&itemBookId(it)!==s.book)return false;
 if(s.tier&&typeof itemLicenseTier==='function'&&itemLicenseTier(it)!==s.tier)return false;
 if(s.modType&&!modSupportsWeaponType(it,s.modType))return false;
 if(s.modSize&&!modSupportsWeaponSize(it,s.modSize))return false;
 if((s.tags&&s.tags.length)||(s.excl&&s.excl.length)){
  const tids=systemItemTagIds(it);
  for(const t of s.tags||[])if(!tids.has(t))return false;
  for(const ex of s.excl||[])if(tids.has(ex))return false;
 }
 return true;
}
function sortSystemsList(list,sortKey,fallbackCmp){
 if(!sortKey)return list.sort(fallbackCmp);
 return list.sort((a,b)=>{
  if(sortKey==='sp_asc')return (a.sp||0)-(b.sp||0)||fallbackCmp(a,b);
  if(sortKey==='sp_desc')return (b.sp||0)-(a.sp||0)||fallbackCmp(a,b);
  if(sortKey==='ll_asc')return (a.license_level||0)-(b.license_level||0)||fallbackCmp(a,b);
  if(sortKey==='name')return plain('item',a).localeCompare(plain('item',b),'zh');
  return fallbackCmp(a,b);
 });
}
function systemLibraryEffect(it){const r=modRestrictionsText(it);return (r?`<p class="muted">${esc(r)}</p>`:'')+(it.effect?`<p>${it.effect}</p>`:'')+actsHtml(it)+equipmentLoreHtml(it)||'<span class="muted">—</span>';}
function systemLibraryMatches(it,p){
 const s=systemLibraryState,o=systemLibraryOrigin(it),mod=!!MODS[it.id];
 if(s.kind&&(s.kind==='mods')!==mod)return false;
 if(s.type&&!systemLibraryTypes(it).includes(s.type))return false;
 if(s.src==='core'?it.ext:s.src==='ext'?!it.ext:s.src&&o.key!==s.src)return false;
 if(s.activation&&!systemLibraryActivations(it).includes(s.activation))return false;
 if(s.sp!==''&&(s.sp==='4+'?(it.sp||0)<4:(it.sp||0)!==Number(s.sp)))return false;
 if(!systemMatchesExtraFilters(it,s))return false;
 if(s.avail&&!systemLibraryAvailable(it,p))return false;
 const q=s.q.trim().toLocaleLowerCase();
 if(!q)return true;
 const bkLabel=typeof itemBookLabel==='function'&&typeof itemBookId==='function'?itemBookLabel(itemBookId(it)):'';
 const hay=`${plain('item',it)} ${it.name} ${o.text} ${it.license||''} ${it.pack||''} ${bkLabel} ${systemLibraryTypes(it).map(t=>SYSTEM_LIBRARY_TYPES[t]).join(' ')} ${systemLibraryActivations(it).map(a=>ACT[a]||a).join(' ')} ${tagsPlain(systemTags(it))} ${stripHtml(systemLibraryEffect(it))}`.toLocaleLowerCase();
 return q.split(/\s+/).every(w=>hay.includes(w));
}
function renderSystemLibrary(){
 const box=document.getElementById('systemLibrary');if(!box?.querySelector)return;
 const p=P(),s=systemLibraryState,items=systemLibraryItems();
 const select=(key,label,options)=>`<label class="filter-field"><span>${label}</span><select data-sl="${key}">${options.map(([v,t])=>`<option value="${esc(v)}" ${s[key]===v?'selected':''}>${esc(t)}</option>`).join('')}</select></label>`;
 const showModCompat=s.kind==='mods'||s.type==='Mod'||!!s.modType||!!s.modSize;
 const modCompatHtml=showModCompat
  ? `<div class="sl-mod-compat"><span class="mf-label">改装适用条件</span>${select('modType','适用武器类型',[['','全部武器类型'],['Melee','近战'],['CQB','CQB'],['Rifle','步枪'],['Launcher','发射器'],['Cannon','大炮'],['Nexus','巢房']])}${select('modSize','适用武器尺寸',[['','全部武器尺寸'],['Auxiliary','副武器'],['Main','主武器'],['Heavy','重型'],['Superheavy','超重型']])}</div>`
  : '';
 box.querySelector('.sl-filters').innerHTML=
  select('kind','装备类别',[['','全部装备'],['systems','系统'],['mods','武器改装']])+
  select('type','类型',[['','全部类型'],...Object.entries(SYSTEM_LIBRARY_TYPES)])+
  select('activation','动作',[['','全部动作'],...['Quick','Full','Protocol','Reaction','Free','Quick Tech','Full Tech','Invade'].map(a=>[a,ACT[a]]),['Passive','被动／未标明动作']])+
  select('sp','基础 SP',[['','全部 SP'],...['0','1','2','3'].map(n=>[n,n+' SP']),['4+','4 SP及以上']])+
  select('src','来源',[['','全部来源'],...MAKERS.map(m=>[m,makerName(m)]),['talent','天赋'],['integrated','骨架内建'],['core','核心规则书'],['ext','扩展']])+
  (typeof itemBookSelectOptions==='function'?`<label class="filter-field"><span>规则书</span><select data-sl="book">${itemBookSelectOptions(items,s.book)}</select></label>`:'')+
  (typeof ITEM_TIER_OPTS!=='undefined'?select('tier','牌照等级',ITEM_TIER_OPTS):'')+
  select('sort','排序',SYSTEM_SORT_OPTS)+
  `<label class="chk"><input type="checkbox" data-sl="avail" ${s.avail?'checked':''}>只看当前角色可用</label>`+
  modCompatHtml+
  (typeof tagChipBarHtml==='function'?`<div class="wt-tag-host">${tagChipBarHtml('系统标签',SYSTEM_TAG_CHIPS,SYSTEM_EXCL_CHIPS,s.tags,s.excl,'data-sl-act','is-sl')}</div>`:'');
 const defaultCmp=(a,b)=>systemLibraryOrigin(a).text.localeCompare(systemLibraryOrigin(b).text,'zh')||(a.license_level||0)-(b.license_level||0)||plain('item',a).localeCompare(plain('item',b),'zh');
 const rows=sortSystemsList(items.filter(it=>systemLibraryMatches(it,p)),s.sort,defaultCmp);
 box.querySelector('.sl-count').textContent=`${rows.length} / ${items.length} 项装备（系统 ${D.systems.length}、改装 ${D.mods.length}）`;
 box.querySelector('.sl-body').innerHTML=rows.length?rows.map(it=>`<tr class="${systemLibraryAvailable(it,p)?'':'locked'}"><td class="wt-name"><b>${esc(plain('item',it))}</b>${extBadge(it)}${it.name!==plain('item',it)?`<small>${esc(it.name)}</small>`:''}</td><td>${esc(systemLibraryOrigin(it).text)}</td><td>${esc(systemLibraryTypes(it).map(t=>SYSTEM_LIBRARY_TYPES[t]).join('、'))}</td><td>${it.sp||0}</td><td>${esc(tagsPlain(systemTags(it)))||'—'}</td><td class="wt-effect">${systemLibraryEffect(it)}</td></tr>`).join(''):'<tr><td colspan="6" class="empty-state">没有符合条件的系统或改装。可减少标签或筛选条件，或点击重置。</td></tr>';
 highlightTerms(box.querySelector('.sl-body'));
}
function openSystemLibrary(){const box=document.getElementById('systemLibrary');if(!box)return;closeWeaponTable();box.hidden=false;renderSystemLibrary();box.querySelector('[data-sl="q"]').focus();}
function closeSystemLibrary(){const box=document.getElementById('systemLibrary');if(box)box.hidden=true;document.querySelector('[data-ui="openSystemLibrary"]')?.focus();}
document.addEventListener('input',e=>{if(e.target.dataset?.sl==='q'){systemLibraryState.q=e.target.value;renderSystemLibrary();}});
document.addEventListener('change',e=>{
 const k=e.target.dataset?.sl;
 if(k&&k!=='q'&&Object.hasOwn(systemLibraryState,k)){
  systemLibraryState[k]=e.target.type==='checkbox'?e.target.checked:e.target.value;
  if(k==='kind'&&systemLibraryState.kind==='systems'){systemLibraryState.modType='';systemLibraryState.modSize='';}
  renderSystemLibrary();
 }
});
document.addEventListener('click',e=>{
 if(e.target.closest?.('[data-ui="openSystemLibrary"]'))openSystemLibrary();
 if(e.target.closest?.('[data-ui="closeSystemLibrary"]'))closeSystemLibrary();
 if(e.target.closest?.('[data-ui="resetSystemLibrary"]')){Object.assign(systemLibraryState,systemLibraryDefaults());document.querySelector('[data-sl="q"]').value='';renderSystemLibrary();return;}
 const slAct=e.target.closest?.('[data-sl-act]');
 if(slAct){
  const act=slAct.dataset.slAct,val=slAct.dataset.val;
  if(act==='tagToggle'&&val)systemLibraryState.tags=systemLibraryState.tags.includes(val)?systemLibraryState.tags.filter(x=>x!==val):[...systemLibraryState.tags,val];
  if(act==='exclToggle'&&val)systemLibraryState.excl=systemLibraryState.excl.includes(val)?systemLibraryState.excl.filter(x=>x!==val):[...systemLibraryState.excl,val];
  if(act==='tagClear'){systemLibraryState.tags=[];systemLibraryState.excl=[];}
  renderSystemLibrary();
 }
});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!document.getElementById('systemLibrary')?.hidden)closeSystemLibrary();});
