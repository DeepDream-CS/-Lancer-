(() => {
 const D=window.LANCER_NPCS;if(!D)return;
 const C=window.LANCER_NPC_CLASSES;
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 const plain=s=>String(s??'').replace(/<br\s*\/?\s*>/gi,'\n').replace(/<\/?(?:b|strong|i|em|u|s|p|ul|ol|li|sup|sub)\s*>/gi,'').trim();
 const TYPE_ZH={Weapon:'武器',System:'系统',Trait:'特征',Reaction:'反应',Tech:'科技'};
 const DMG_ZH={Kinetic:'动能',Energy:'能量',Explosive:'爆炸',Burn:'燃烧',Heat:'热度',Variable:'可变'};
 const RANGE_ZH={Range:'射程',Threat:'威胁',Thrown:'投掷',Line:'线形',Cone:'锥形',Blast:'溅射',Burst:'爆发'};
 const STAT_ROWS=[
  ['机体','hull'],['敏捷','agi'],['系统','sys'],['工程','eng'],
  ['HP','hp'],['装甲','armor'],['回避','evasion'],['电子防御','edef'],
  ['速度','speed'],['大小','size'],['热度上限','heatcap'],['豁免目标','save'],
  ['感应','sensor'],['结构','structure'],['压力','stress'],['每轮回合','activations'],
 ];
 const tagLabel=t=>{
  const defs=(window.LANCER_DATA&&window.LANCER_DATA.tags)||[];
  const def=defs.find(x=>x.id===t.id);
  const val=Array.isArray(t.val)?t.val.join('/'):t.val;
  const nm=def?def.name:t.id;
  return nm.includes('{VAL}')?nm.replace('{VAL}',val??''):(nm+(val!==undefined?' '+val:''));
 };
 const tri=(a,sign=false)=>{
  if(!Array.isArray(a))return String(a??'');
  const fmt=n=>sign&&n>0?'+'+n:String(n);
  return a.every(x=>x===a[0])?fmt(a[0]):a.map(fmt).join('/');
 };
 const fmtFeature=f=>{
  const tags=(f.tags||[]).map(tagLabel);
  const head=`【${f.name}】${TYPE_ZH[f.type]||f.type}${tags.length?' · '+tags.join('、'):''}`;
  const lines=[head];
  if(f.type==='Weapon'){
   const w=[];
   const kind=[f.weapon_size,f.weapon_kind].filter(Boolean).join(' ');
   if(kind)w.push(kind);
   if((f.attack_bonus||[]).some(Boolean))w.push('攻击 '+tri(f.attack_bonus,true));
   if((f.accuracy||[]).some(Boolean)){
    const acc=f.accuracy;
    if(acc.every(x=>x>=0))w.push('+'+tri(acc)+' 准度');
    else if(acc.every(x=>x<=0))w.push('+'+tri(acc.map(x=>-x))+' 难度');
    else w.push('准度 '+tri(acc,true));
   }
   for(const r of f.range||[])w.push(`[${RANGE_ZH[r.type]||r.type} ${r.val}]`);
   const dmg=(f.damage||[]).map(d=>`${tri(d.val)} ${DMG_ZH[d.type]||d.type}`);
   if(dmg.length)w.push(`[${dmg.join(' + ')}伤害]`);
   if(w.length)lines.push('  '+w.join(' · '));
  }
  if(f.type==='Tech'){
   const w=[f.tech_type==='Full'?'完整科技':'快速科技'];
   if((f.attack_bonus||[]).some(Boolean))w.push('科技攻击 '+tri(f.attack_bonus,true));
   if((f.accuracy||[]).some(Boolean))w.push('准度 '+tri(f.accuracy,true));
   lines.push('  '+w.join(' · '));
  }
  if(f.trigger)lines.push('  触发：'+plain(f.trigger));
  if(f.effect)lines.push('  '+plain(f.effect).replace(/\n/g,'\n  '));
  if(f.on_hit)lines.push('  命中：'+plain(f.on_hit));
  return lines.join('\n');
 };
 const fmtClassText=c=>{
  const out=[`${c.name}${c.en_name?'（'+c.en_name+'）':''} — ${c.role}${c.special?' · '+c.special:''}`];
  out.push('\n【层级 I / II / III 数值】');
  for(let i=0;i<STAT_ROWS.length;i+=2){
   const segs=[STAT_ROWS[i],STAT_ROWS[i+1]].filter(Boolean).map(([zh,k])=>{
    const vals=k==='size'&&c.size_note?c.size_note.join(' / '):tri(c.stats[k],['hull','agi','sys','eng'].includes(k));
    return `${zh}：${vals}`;
   });
   out.push('  '+segs.join('    '));
  }
  if(c.flavor)out.push('\n【背景简介】\n'+plain(c.flavor));
  if(c.tactics)out.push('\n【战术建议】\n'+plain(c.tactics));
  if(c.base?.length)out.push('\n【基础系统与特征】\n'+c.base.map(fmtFeature).join('\n\n'));
  if(c.optional?.length)out.push('\n【可选系统与特征】\n'+c.optional.map(fmtFeature).join('\n\n'));
  return out.join('\n');
 };
 const fmtTemplateText=t=>{
  const out=[`${t.name}${t.en_name?'（'+t.en_name+'）':''} — NPC 模板`];
  if(t.description)out.push('\n'+plain(t.description));
  if(t.base?.length)out.push('\n【模板基础特性】\n'+t.base.map(fmtFeature).join('\n\n'));
  if(t.optional?.length)out.push('\n【可选系统与特征】\n'+t.optional.map(fmtFeature).join('\n\n'));
  return out.join('\n');
 };
 // 把 LCP 结构化扩展 NPC（GMS 危机核心 / 阈限空间 / 姆费卡内 / 新狂野西部）无损并入 NPC 库视图（不改动 8MB 的 npc-data.js）
 const sources=[...D.sources];
 const entries=[...D.entries];
 if(C&&Array.isArray(C.packs)){
  let nextId=Math.max(-1,...sources.map(s=>s.id))+1;
  for(const p of C.packs){
   if(!p.lcp)continue;
   const clsList=C.classes.filter(c=>c.pack===p.name);
   const tplList=C.templates.filter(t=>t.pack===p.name);
   const total=clsList.length+tplList.length;
   if(!total)continue;
   const sid=nextId++;
   sources.push({id:sid,name:p.book||p.name,group:p.official?'官方模组（LCP 结构化）':'第三方扩展（LCP 结构化）',pages:total,indexed:total,lcp:true});
   for(const c of clsList){
    entries.push({
     id:'ext-'+c.id,source:sid,page:null,
     title:`${c.name}${c.en_name?'（'+c.en_name+'）':''} · ${c.role}${c.special?' · '+c.special:''}`,
     kind:c.special==='精英职业'?'精英职业':'NPC 职业',
     text:fmtClassText(c),image:'',
    });
   }
   for(const t of tplList){
    entries.push({
     id:'ext-'+t.id,source:sid,page:null,
     title:`${t.name}${t.en_name?'（'+t.en_name+'）':''} · 模板`,
     kind:'NPC 模板',
     text:fmtTemplateText(t),image:'',
    });
   }
  }
 }
 const button=document.createElement('button');button.textContent='NPC 库';button.setAttribute('aria-haspopup','dialog');
 const gmPanel=document.getElementById?.('gmMenuPanel');
 if(gmPanel)gmPanel.append(button);else document.querySelector('[data-ui="openSystemLibrary"]')?.after(button);
 const dlg=document.createElement('dialog');dlg.id='npcLibrary';dlg.setAttribute('aria-labelledby','npcTitle');
 dlg.innerHTML=`<header><div><h2 id="npcTitle">NPC 查看板块</h2><p>GM 资料 · 包含模组剧透</p></div><button class="npc-close" autofocus>关闭 ✕</button></header><div class="npc-toolbar"><label>搜索 NPC、武器或能力<input class="npc-query" type="search" placeholder="例如：王牌、超体、执政官、日蚀"></label><label>来源<select class="npc-source"><option value="">全部资料</option>${sources.map(s=>`<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select></label><label>类别<select class="npc-kind"><option value="">全部类别</option>${[...new Set(entries.map(e=>e.kind))].map(k=>`<option>${esc(k)}</option>`).join('')}</select></label><label class="npc-check"><input type="checkbox" class="npc-full">搜索全部原书正文</label></div><p class="npc-count" role="status"></p><div class="npc-layout"><nav class="npc-results" aria-label="NPC 查询结果"></nav><article class="npc-detail"></article></div>`;
 document.body.append(dlg);
 let selected=null;
 const $=s=>dlg.querySelector(s);
 function show(e){
  selected=e;const s=sources.find(s=>s.id===e.source);
  const loc=e.page!=null?`PDF 第 ${e.page} 页`:'LCP 结构化条目（已接入 NPC 构筑）';
  const tip=e.page!=null?'阶级 I／II／III 数值、基本系统及可选系统请对照原书表格；同名条目按来源分别保留。':'以下内容为结构化中文整理（已对齐核心规则书 v3.5 术语），可直接前往「NPC 构筑」选择该职业或模板一键生成数据与导出 Foundry；同名条目按来源分别保留。';
  $('.npc-detail').innerHTML=`<h3>${esc(e.title)}</h3><p class="npc-meta">${esc(s.name)} · ${loc} · ${esc(s.group)}</p><p>${tip}</p>${e.image?`<a href="${e.image}" target="_blank" rel="noopener" title="打开原书页大图"><img src="${e.image}" alt="${esc(e.title)}，PDF 第 ${e.page} 页"></a>`:''}<details ${e.image?'':'open'}><summary>${e.image?'可复制的原文（表格以原书页为准）':'完整数值与特性文本'}</summary><pre>${esc(e.text)}</pre></details>`;
  $('.npc-detail').scrollTop=0;$('.npc-results').querySelectorAll('button').forEach(b=>b.setAttribute('aria-current',b.dataset.id===e.id?'true':'false'));
 }
 function render(){const q=$('.npc-query').value.trim().toLowerCase(),source=$('.npc-source').value,kind=$('.npc-kind').value,full=$('.npc-full').checked;
 let rows=entries.filter(e=>(source===''||e.source===Number(source))&&(!kind||e.kind===kind)&&(!q||(e.title+' '+e.text).toLowerCase().includes(q)));
 if(full&&q){const seen=new Set(rows.map(e=>e.id));for(const book of D.books){if(source!==''&&book.source!==Number(source))continue;book.pages.forEach((text,i)=>{const id=book.source+'-'+(i+1);if(!seen.has(id)&&text.toLowerCase().includes(q))rows.push({id,source:book.source,page:i+1,title:(text.split('\n').filter(Boolean).slice(0,2).join(' · ').slice(0,65)||'正文命中'),kind:'正文检索',text});});}}
 $('.npc-count').textContent=`${rows.length} 个条目 · 已编目 ${entries.length} 项（含 PDF 页图 ${D.entries.length} 页 + LCP 结构化 ${entries.length-D.entries.length} 项），覆盖 ${sources.length} 本资料。正文检索用于寻找附录外的特殊单位与上下文，不代表每个命中都是 NPC。`;
 $('.npc-results').innerHTML=rows.slice(0,600).map(e=>`<button data-id="${e.id}"><strong>${esc(e.title)}</strong><span>${esc(sources.find(s=>s.id===e.source).name)}${e.page!=null?' · p.'+e.page:' · LCP'}</span><small>${esc(e.kind)}</small></button>`).join('')||'<p>没有匹配结果。可清除类别筛选，或开启全部原书正文搜索。</p>';
 $('.npc-results').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>show(rows[i]));
 if(rows.length)show(rows.find(e=>e.id===selected?.id)||rows[0]);else $('.npc-detail').innerHTML='<p>请选择其他搜索条件。</p>';
 }
 button.onclick=()=>{dlg.showModal();if(!selected)render();};$('.npc-close').onclick=()=>dlg.close();
 dlg.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();dlg.close();}});
 let timer,composing=false;
 $('.npc-query').addEventListener('compositionstart',()=>{composing=true;});
 $('.npc-query').addEventListener('compositionend',()=>{composing=false;clearTimeout(timer);render();});
 $('.npc-query').addEventListener('input',e=>{if(composing||e.isComposing)return;clearTimeout(timer);timer=setTimeout(render,160);});
 dlg.querySelectorAll('select,input[type=checkbox]').forEach(e=>e.onchange=render);
})();

