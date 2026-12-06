/* Read-only reference: core v3.5 PDF (pages 75–76) + optional GMS Crisis Core alternative combat rules (page 6). */
(() => {
  const dialog = document.createElement('dialog');
  dialog.id = 'damageReference';
  dialog.setAttribute('aria-labelledby', 'damageReferenceTitle');
  dialog.innerHTML = `
    <header class="dr-header"><div><h2 id="damageReferenceTitle">结构与压力判定速查</h2><p>先扣数值，再查结果；多个 1 优先处理。</p></div><button type="button" class="dr-close" aria-label="关闭判定速查" autofocus>关闭 ✕</button></header>
    <div class="dr-body">
      <div class="dr-mode-bar" role="tablist" aria-label="规则版本切换">
        <button type="button" class="dr-mode-btn on" role="tab" aria-selected="true" data-dr-mode="core">核心规则书 v3.5（默认）</button>
        <button type="button" class="dr-mode-btn" role="tab" aria-selected="false" data-dr-mode="gmscc_alt">可选替代规则（GMS 危机核心）</button>
      </div>
      <div class="dr-panel" data-dr-panel="core">
        <nav class="dr-links" aria-label="速查章节"><a href="#dr-structure">结构伤害</a><a href="#dr-heat">过热／压力</a><a href="#dr-meltdown">炉心熔解</a></nav>
        <p class="dr-note"><strong>掷骰方法：</strong>按当前已损失的结构／压力数量掷同等数量的 d6，包含本次损失，取最低值。若出现两个或更多的 1，直接使用“多个 1”一行。表中的剩余值均指<strong>扣除本次损失后</strong>的数值。</p>
        <div class="dr-columns">
          <section id="dr-structure"><h3>结构伤害</h3><p><strong>HP 降至 0：</strong>失去 1 结构 → 进行结构伤害检定 → HP 重置为满 → 承受剩余伤害。伤害足够时，会连续失去结构并再次判定。</p><p class="dr-danger"><strong>结构降至 0：机甲被摧毁。</strong></p>
            <table><caption>结构伤害表</caption><thead><tr><th scope="col">最低骰值</th><th scope="col">结果</th></tr></thead><tbody>
              <tr><th scope="row">5–6</th><td><strong>擦身而过</strong><p>受损，直到你下一回合结束。</p></td></tr>
              <tr><th scope="row">2–4</th><td><strong>系统创伤</strong><p>另掷 1d6：</p><ul><li><strong>1–3：</strong>选择一个挂载点，其上的所有武器被摧毁。</li><li><strong>4–6：</strong>选择一个系统，将其摧毁。</li></ul><p>不能选择已耗尽充能的受限武器或系统。没有有效选择时，改用另一类别；两类都没有有效选择时，改为<strong>直接命中</strong>。</p></td></tr>
              <tr><th scope="row">1</th><td><strong>直接命中</strong><ul><li><strong>剩余 3+ 结构：</strong>晕眩，直到你下一回合结束。</li><li><strong>剩余 2 结构：</strong>进行机体检定。成功：晕眩，直到你下一回合结束；失败：机甲被摧毁。</li><li><strong>剩余 1 结构：</strong>机甲被摧毁。</li></ul></td></tr>
              <tr class="dr-critical"><th scope="row">多个 1</th><td><strong>致命一击</strong><p>机甲被摧毁。驾驶员仍可正常离开。</p></td></tr>
            </tbody></table>
          </section>
          <section id="dr-heat"><h3>过热／压力</h3><p><strong>热度超过上限：</strong>失去 1 压力 → 进行过热检定 → 清除热度 → 再承受超出上限的剩余热度。剩余热度仍超限时，再次过热。<strong>刚好等于上限不触发。</strong></p><p class="dr-danger"><strong>压力降至 0：下一回合结束时炉心熔解。</strong></p>
            <table><caption>过热表</caption><thead><tr><th scope="col">最低骰值</th><th scope="col">结果</th></tr></thead><tbody>
              <tr><th scope="row">5–6</th><td><strong>紧急排热</strong><p>受损，直到你下一回合结束。</p></td></tr>
              <tr><th scope="row">2–4</th><td><strong>反应炉失衡</strong><p>进入暴露状态：在解除前，受到双倍动能、爆炸和能量伤害。不会在下一回合结束时自动解除。</p></td></tr>
              <tr><th scope="row">1</th><td><strong>炉心熔解</strong><ul><li><strong>剩余 3+ 压力：</strong>进入暴露状态。</li><li><strong>剩余 2 压力：</strong>进行工程检定。成功：进入暴露状态；失败：在你的 1d6 回合后炉心熔解，由 GM 掷骰。可用自由动作重试工程检定来阻止这次熔解。</li><li><strong>剩余 1 压力：</strong>下一回合结束时炉心熔解。</li></ul></td></tr>
              <tr class="dr-critical"><th scope="row">多个 1</th><td><strong>不可逆熔解</strong><p>下一回合结束时炉心熔解。</p></td></tr>
            </tbody></table>
          </section>
        </div>
        <section id="dr-meltdown" class="dr-note"><h3>炉心熔解时</h3><p>机甲被爆炸摧毁，仍在机甲内的驾驶员立即死亡。<strong>爆发 2</strong> 内所有角色进行<strong>敏捷豁免</strong>：失败受到 <strong>4d6 爆炸伤害</strong>，成功伤害减半。</p></section>
        <p class="dr-source">依据：《枪骑兵》核心规则书 v3.5，PDF 第 75–76 页。机体／工程<strong>检定</strong>与敏捷<strong>豁免</strong>请勿混用。特殊能力另有说明时，按其规则处理。本面板只供查询，不自动扣除角色数值。</p>
      </div>
      <div class="dr-panel" data-dr-panel="gmscc_alt" hidden>
        <nav class="dr-links" aria-label="替代规则章节"><a href="#dr-alt-brace">替代受身</a><a href="#dr-alt-structure">替代结构伤害</a><a href="#dr-alt-heat">替代过热／压力</a></nav>
        <p class="dr-note"><strong>设计说明（Maria Lopez）：</strong>这套针对结构、压力与受身的第三方可选规则旨在大幅减少任务早期因“双 1 秒杀”或一次普通暴露掷骰导致的意外暴毙（对玩家与 NPC 均适用），同时保持损失结构或压力时的沉重战术代价。（GM 提示：若采用本套规则，建议在多数场合取消终极 NPC 的“传奇”特征。）</p>
        <section id="dr-alt-brace" class="dr-note dr-alt-brace"><h3>替代受身规则（Alternative Brace）</h3><p>在常规<strong>受身（Brace）</strong>的全部效果之外，持续至你的下一回合结束，<strong>针对你的攻击无法从准度（Accuracy）中获益</strong>。</p></section>
        <div class="dr-columns">
          <section id="dr-alt-structure"><h3>替代结构伤害表</h3><p class="dr-danger"><strong>结构降至 0：机甲被摧毁。</strong></p>
            <table><caption>Alternative Structure</caption><thead><tr><th scope="col">最低骰值</th><th scope="col">结果</th></tr></thead><tbody>
              <tr><th scope="row">5–6</th><td><strong>擦身而过（Glancing Blow）</strong><p>紧急系统启动并稳住了机甲，但你的机甲陷入<strong>受损</strong>，持续至你的下一回合结束。</p></td></tr>
              <tr><th scope="row">2–4</th><td><strong>系统创伤（System Trauma）</strong><p>另掷 1d6：<strong>1–3</strong>，由你选择的一个挂载点上的全部武器被摧毁；<strong>4–6</strong>，由你选择的一个系统被摧毁。已耗尽充能的受限武器与系统不可作为有效选择。若无有效选择，则改为另一项结果；若两类均无有效剩余，则改为结算<strong>直接命中</strong>。</p></td></tr>
              <tr><th scope="row">1</th><td><strong>直接命中（Direct Hit）</strong><ul><li><strong>剩余 3+ 结构：</strong>机甲陷入<strong>受损</strong>与<strong>缓慢</strong>，持续至你的下一回合结束。</li><li><strong>剩余 2 结构：</strong>进行一次机体检定。成功：陷入<strong>受损</strong>与<strong>缓慢</strong>直至下一回合结束；失败：结算本表的<strong>系统创伤</strong>，且陷入<strong>受损</strong>与<strong>固定</strong>直至下一回合结束（若无有效武器/系统剩余，则改为<strong>致命一击</strong>）。</li><li><strong>剩余 1 结构：</strong>结算本表的<strong>系统创伤</strong>并进行一次机体检定。成功：陷入<strong>受损</strong>与<strong>缓慢</strong>直至下一回合结束；失败：陷入<strong>晕眩</strong>直至下一回合结束（若无有效武器/系统剩余，则改为<strong>致命一击</strong>）。</li></ul></td></tr>
              <tr class="dr-critical"><th scope="row">多个 1</th><td><strong>致命一击（Crushing Hit）</strong><p>进行一次机体检定。成功：持续至你的下一回合结束，机甲无法执行标准移动、反应或任何自由动作（含协定），且下一回合只能执行 <strong>1 个快速动作</strong>；失败：机甲立即被摧毁。</p></td></tr>
            </tbody></table>
          </section>
          <section id="dr-alt-heat"><h3>替代过热／压力表</h3><p class="dr-danger"><strong>压力降至 0：下一回合结束时炉心熔解。</strong></p>
            <table><caption>Alternative Stress</caption><thead><tr><th scope="col">最低骰值</th><th scope="col">结果</th></tr></thead><tbody>
              <tr><th scope="row">5–6</th><td><strong>紧急排热（Emergency Shunt）</strong><p>机甲冷却系统勉强遏制了攀升的热度，但你的机甲陷入<strong>受损</strong>，持续至你的下一回合结束。</p></td></tr>
              <tr><th scope="row">2–4</th><td><strong>供能故障（Power Failure）</strong><p>持续至你的下一回合结束，你的机甲陷入<strong>缓慢</strong>，且攻击造成的伤害、热度与燃烧均<strong>减半</strong>。</p></td></tr>
              <tr><th scope="row">1</th><td><strong>炉心熔解（Meltdown）</strong><ul><li><strong>剩余 3+ 压力：</strong>进行一次工程检定。成功：陷入<strong>缓慢</strong>且攻击造成的伤害、热度与燃烧均<strong>减半</strong>，持续至下一回合结束；失败：机甲陷入<strong>暴露</strong>状态。</li><li><strong>剩余 2 压力：</strong>进行一次工程检定。成功：陷入<strong>缓慢</strong>且攻击伤害/热度/燃烧减半直至下一回合结束；失败：陷入<strong>暴露</strong>并在你的 <strong>1d3 回合后</strong>发生炉心熔解（由 GM 暗掷）。可通过<strong>稳住阵脚</strong>或以<strong>快速动作通过工程检定</strong>来终止此熔解。</li><li><strong>剩余 1 压力：</strong>机甲立即陷入<strong>暴露</strong>，并必须通过一次工程检定。成功：攻击伤害/热度/燃烧减半直至下一回合结束；失败：在你的 <strong>1d3 回合后</strong>发生炉心熔解（可通过稳住阵脚或以快速动作通过工程检定来终止）。</li></ul></td></tr>
              <tr class="dr-critical"><th scope="row">多个 1</th><td><strong>临界反应炉失效（Critical Reactor Failure）</strong><p>机甲陷入<strong>暴露</strong>，攻击造成的伤害、热度与燃烧均<strong>减半</strong>，并在你的下一回合结束时发生炉心熔解。可通过<strong>稳住阵脚</strong>或以<strong>快速动作通过工程检定</strong>终止此效果。</p></td></tr>
            </tbody></table>
          </section>
        </div>
        <p class="dr-source">依据：《GMS 危机核心扩展目录》可选战斗替代规则（Maria Lopez），PDF 第 6 页。须经 GM 与玩家共同同意后方可用于跑团；默认规则请切回「核心规则书 v3.5」。</p>
      </div>
    </div>`;
  document.body.append(dialog);
  const setMode = mode => {
    dialog.querySelectorAll('[data-dr-mode]').forEach(btn => {
      const on = btn.dataset.drMode === mode;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-selected', String(on));
    });
    dialog.querySelectorAll('[data-dr-panel]').forEach(p => {
      p.hidden = p.dataset.drPanel !== mode;
    });
    dialog.querySelector('.dr-body').scrollTop = 0;
  };
  dialog.querySelectorAll('[data-dr-mode]').forEach(btn => btn.addEventListener('click', () => setMode(btn.dataset.drMode)));
  document.getElementById('openDamageReference').addEventListener('click', () => {
    if (!dialog.open) dialog.showModal();
    dialog.querySelector('.dr-body').scrollTop = 0;
  });
  dialog.querySelector('.dr-close').addEventListener('click', () => dialog.close());
  // Keep Escape confined to this modal, preserving any panel underneath it.
  dialog.addEventListener('keydown', e => { if (e.key === 'Escape') e.stopPropagation(); });
  dialog.querySelectorAll('.dr-links a').forEach(a => a.addEventListener('click', e => {
    e.preventDefault();
    dialog.querySelector(a.getAttribute('href'))?.scrollIntoView({block: 'start'});
  }));
})();
