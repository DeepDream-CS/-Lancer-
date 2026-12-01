"use strict";

// 《扎莱夫斯基兵工厂》（Waffenfabrik Zalewski v2.2.1 中文版）后半部：TR / SS 系列牌照（TR-8 至 TR-12）
// 8 台机甲骨架（5 标准 + 3 变体）：
//   TR-8 黑使节 (p.30) + 变体 TR-8A 黑日 (p.32)
//   TR-9 绿颂 (p.35)
//   TR-10 靛梦 (p.38) + 变体 TR-10S 藏青投射 (p.40)
//   TR-11 翡翠快帆 (p.43)
//   TR-12 黄假说 (p.46) + 变体 SS-12 海沫打印者 (p.48)

const frames = [
	// ==================== 8. TR-8 黑使节（p.30–31, 34） ====================
	{
		id: "mf_wfz_black_ambassador",
		name: "TR-8 Black Ambassador",
		zh_name: "TR-8 黑使节",
		source: "WA.ZAL",
		mechtype: ["Striker"],
		pdf_page: 30,
		stats: {
			size: 1,
			structure: 4,
			stress: 4,
			armor: 1,
			hp: 7,
			evasion: 10,
			edef: 8,
			heatcap: 4,
			repcap: 4,
			sensor_range: 6,
			tech_attack: -1,
			save: 10,
			speed: 6,
			sp: 8,
		},
		mounts: ["Aux/Aux", "Main", "Heavy"],
		traits: [
			{
				name: "分布式电网",
				description: "该机甲不能挂载任何消耗超过 2 SP 的系统。",
			},
			{
				name: "内置挂点",
				description: "在全面维修期间，选择一个包含榴弹和/或地雷的系统；直至你的下一次全面维修前，该系统挂载于此机甲上时减少 1 点 SP 消耗，并获得 +1 次充能。",
			},
			{
				name: "烧蚀散热器",
				description: "在任意回合结束时，若该机甲在该回合中使用过受限系统，则清除 1 点热度。",
			},
		],
		core_system: {
			name: "高频纳米组装器",
			description: "一般而言，纳米组装器的运行速度存在硬性上限——它们通常会产生远超所构筑结构承受极限的热量。而 TR-8 的分布式系统能在短时间内扛住这种负荷。",
			passive_name: "选择性过载",
			passive_effect: "<b>每轮 1 次</b>，当你即将因敌方攻击受到伤害或损失结构时，你可以执行一次<b>反应</b>，改为摧毁你机甲上的一个系统。你将无视该次攻击原本会造成的所有伤害，但不会无视其他效果。已无剩余充能的受限系统不是此能力的有效目标。每次使用此能力时，在结算触发该反应的攻击所造成的任何热度后，你清除 <b>1 点热度</b>。",
			passive_actions: [
				{ name: "选择性过载", activation: "Reaction", frequency: "1/round", trigger: "即将因敌方攻击受到伤害或损失结构。", detail: "改为摧毁你机甲上的一个有效系统，无视此次攻击的所有伤害（保留其他效果），并在结算触发攻击的热度后清除 1 点热度。" },
			],
			active_name: "爆裂大修",
			activation: "Full",
			active_effect: "作为<b>完整动作</b>，你可以修复你机甲上所有已被摧毁的系统（受限系统保留被摧毁时所剩充能）。随后，你对机甲<b>爆发 2</b> 范围内的所有角色造成等同于所修复系统数量的<b>热度</b>与<b>能量伤害</b>；他们可通过一次<b>机体豁免</b>使热度与伤害减半。",
		},
		description:
			"<p><i>“你的装甲在拖慢你的脚步。你的肢体是多余的累赘。你的感应器在分散你的心神。你的供能导管在束缚你的行动。将它们统统烧尽，为你的战术革命添柴加薪吧。”</i></p>" +
			"<p>作为扎莱夫斯基 TR 系列限量发售概念验证骨架的第一款，黑使节是一台分布式与纳米技术系统的试验平台。由于缺乏常规动力布线、运动控制乃至完整的外壳结构，TR-8 即使在几乎彻底损毁的状态下依然能够运作，而其重度超频的内置纳米组装器可在数秒内将大部分紧凑简朴的组件重新拼装起来。</p>",
	},

	// ==================== 8b. TR-8A 黑日（TR-8 黑使节变体 · p.32–33） ====================
	{
		id: "mf_wfz_black_sun",
		name: "TR-8A Black Sun",
		zh_name: "TR-8A 黑日",
		source: "WA.ZAL",
		variant_of: "mf_wfz_black_ambassador",
		mechtype: ["Striker"],
		pdf_page: 32,
		stats: {
			size: 0.5,
			structure: 4,
			stress: 4,
			armor: 1,
			hp: 6,
			evasion: 12,
			edef: 6,
			heatcap: 7,
			repcap: 3,
			sensor_range: 8,
			tech_attack: 0,
			save: 10,
			speed: 6,
			sp: 6,
		},
		mounts: ["Heavy"],
		traits: [
			{
				name: "爆破武装变位",
				description: "1/轮，当你推进时，你可以消耗任意次数的受限充能，每消耗 1 次受限充能便可额外移动 1 格，至多额外移动等同于你毅力的格数。",
			},
			{
				name: "纳米爆裂弹",
				description: "1/轮，当你使用一件已装备的武器发动攻击时，你可以从任意武器或系统中消耗 2 次受限充能，为该次攻击增加 1d6 额外伤害。",
			},
			{
				name: "不稳定动力输出",
				description: "该骨架进行机体检定与豁免时承受 +1 难度，且无法使用通过超限获得的动作来执行科技动作。",
			},
		],
		core_system: {
			name: "日落级纳米核心",
			description: "日落级纳米核心是在 TR-8 垃圾代码深处被挖掘出来的，它似乎是“黑使节”骨架的一套原型变体，调用了来自哥布林与炎魔模式群的代码，旨在将字面意义上把骨架炸碎并在极短时间内重组的过程精简到极致。这玩意不知怎地竟能以近乎人类级别的智能修复一切损伤，还能顺带强化这台骨架独有的一件特殊武器。",
			integrated: ["mw_wfz_pulsar_energy_projector"],
			passive_name: "垂死恒星",
			passive_effect: "<b>每轮 1 次</b>，当你即将因敌方来源承受热度或损失反应堆压力时，你可以改为选择摧毁你机甲上的一个系统，从而无视触发动作或超限所产生的所有热度（不无视其他效果）。已无剩余充能的受限系统不是有效目标。每次使用此能力时，你的机甲为你所选的一个系统（不能是武器）获得 <b>1 次受限充能</b>。",
			active_name: "死星遗嘱",
			activation: "Protocol",
			active_effect: "直至本场景结束前，已无充能的受限系统也可以作为<b>垂死恒星</b>的摧毁目标，且你机甲上的每一个受限系统都会使<b>脉冲星级能量投射器</b>获得其额外伤害加值。此外，你可以<b>每轮 1 次</b>以<b>自由动作</b>发射脉冲星级能量投射器，但每次以此方式开火都会使你承受 <b>3 点热度</b>。",
		},
		description:
			"<p>TR-8A 是 TR-8 的原型替代型号，似乎是在初代 TR-8 牌照首次发放前夕或紧随其后制造出来的。这款骨架令人担忧之处在于，它展现出了与荷鲁斯副因果科技的相似性，这促使联盟情报局（UIB）将这台被昵称为“黑日”的机甲暂定为一个模式群，尽管目前尚不算高度危险。然而令人不安的是，驾驶员们频频报告称脑海中会出现一个细小的声音，指引他们该往哪里开火，耳后始终萦绕着一阵近乎无法察觉的嗡鸣声……</p>",
	},

	// ==================== 9. TR-9 绿颂（p.35–37） ====================
	{
		id: "mf_wfz_green_praise",
		name: "TR-9 Green Praise",
		zh_name: "TR-9 绿颂",
		source: "WA.ZAL",
		mechtype: ["Controller", "Artillery"],
		pdf_page: 35,
		stats: {
			size: 1,
			structure: 4,
			stress: 4,
			armor: 1,
			hp: 8,
			evasion: 8,
			edef: 8,
			heatcap: 6,
			repcap: 7,
			sensor_range: 10,
			tech_attack: 1,
			save: 12,
			speed: 5,
			sp: 8,
		},
		mounts: ["Main"],
		traits: [
			{
				name: "履带悬挂",
				description: "绿颂无视困难地形。每当你即将因危险地形受到伤害时，你可以选择改为承受 1 点热度。",
			},
			{
				name: "地下扰断线路",
				description: "当你不处于悬浮或飞行状态时，你可以选择让你经过或占据的每一格开阔地形变为困难地形，持续至本场景结束。",
			},
			{
				name: "迟缓",
				description: "绿颂进行敏捷检定与豁免时承受 +1 难度。",
			},
		],
		core_system: {
			name: "地下扰断发生器",
			description: "地下扰断发生器说白了就是一台连着数公里长超导单丝线轴的独立聚变反应堆，专门往地底下倾泻巨量的热能与电流。",
			active_name: "充能扰断线路",
			activation: "Full",
			active_effect: "你在本次战斗中创造的所有<b>困难地形</b>，以及与这些困难地形邻接的所有地形空间，在接下来的 3 轮内均变为造成能量伤害的<b>危险地形</b>。你在这 3 轮内创造的任何困难地形都将改为直接变为危险地形。在此能力持续期间，你的机甲免疫危险地形。当该能力结束时，受此能力改变的所有地形均变为困难地形，持续至本场景结束。",
		},
		description:
			"<p><i>“你的对手自以为占尽主场优势，或许还抢占了制高点。他们没意识到的是，自己其实正身处无人区的正中央。”</i></p>" +
			"<p>绿颂战斗工兵与封锁平台简直算不上是一台机甲。凭借低矮的轮廓、重型履带式“双腿”以及炮塔式主武器，它看起来更像是一辆常规坦克。不过远非常规的是它的布缆系统——可将整片战场铺满超导线路——再配上一套由激光武装、战斗无人机与地底掘进技术构成的组合，足以把哪怕构筑严密的敌方阵地也化作噩梦般的死亡陷阱。</p>",
	},

	// ==================== 10. TR-10 靛梦（p.38–39, 42） ====================
	{
		id: "mf_wfz_indigo_dream",
		name: "TR-10 Indigo Dream",
		zh_name: "TR-10 靛梦",
		source: "WA.ZAL",
		mechtype: ["Defender"],
		pdf_page: 38,
		stats: {
			size: 2,
			structure: 4,
			stress: 4,
			armor: 3,
			hp: 8,
			evasion: 6,
			edef: 16,
			heatcap: 6,
			repcap: 3,
			sensor_range: 6,
			tech_attack: -5,
			save: 10,
			speed: 2,
			sp: 5,
		},
		mounts: ["Flex", "Main"],
		traits: [
			{
				name: "守护者",
				description: "邻接的盟友可以将靛梦当作硬性掩护使用。",
			},
			{
				name: "避雷针",
				description: "每当敌人对靛梦爆发 2 范围内的角色发动科技攻击或带有智慧标签的攻击时，该敌人必须掷 1d6：若掷出 3+，该攻击改为针对靛梦结算。",
			},
			{
				name: "飞轮",
				description: "在靛梦处于受身状态的任意回合开始时，你可以作为自由动作移动至多相当于你速度一半的格数。此效果优先于受身通常对自由动作施加的限制。",
			},
			{
				name: "模拟核心",
				description: "靛梦在受扰状态下仍可发动攻击与执行反应，但无法受益于或使用强化、锁定与扫描，且无法挂载带有 AI 标签的系统。",
			},
		],
		core_system: {
			name: "埃伯曼-瓦里奥雷克斯变速箱",
			description: "TR-10 的操控系统简直是拉片、操纵杆与拨动开关组成的噩梦，它们共同驱动着一套复杂到丧心病狂的齿轮动力控制系统；然而只要落入技艺精湛的驾驶员手中，这套系统便能赋予机甲惊人的机动性。",
			passive_name: "手动变速",
			passive_effect:
				"每当你因坠落以外的任何原因移动时（包括击退），你可以选择掷 <b>1d6</b>：<br>" +
				"• <b>掷出 5–6：</b>此次移动的格数增加等同于你<b>毅力</b>的数值。<br>" +
				"• <b>掷出 2–4：</b>此次移动的格数增加 1。<br>" +
				"• <b>掷出 1：</b>该次移动作废，且你陷入<b>伏卧</b>状态。",
			active_name: "应急功率",
			activation: "Protocol",
			active_effect: "此能力生效期间，你的机甲会喷吐出由火花、机油与浓烟交织而成的厚重烟云。处于你<b>爆发 2</b> 范围内的所有盟友角色，在结算来自距离你超过 5 格处的攻击时视为处于<b>隐形</b>状态，在结算来自距离你不足 2 格处的攻击时视为处于<b>软性掩护</b>中。每当你使用任何需要掷 d6 以获得非伤害性选项或加值的系统或核心被动时，你可以改为掷 <b>2d6</b> 而非 1d6，并从中任选一个你偏好的结果。你可以作为自由动作停用此协定；重新启用需消耗一个快速动作。",
		},
		description:
			"<p><i>“在这个冷核聚变与纳米组装大行其道的纪元里，人们太容易淡忘那些质朴的美好：机油的气味、保养得当的引擎发出的低吟，还有辛苦劳作一整天后指甲缝里残留的油污。”</i></p>" +
			"<p>与其说是一台量产成品，TR-10 倒更像是一台概念机甲——它是“全模拟骨架”理念的技术验证机，灵感源自联盟历史技术学会一年一度的“复古科技”竞赛。尽管搭载了一座小型冷核聚变反应堆，TR-10 的主控系统却完全依靠纯机械结构运作，这使该骨架几乎对电子攻击完全免疫，代价则是操作起来复杂得令人发指。</p>",
	},

	// ==================== 10b. TR-10S 藏青投射（TR-10 靛梦变体 · p.40–41） ====================
	{
		id: "mf_wfz_navy_projection",
		name: "TR-10S Navy Projection",
		zh_name: "TR-10S 藏青投射",
		source: "WA.ZAL",
		variant_of: "mf_wfz_indigo_dream",
		mechtype: ["Defender"],
		pdf_page: 40,
		stats: {
			size: 2,
			structure: 4,
			stress: 4,
			armor: 2,
			hp: 10,
			evasion: 6,
			edef: 13,
			heatcap: 8,
			repcap: 4,
			sensor_range: 6,
			tech_attack: -3,
			save: 10,
			speed: 3,
			sp: 6,
		},
		mounts: ["Flex", "Main/Aux"],
		traits: [
			{
				name: "守护者",
				description: "邻接的盟友可以将藏青投射当作硬性掩护使用。",
			},
			{
				name: "红线排气",
				description: "当藏青投射受到压力伤害时，它同时受到相当于其 HP 一半的爆炸伤害。",
			},
			{
				name: "装甲视窗挡板",
				description: "当藏青投射内部无人时，其基础装甲变为 5。",
			},
			{
				name: "模拟核心",
				description: "藏青投射在受扰状态下仍可发动攻击与执行反应，但无法受益于或使用强化、锁定与扫描，且无法挂载带有 AI 标签的系统。",
			},
		],
		core_system: {
			name: "星界机外计算机",
			description: "“我懂，你得给小队下达指令。总有那么几个家伙看不懂旗语。有了‘星界’，你照样能发号施令，还不用担心什么伙伴/礼宾单元莫名其妙出故障，或者哪个 NHP 突然发癫把你的炮给锁死了。别跟我抱怨背着一整套设备有多累——连这都扛不动的人，本来就不适合干这行。再说了，见鬼，你要是想找个东西呼叫指挥部，一大坨废铁块当起天线来可是再合适不过了。”",
			passive_name: "投射",
			passive_effect: "当驾驶员位于机甲外部时，藏青投射发动的所有科技攻击均以驾驶员为起点计算射程与视线；且所有以驾驶员为目标的科技动作均改为视为以藏青投射为目标，无视距离与视线限制。此外，当驾驶员位于机甲外部时，<b>模拟核心</b>特性失效，藏青投射的基础电子防御与感应均为 <b>10</b>，基础科技攻击为 <b>+2</b>。",
			active_name: "定速巡航",
			activation: "Quick",
			active_effect: "你的机甲立即沿直线移动相当于其速度 +1 的格数，随后执行一个由你选择的非科技快速动作。之后，你必须立即利用你手头可用的任何方式从藏青投射下马。<br>在你重新搭乘机甲之前，藏青投射会在你每个回合开始时作为<b>协定</b>重复相同的移动与快速动作，且独立于你的动作。如果该移动路径会经过已被占据的空间，则藏青投射会在与该占据目标邻接处结束移动，并立即尝试对其执行<b>冲撞</b>以替代原定快速动作；若原快速动作需要指定目标，则在原目标仍处射程内时继续指定同一目标，否则改为最近的可用目标。",
		},
		description:
			"<p>作为 TR-10 寥寥无几的实战导向衍生型之一，TR-10S 出自一个觉得扎莱夫斯基对“模拟”定义不够彻底的怪胎之手，剥离掉一切不由驾驶员亲手操纵的电气元件，却反常地配备了一套脱胎于 KS-3 的可拆卸便携式机外计算机系统。（概念与设计：Candy Kid）</p>",
	},

	// ==================== 11. TR-11 翡翠快帆（p.43–45） ====================
	{
		id: "mf_wfz_jade_clipper",
		name: "TR-11 Jade Clipper",
		zh_name: "TR-11 翡翠快帆",
		source: "WA.ZAL",
		mechtype: ["Striker"],
		pdf_page: 43,
		stats: {
			size: 1,
			structure: 4,
			stress: 4,
			armor: 2,
			hp: 6,
			evasion: 10,
			edef: 8,
			heatcap: 5,
			repcap: 3,
			sensor_range: 6,
			tech_attack: -2,
			save: 10,
			speed: 5,
			sp: 5,
		},
		mounts: ["Flex", "Flex", "Heavy"],
		traits: [
			{
				name: "窄谱扫描仪",
				description: "本机甲对 3 格以内的角色发动攻击时，攻击检定获得 +1 固定加值，且造成的所有伤害或热度获得 +1 加值。对距离超过 5 格的角色发动攻击时，攻击检定承受 -2 固定减值，且造成的所有伤害或热度承受 -2 减值。",
			},
			{
				name: "液滴冷却",
				description: "每当本机甲执行反应时，其可立即清除 1 点热度。",
			},
		],
		core_system: {
			name: "双薪兵部署",
			description: "双薪兵套件大致脱胎于为 KS-6 发明的波导系统，它通过让 TR-11 得以实质上“分身两处”，巧妙弥补了该机相对平庸的算力。",
			active_name: "展开无人机云",
			activation: "Protocol",
			active_effect:
				"你的机甲在视线与感应范围内的一个空闲空间中展开一片<b>大小 1</b> 的动力中继与传感无人机云。在本场景的剩余时间内，你可以选择从自身所在空间或无人机云所在空间计算视线、感应以及武器的威胁与射程。就“窄谱扫描仪”特性而言，你也视为同时占据无人机云所在的位置。每当你的机甲成功执行一次反应时，你可以让无人机云自动对射程 3 且视线内的一名敌方角色造成 <b>4 点穿甲（AP）能量伤害</b>（如果该反应源自无人机云所计算的视线、感应或威胁，则此次攻击改为源自你的机甲）。受到此伤害打击的角色必须通过一次<b>机体豁免</b>，否则陷入<b>伏卧</b>状态。<br>" +
				"每当你移动时，你也可以作为自由动作将无人机云移动至你感应范围内的任意空闲空间。若你因强制移动脱离无人机云的感应范围，无人机云将停机，且必须在你下个回合开始时作为协定重新展开（不消耗 CP）。",
		},
		description:
			"<p><i>“以毫秒计数的交战窗口、千吨级每秒的武器功率输出、纳米蜂群装甲系统——这些就是你将直面的威胁。坐进 TR-11，你便已做好迎战它们的准备。”</i></p>" +
			"<p>在匿名金主向扎莱夫斯基兵工厂砸下重金后，TR-11 应运而生。它最初只是 KS-5“蓝湖”的一套升级改装包，但在需求不断膨胀下逐渐演变成了一台独立骨架。扎莱夫斯基倒闭后，TR-11 是唯一没有流出盗版版本的骨架；边境针对 IPS-N 军事设施的海盗袭击中多次目击到大批 TR-11 参战。</p>",
	},

	// ==================== 12. TR-12 黄假说（p.46–47, 50） ====================
	{
		id: "mf_wfz_yellow_hypothesis",
		name: "TR-12 Yellow Hypothesis",
		zh_name: "TR-12 黄假说",
		source: "WA.ZAL",
		mechtype: ["Artillery", "Controller"],
		pdf_page: 46,
		stats: {
			size: 1,
			structure: 4,
			stress: 4,
			armor: 0,
			hp: 8,
			evasion: 7,
			edef: 11,
			heatcap: 6,
			repcap: 2,
			sensor_range: 15,
			tech_attack: 2,
			save: 12,
			speed: 3,
			sp: 5,
		},
		mounts: ["Heavy", "Main/Aux"],
		traits: [
			{
				name: "空间锚点",
				description:
					"黄假说部署时总是邻接于一枚固定空间锚点（大小 1、回避 5、装甲 4、25 HP）。如果你在距离锚点超过 6 格处结束回合，或在锚点已被摧毁、亦或不在战场上的任意回合结束时，按以下顺序依次触发所有适用效果，且全部持续至本场景结束：<br>" +
					"• 选择你机甲爆发 2 范围内的 2 个空闲空间变为困难地形。<br>" +
					"• 选择你机甲爆发 2 范围内的 2 个空闲困难地形变为大小 1 的硬性掩护。<br>" +
					"• 选择你机甲爆发 2 范围内的 2 处大小 1 硬性掩护变为造成能量伤害的开阔危险地形。",
				deployables: [
					{
						name: "空间锚点",
						type: "Deployable",
						size: 1,
						hp: 25,
						armor: 4,
						evasion: 5,
						detail: "部署时固定于黄假说邻接处；距离超过 6 格或锚点被摧毁/离场时，黄假说回合末依次扭曲爆发 2 内地形为困难地形 → 硬性掩护 → 能量危险地形。",
					},
				],
			},
			{
				name: "畸变稳定器",
				description: "当你执行稳住阵脚时，你机甲爆发 3 范围内的所有危险地形变为困难地形，所有困难地形变为常规地形。",
			},
		],
		core_system: {
			name: "TR-13“黄金公理”",
			description: "传闻称，扎氏兵工的副因果科技部门曾研发出某种臻于完美的超级骨架——一件威力与可控性足以令四大厂商汗颜的副因果兵器。只不过它实在太过不稳定，甚至无法在三维空间中正常存在。",
			active_name: "公理折叠",
			activation: "Protocol",
			active_effect:
				"你的机甲沿二维折叠，化身为“黄金公理”。此能力生效期间，你的机甲处于<b>隐形</b>状态，且只能对自身<b>爆发 2</b> 范围内的目标建立视线；其所有武器获得<b>穿甲（AP）</b>标签；速度提升至 <b>6</b>，且执行推进时可以<b>飞行</b>。你可将地图上的所有空间均视为可移动空间（含被物体或机甲占据的空间），任何被穿过或在其空间结束回合的物体或角色受到 <b>6 点穿甲（AP）爆炸伤害</b>（每回合对同一目标限 1 次）。<br>" +
				"在此能力生效的每轮结束时，掷 <b>2d6</b>（自第一轮后每多持续一轮额外多掷 1d6）：若掷出至少两个 1，则此能力立即终止，你的机甲坠穿地面并陷入<b>受损</b>直至下回合结束，且爆发 3 范围内所有地形变为困难地形直至场景结束。",
		},
		description:
			"<p><i>“成功了！它居然真的成功了！我们在录着吗？我们——真录着呢？而且拍下来了？它稳住了？好啊，太好了——操你的，老爸！我他妈就是个天才，它真的成——”</i></p>" +
			"<p>没人知道扎莱夫斯基究竟为何砸下血本设立一个副因果科技研究部门。这个“应用副因果科技工作组”从未发布过任何成品，却吞噬了公司超过 40% 的运营预算。倒闭数十年后，所谓 TR-12/13 原型骨架的图纸意外外泄，瞬间成了全银河业余副因果科技发烧友与阴谋论者梦寐以求的顶级违禁品。</p>",
	},

	// ==================== 12b. SS-12 海沫打印者（TR-12 黄假说变体 · p.48–49） ====================
	{
		id: "mf_wfz_seafoam_printer",
		name: "SS-12 Seafoam Printer",
		zh_name: "SS-12 海沫打印者",
		source: "WA.ZAL",
		variant_of: "mf_wfz_yellow_hypothesis",
		mechtype: ["Striker", "Controller"],
		pdf_page: 48,
		stats: {
			size: 0.5,
			structure: 4,
			stress: 4,
			armor: 3,
			hp: 6,
			evasion: 8,
			edef: 10,
			heatcap: 5,
			repcap: 3,
			sensor_range: 7,
			tech_attack: 2,
			save: 12,
			speed: 5,
			sp: 6,
		},
		mounts: ["Heavy", "Main/Aux"],
		traits: [
			{
				name: "快进快出，日落前回家",
				description: "每轮一次，作为快速动作，如果你正站在被 TURF 纳米群覆盖的空间中，海沫打印者可以改为移动至你感应范围内另一处被 TURF 纳米群覆盖的空闲空间。无论移动距离多远，此举都会耗尽你本回合的全部移动力，且即便你处于固定状态下也可使用。",
				actions: [
					{ name: "快进快出，日落前回家", activation: "Quick", frequency: "1/round", detail: "站在被 TURF 纳米群覆盖的空间中时，移动至感应内另一处被 TURF 纳米群覆盖的空闲空间（耗尽本回合移动力，固定状态可用）。" },
				],
			},
			{
				name: "等等，门哪儿去了",
				description: "站在被 TURF 纳米群覆盖的空间中时，你可以消耗一个快速动作让海沫打印者融入其中，持续至你的下个回合结束：陷入受扰与固定状态、进入隐形状态，并立即为一把已装备的未装填武器重新装填。你可以消耗一个快速动作提前清除上述状况。",
				actions: [
					{ name: "等等，门哪儿去了", activation: "Quick", detail: "融入 TURF 纳米群（持续至下回合结束或用快速动作提前解除）：陷入受扰与固定、进入隐形，并立即装填一把未装填武器。" },
				],
			},
		],
		core_system: {
			name: "TURF 纳米储罐",
			efficient: true,
			description: ">//通讯已接入\n听好了小子，给我竖起耳朵听清楚，我们时间不多了。你根本不知道自己正在招惹什么东西，而且我向你保证，我也不知道。那些玩意儿会让你看到连“地方”都算不上的所在。那段天籁般的旋律……千万别往里看，冒这个险绝对不值。",
			passive_name: "TURF 纳米裂隙",
			passive_effect: "获得<b>TURF 纳米裂隙</b>快速动作。",
			passive_actions: [
				{
					name: "TURF 纳米裂隙",
					activation: "Quick",
					frequency: "1/round",
					range: [{ type: "Blast", val: 1 }],
					detail:
						"选择感应范围内的一个空间，以 TURF 纳米群覆盖该处<b>溅射 1</b> 区域（不可重叠，持续至场景结束），创建时选择一种伤害类型。每轮首次移入或在其内开始回合的角色须做对应豁免（通过则伤害/热度减半且无附带效果）：<br>" +
						"• <b>动能：</b>机体豁免；失败受 4 点 AP 动能伤害并陷入<b>离散</b>。<br>" +
						"• <b>爆炸：</b>豁免（原版漏注豁免属性）；失败受 4 点爆炸伤害并陷入<b>受损</b>。<br>" +
						"• <b>能量：</b>工程豁免；失败受 4 点能量伤害并陷入<b>缓慢</b>。<br>" +
						"• <b>热度：</b>系统豁免；失败受 2 点热度并朝自选方向非自愿移动 3 格。<br>" +
						"你免疫 TURF 裂隙效果，但回合结束站在其中会承受 1 点热度。",
				},
			],
			active_name: ">///谁他妈把系绳剪断了？！",
			activation: "Protocol",
			active_effect: "立即移动至任意被 TURF 纳米群覆盖的空闲空间。<br>本核心系统具备<b>高效</b>特性，每次使用后的场景结束时都会恢复 1 点核心能量。",
		},
		description:
			"<p>TR-12/13 型号的发现，一举解决了专为元密库科考设计的防护外骨骼所面临的最大难题——即稳定自身周边环境的能力。SS-12 依靠储存在背部巨大透明储罐中的流体状 TURF（跨空间超微裂隙探寻者）纳米群实现这一点；驾驶员们普遍报告脑海里会隐约回荡着一首含糊失真的曲子。（社区变体作者：Idenhou）</p>",
	},
];

const weapons = [
	// ---- TR-8A 黑日内建核心武器 ----
	{
		id: "mw_wfz_pulsar_energy_projector",
		name: "Pulsar-Class Energy Projector",
		zh_name: "脉冲星级能量投射器",
		mount: "Main",
		type: "CQB",
		sp: 0,
		range: [{ type: "Range", val: 5 }, { type: "Threat", val: 3 }],
		damage: [{ type: "Energy", val: "2" }],
		tags: [],
		effect: "你骨架上每有一个已被摧毁的系统，该武器便获得 <b>+2 额外伤害</b>。你骨架上每有一个已无剩余充能的受限系统或武器，该武器便获得 <b>+1 射程</b>。",
		description: "{过来看看我们携手能掀起何等辉煌的浩劫吧，我的朋友。}",
	},
	// ---- TR-8 黑使节牌照武器 ----
	{
		id: "mw_wfz_szabla_electrolaser",
		name: "Szabla Electrolaser",
		zh_name: "沙布拉电激光器",
		source: "WA.ZAL",
		license: "TR-8 Black Ambassador",
		license_id: "mf_wfz_black_ambassador",
		license_level: 2,
		mount: "Main",
		type: "CQB",
		sp: 0,
		range: [{ type: "Range", val: 5 }, { type: "Threat", val: 3 }],
		damage: [{ type: "Energy", val: "1d6" }, { type: "Burn", val: "2" }],
		tags: [{ id: "tg_limited", val: 4 }],
		effect: "该武器可在无充能时使用。当你如此使用时，它失去其燃烧伤害，且无法从其他系统或天赋获得任何额外伤害。",
		profiles: [
			{
				name: "充能形态",
				range: [{ type: "Range", val: 5 }, { type: "Threat", val: 3 }],
				damage: [{ type: "Energy", val: "1d6" }, { type: "Burn", val: "2" }],
				tags: [{ id: "tg_limited", val: 4 }],
			},
			{
				name: "无充能形态",
				range: [{ type: "Range", val: 5 }, { type: "Threat", val: 3 }],
				damage: [{ type: "Energy", val: "1d6" }],
				tags: [],
				effect: "无法从其他系统或天赋获得任何额外伤害。",
			},
		],
		description: "沙布拉系统原本旨在打造一款中程支援武器，但其飘忽不定的功耗与灾难性的热晕效应迫使它被仓促改作他用。",
	},
	{
		id: "mw_wfz_flammenshwert_arc_discharger",
		name: "Flammenshwert Arc Discharger",
		zh_name: "焰剑电弧放电器",
		source: "WA.ZAL",
		license: "TR-8 Black Ambassador",
		license_id: "mf_wfz_black_ambassador",
		license_level: 3,
		mount: "Superheavy",
		type: "CQB",
		sp: 2,
		range: [{ type: "Range", val: 3 }, { type: "Threat", val: 3 }],
		damage: [{ type: "Energy", val: "5d6" }],
		tags: [{ id: "tg_limited", val: 3 }, { id: "tg_heat_self", val: 2 }],
		effect: "当该武器的受限充能耗尽时，你可以选择以一个<b>自由动作</b>立即将其替换为任意你拥有对应牌照、且与你装配此武器所用非重型挂载点兼容的非超重型武器，并额外加装另一个你拥有对应牌照且消耗不超过 2 SP 的系统。此变更持续至本次任务结束。",
		description: "“焰剑”计划旨在研发一套紧凑型电磁力场系统。结果败得一塌糊涂。",
	},
	// ---- TR-10 靛梦牌照武器 ----
	{
		id: "mw_wfz_nkm_autocannon",
		name: "NKM Autocannon",
		zh_name: "NKM 机炮",
		source: "WA.ZAL",
		license: "TR-10 Indigo Dream",
		license_id: "mf_wfz_indigo_dream",
		license_level: 1,
		mount: "Main",
		type: "Cannon",
		sp: 0,
		range: [{ type: "Range", val: 12 }],
		damage: [{ type: "Kinetic", val: "1d3+4" }],
		tags: [{ id: "tg_accurate" }, { id: "tg_loading" }],
		on_hit: "选择一名角色或一处地形，其须与本武器命中的首个目标邻接。该目标受到 <b>3 点动能伤害</b>。",
		on_crit: "你的目标陷入<b>离散</b>状态，直至其下个回合结束。",
		description: "尽管射速缓慢且炮口初速偏低，扎氏兵工 NKM 发射的超大口径重型软尖弹药却能稳稳地对哪怕是重型骨架造成严重的结构破坏。",
	},
	// ---- TR-11 翡翠快帆牌照武器 ----
	{
		id: "mw_wfz_klatte_device",
		name: "Klatte Device",
		zh_name: "克拉特装置",
		source: "WA.ZAL",
		license: "TR-11 Jade Clipper",
		license_id: "mf_wfz_jade_clipper",
		license_level: 2,
		mount: "Main",
		type: "CQB",
		sp: 0,
		range: [{ type: "Line", val: 3 }, { type: "Threat", val: 2 }],
		damage: [{ type: "Kinetic", val: "1d6+1" }],
		tags: [],
		on_hit: "在你的每个回合中，当你首次使用本武器命中一名角色时，你可以作为<b>自由动作</b>承受 <b>1 点热度</b>，朝目标方向移动至多 3 格（无视交战与反应）；若你在与目标邻接处结束此次移动，则可以立即对其执行<b>擒拿</b>。",
		description: "这件将防暴枪与改装聚合物喷射器揉为一体的古怪玩意儿，能够喷射出高密度粘合丝束，并借助滤光紫外线使其瞬间固化。",
	},
	// ---- TR-12 黄假说牌照武器 ----
	{
		id: "mw_wfz_blinkspace_chain_rotor",
		name: "Blinkspace Chain Rotor",
		zh_name: "瞬闪空间链式转子",
		source: "WA.ZAL",
		license: "TR-12 Yellow Hypothesis",
		license_id: "mf_wfz_yellow_hypothesis",
		license_level: 1,
		mount: "Main",
		type: "Launcher",
		types: ["Launcher", "Melee"],
		sp: 0,
		range: [{ type: "Range", val: 8 }, { type: "Threat", val: 2 }],
		damage: [{ type: "Energy", val: "1d6" }],
		tags: [{ id: "tg_unique" }, { id: "tg_inaccurate" }],
		effect: "就系统、模块与天赋而言，本武器同时视为<b>主发射器</b>与<b>主近战武器</b>。",
		on_crit: "你可以立即与目标互换位置。此移动视为<b>瞬间移动</b>，对你不会触发交战或反应，但会对你的目标触发交战与反应。",
		description: "“这是一个连接在控制系绳上的受限失稳瞬闪空间孔径，不是什么‘战斗溜溜球’！”",
	},
	{
		id: "mw_wfz_fluxion_bit",
		name: "Fluxion Bit",
		zh_name: "流数浮游单元",
		source: "WA.ZAL",
		license: "TR-12 Yellow Hypothesis",
		license_id: "mf_wfz_yellow_hypothesis",
		license_level: 2,
		mount: "Auxiliary",
		type: "Nexus",
		sp: 0,
		range: [{ type: "Range", val: 12 }],
		damage: [{ type: "Energy", val: "1" }],
		tags: [{ id: "tg_unique" }],
		effect: "使用本武器发动的攻击不受交战减值影响。<b>每回合一次</b>，你可以承受 <b>1 点热度</b>，作为<b>协定</b>使用本武器发动攻击。",
		on_hit: "本回合内，你可以视同自身正占据目标所在空间来结算你的其他任何攻击。使用此能力时，你不视为与该目标处于交战状态。",
		description: "至少在纸面上，F 型浮游单元原本是一套高功率传送武器的归航导引系统。至于该武器理论上能制造出短距瞬闪空间“走廊”这件事，当时只被当成一个亟待修复的烦人故障。",
	},
	{
		id: "mw_wfz_paracausal_form_projector",
		name: "Paracausal Form Projector",
		zh_name: "副因果形态投射器",
		source: "WA.ZAL",
		license: "TR-12 Yellow Hypothesis",
		license_id: "mf_wfz_yellow_hypothesis",
		license_level: 3,
		mount: "Heavy",
		type: "Launcher",
		sp: 2,
		range: [{ type: "Range", val: 8 }, { type: "Blast", val: 1 }],
		damage: [{ type: "Energy", val: "6" }],
		tags: [{ id: "tg_loading" }],
		effect: "本武器产生的溅射区域会持续残留至你的下个回合结束。任何在该区域内结束回合的角色都必须通过一次<b>系统豁免</b>，否则承受本武器一半的伤害并触发其命中效果。你同一时间只能维持一处溅射区域；若在下回合结束前第二次发射，原有区域消失。",
		on_hit:
			"掷 <b>1d6</b>：<br>" +
			"• <b>1：</b>目标陷入<b>受损</b>直至其下个回合结束。<br>" +
			"• <b>2：</b>目标受 2 点能量伤害，且须过<b>敏捷豁免</b>否则被瞬间移动至当前位置射程 3 内你选定的一处空闲空间。<br>" +
			"• <b>3：</b>目标陷入<b>缓慢</b>，且须过<b>工程豁免</b>否则直至下回合结束只能对邻接空间建立视线。<br>" +
			"• <b>4：</b>目标须过<b>机体检定</b>否则承受 4 点燃烧。<br>" +
			"• <b>5：</b>目标陷入<b>伏卧</b>，且须过<b>系统检定</b>否则陷入<b>受扰</b>直至下回合结束。<br>" +
			"• <b>6：</b>目标受到 5 点无法减免的伤害，你承受 2 点热度。",
		description: "“呃，我们终究还是没造出什么‘副因果枪’，但我们倒确实鼓捣出了一些挺有意思的五维形态——只要你把它们甩得够快，它们的表现就会变得非常古怪。”",
	},
];

const systems = [
	// ---- TR-8 黑使节牌照系统（4） ----
	{
		id: "ms_wfz_collapsible_magazine",
		name: "Collapsible Magazine",
		zh_name: "折叠弹匣",
		source: "WA.ZAL",
		license: "TR-8 Black Ambassador",
		license_id: "mf_wfz_black_ambassador",
		license_level: 1,
		type: "System",
		sp: 2,
		tags: [{ id: "tg_unique" }],
		effect: "如果该系统被摧毁，掷 <b>1d3</b>，你获得等同于掷骰结果的充能次数，并可将其分配给你机甲上的受限系统（不得超过各自上限）。",
		actions: [
			{
				name: "折并弹匣",
				activation: "Full",
				frequency: "1/scene",
				detail: "为你机甲上的另一件受限系统或武器赋予 <b>1 次额外充能</b>，不得超过其充能上限。",
			},
		],
		description: "“空的弹药箱基——本上也就等同于间隙装甲，对吧？”",
	},
	{
		id: "ms_wfz_ceramic_microcapacitor",
		name: "Ceramic Microcapacitor",
		zh_name: "陶瓷微电容",
		source: "WA.ZAL",
		license: "TR-8 Black Ambassador",
		license_id: "mf_wfz_black_ambassador",
		license_level: 1,
		type: "System",
		sp: 1,
		tags: [],
		effect: "在你每个回合开始时，选择你机甲上的一件受限系统或武器，并选择能量或热度。直至本回合结束，该系统或武器造成的任何伤害均增加 <b>+1 点</b>所选类型的能量伤害或热度；每次使用它试图造成伤害时，你承受 <b>1 点热度</b>。挂载多个此系统时，伤害加值与自承热度均可叠加。当此系统被摧毁时，可选择爆发 3 内一名敌人，其须过<b>机体豁免</b>否则受 2 点能量伤害与 2 点热度。",
		description: "安全警告：过高时钟频率可能引发震荡性失效状态。建议佩戴护目镜。",
	},
	{
		id: "ms_wfz_magnetic_arc_plating",
		name: "Magnetic Arc Plating",
		zh_name: "磁弧装甲板",
		source: "WA.ZAL",
		license: "TR-8 Black Ambassador",
		license_id: "mf_wfz_black_ambassador",
		license_level: 2,
		type: "System",
		sp: 1,
		tags: [],
		effect: "选择一种伤害类型：直至你本回合结束前，你受到的该类型所有伤害均减少 1 点。挂载多个此系统时，伤害减免可以叠加。当此系统被摧毁时，你获得<b>护盾 4</b>，持续至你下个回合结束。",
		description: "“只要电流强度够高，力场与电激发反应装甲之间的区别就纯属纸上谈兵了。”",
	},
	{
		id: "ms_wfz_vaporizer_engine",
		name: "Vaporizer Engine",
		zh_name: "汽化引擎",
		source: "WA.ZAL",
		license: "TR-8 Black Ambassador",
		license_id: "mf_wfz_black_ambassador",
		license_level: 3,
		type: "System",
		sp: 2,
		tags: [{ id: "tg_unique" }, { id: "tg_reaction" }],
		effect: "当该系统被摧毁时，你可以立即以一次<b>反应</b>进行<b>推进</b>，并在你的下个回合以<b>自由动作</b>再次进行推进（无视反应，但不无视交战）。",
		actions: [
			{
				name: "汽化引擎",
				activation: "Reaction",
				frequency: "1/round",
				trigger: "你消耗一件受限系统或武器的充能并结算其效果后。",
				detail: "承受 1 点不可减免的能量伤害与 1 点热度，移动至多等同于你速度的格数（无视反应，但不无视交战）。",
			},
		],
		description: "“汽化引擎在战术上差不多就相当于在行驶的汽车屁股后面引爆一颗手雷，好让它跑得更快。”",
	},

	// ---- TR-9 绿颂牌照系统（6） ----
	{
		id: "ms_wfz_fence_drones",
		name: "Fence Drones",
		zh_name: "栅栏无人机",
		source: "WA.ZAL",
		license: "TR-9 Green Praise",
		license_id: "mf_wfz_green_praise",
		license_level: 1,
		type: "Drone",
		sp: 2,
		tags: [{ id: "tg_drone" }, { id: "tg_unique" }],
		deployables: [
			{
				name: "栅栏无人机",
				type: "Drone",
				activation: "Quick",
				size: 0.5,
				hp: 5,
				evasion: 10,
				edef: 10,
				detail: "附着于感应与视线内任意物体或表面（同回合可用 2 次，同场景最多同时 4 架）。每架之间自动连出直线；敌人在连线空间结束回合或穿过时受 <b>1 点 AP 能量伤害</b>（每名角色每轮最多受 5 次命中）。",
			},
		],
		description: "“哦，不，那不是字面意义上的栅栏。它既不是实心的也没连成一片——除非你不长眼，一脚踩进了任意两根桩子之间。”",
	},
	{
		id: "ms_wfz_heavy_drone_frames",
		name: "Heavy Drone Frames",
		zh_name: "重型无人机骨架",
		source: "WA.ZAL",
		license: "TR-9 Green Praise",
		license_id: "mf_wfz_green_praise",
		license_level: 1,
		type: "System",
		sp: 2,
		bonuses: [
			{ id: "deployable_armor", val: 2 },
			{ id: "drone_armor", val: 2 },
			{ id: "deployable_evasion", val: 1 },
			{ id: "drone_evasion", val: 1 },
		],
		tags: [{ id: "tg_unique" }],
		effect: "该机甲所制造的所有<b>无人机</b>与<b>可展开物</b>均获得 <b>+2 点装甲</b>，且<b>回避提高 +1 点</b>。",
		description: "闪印无人机武器的普及让“一次性”支援单位成为了常态——但这类平台压根不够结实，扛不住 TR-9 所能制造出的恶劣战场环境。",
	},
	{
		id: "ms_wfz_beam_drones",
		name: "Beam Drones",
		zh_name: "光束无人机",
		source: "WA.ZAL",
		license: "TR-9 Green Praise",
		license_id: "mf_wfz_green_praise",
		license_level: 2,
		type: "Drone",
		sp: 2,
		tags: [{ id: "tg_drone" }, { id: "tg_unique" }],
		deployables: [
			{
				name: "光束无人机",
				type: "Drone",
				activation: "Quick",
				recall: "Quick",
				redeploy: "Quick",
				size: 0.5,
				hp: 5,
				evasion: 10,
				edef: 10,
				detail: "每个回合结束时作为自由动作，场上每架光束无人机可对射程 6 与视线内任意目标攻击一次（+1 命中加值，1 点能量伤害，<b>击退 3</b>）。同场景最多同时部署 3 架。",
			},
		],
		description: "连续波化学激光器通常并不适合用于反机甲作战，因为它们会在目标身上引发过度的热晕效应。",
	},
	{
		id: "ms_wfz_harmonic_inductor",
		name: "Harmonic Inductor",
		zh_name: "谐振电感器",
		source: "WA.ZAL",
		license: "TR-9 Green Praise",
		license_id: "mf_wfz_green_praise",
		license_level: 2,
		type: "Tech",
		sp: 2,
		tags: [{ id: "tg_unique" }, { id: "tg_invade" }],
		actions: [
			{ name: "振荡.bat", activation: "Invade", detail: "目标受到 <b>2 点能量伤害</b>，其当前占据的所有空间外加一格自选邻接空闲空间变为<b>困难地形</b>，持续至本场景结束。" },
			{ name: "空化.bat", activation: "Invade", detail: "当你的目标下一次因<b>危险地形</b>检定失败而即将受到伤害时，其额外受到 <b>5 点爆炸伤害</b>。" },
		],
		description: "“说穿了，一台机甲无非就是根长了腿的巨型音叉罢了。”",
	},
	{
		id: "ms_wfz_mole_miner_turret",
		name: "Mole Miner Turret",
		zh_name: "鼹鼠采矿炮塔",
		source: "WA.ZAL",
		license: "TR-9 Green Praise",
		license_id: "mf_wfz_green_praise",
		license_level: 3,
		type: "Deployable",
		sp: 1,
		tags: [{ id: "tg_deployable" }, { id: "tg_unique" }, { id: "tg_limited", val: 1 }],
		deployables: [
			{
				name: "鼹鼠采矿炮塔",
				type: "Deployable",
				activation: "Quick",
				size: 1,
				hp: 10,
				evasion: 5,
				edef: 10,
				detail: "部署至邻接空闲空间，本回合末待命；不阻碍移动，爆发 2 范围内视为困难地形。每有一座已部署炮塔，你便每轮可额外执行 1 次<b>地底突袭</b>反应。",
			},
		],
		actions: [
			{
				name: "地底突袭",
				activation: "Reaction",
				frequency: "1/round",
				trigger: "处于你的一座鼹鼠采矿炮塔射程 15 范围内的一名敌人进入了危险地形或困难地形区域（无需视线）。",
				detail: "目标受到 <b>4 点动能伤害</b>，且须过<b>机体豁免</b>，否则与其邻接的所有开阔空间变为<b>困难地形</b>直至场景结束。",
			},
		],
		description: "“我们能毫不费力地在群星之间跃迁，却常常忽略了我们武器所漂浮其上的这片泥土与岩石之海。”",
	},
	{
		id: "ms_wfz_seismic_microcharges",
		name: "Seismic Microcharges",
		zh_name: "地震微装药",
		source: "WA.ZAL",
		license: "TR-9 Green Praise",
		license_id: "mf_wfz_green_praise",
		license_level: 3,
		type: "Tech",
		sp: 2,
		tags: [{ id: "tg_unique" }, { id: "tg_quick_action" }],
		actions: [
			{
				name: "地震微装药",
				activation: "Quick",
				detail: "使你所有无人机与可展开物<b>爆发 1</b> 范围内的所有开阔空间变为<b>困难地形</b>，持续至本场景结束。",
			},
		],
		description: "只要按恰当的顺序起爆，哪怕微小的炸药装药也能引发基岩与软土地形的剧烈位移。",
	},

	// ---- TR-10 靛梦牌照系统（4） ----
	{
		id: "ms_wfz_shift_gears",
		name: "Shift Gears",
		zh_name: "换挡",
		source: "WA.ZAL",
		license: "TR-10 Indigo Dream",
		license_id: "mf_wfz_indigo_dream",
		license_level: 1,
		type: "System",
		sp: 2,
		tags: [{ id: "tg_unique" }],
		effect:
			"每当你执行<b>受身</b>或<b>稳住阵脚</b>时，你可以掷 <b>1d6</b>：<br>" +
			"• <b>掷出 5–6：</b>你与所有邻接的盟友视为处于<b>软性掩护</b>中，直至你的下个回合结束。<br>" +
			"• <b>掷出 2–4：</b>你与所有邻接的盟友获得 <b>+1 装甲</b>，直至你的下个回合结束（此效果可使装甲超过 4）。<br>" +
			"• <b>掷出 1：</b>在结算完原动作/反应的效果后，你受到 <b>1 点穿甲（AP）动能伤害与 2 点热度</b>。",
		description: "“身在联盟闯四方 / 远战莫尼斯特忙 / 开上巨型机甲车 / 快找一挡挂上膛。”",
	},
	{
		id: "ms_wfz_road_warrior",
		name: "Road Warrior",
		zh_name: "公路勇士",
		source: "WA.ZAL",
		license: "TR-10 Indigo Dream",
		license_id: "mf_wfz_indigo_dream",
		license_level: 2,
		type: "System",
		sp: 2,
		tags: [{ id: "tg_unique" }],
		effect: "获得<b>V8 拦截者</b>反应。",
		actions: [
			{
				name: "V8 拦截者",
				activation: "Reaction",
				frequency: "1/round",
				trigger: "位于你机甲爆发 3 范围内的敌人对位于你感应范围内的盟友发动攻击。",
				detail: "你移动至与该敌人邻接的最近空间（无视交战，但仍会触发反应），并可立即尝试对其执行<b>冲撞</b>。若冲撞成功，则该敌人的此次攻击失败。",
			},
		],
		description: "那寥寥几台登上竞速赛道的 TR-10 衍生机，既凭借令人咋舌的瞬间爆发力声名远扬，也因壮观惨烈的撞车事故臭名昭著。",
	},
	{
		id: "ms_wfz_torque_convertors",
		name: "Torque Convertors",
		zh_name: "液力变矩器",
		source: "WA.ZAL",
		license: "TR-10 Indigo Dream",
		license_id: "mf_wfz_indigo_dream",
		license_level: 2,
		type: "System",
		sp: 2,
		tags: [{ id: "tg_unique" }],
		effect:
			"当你成功<b>冲撞</b>一个目标时，你造成 <b>1 点爆炸伤害</b>，以及等同于该目标装甲值的额外<b>穿甲（AP）动能伤害</b>。随后你可以掷 <b>1d6</b>：<br>" +
			"• <b>掷出 5–6：</b>作为自由动作立即冲撞另一名与你邻接的目标（持续掷出 5–6 可不断触发，至多等于有效目标数）。<br>" +
			"• <b>掷出 2–4：</b>你获得 <b>+2 装甲</b>，直至你的下个回合结束。<br>" +
			"• <b>掷出 1：</b>你受到 <b>2 点热度</b>并陷入<b>固定</b>状态，直至你的下个回合结束。",
		description: "“管他什么黑蚀蜂群！全速前进！”",
	},
	{
		id: "ms_wfz_stosstaktik",
		name: "Stosstaktik",
		zh_name: "冲击战术",
		source: "WA.ZAL",
		license: "TR-10 Indigo Dream",
		license_id: "mf_wfz_indigo_dream",
		license_level: 3,
		type: "System",
		sp: 2,
		tags: [{ id: "tg_unique" }],
		effect: "当你执行<b>推进</b>时，你无视交战，且可以穿过其他角色占据的空间（但不能停留在其中），并对这些角色造成 <b>2 点穿甲（AP）动能伤害</b>。你每回合只能通过此能力对同一敌方角色造成一次伤害。",
		description: "全模拟骨架的一大好处，就是压根没有那些碍事又让人分心的防碰撞预警系统。",
	},

	// ---- TR-11 翡翠快帆牌照系统（4） ----
	{
		id: "ms_wfz_spineless_construction",
		name: "Spineless Construction",
		zh_name: "无脊结构",
		source: "WA.ZAL",
		license: "TR-11 Jade Clipper",
		license_id: "mf_wfz_jade_clipper",
		license_level: 1,
		type: "System",
		sp: 2,
		tags: [{ id: "tg_unique" }],
		effect: "<b>每轮一次</b>，当你执行<b>推进</b>时，你可以如同敌人占据的空间为空闲空间一般穿过一名或多名敌人，且无视交战与反应（不能在与敌人相同的空间结束移动）。任何以此方式被你穿过的敌人都必须通过一次<b>工程豁免</b>，否则将被朝与你移动方向相反的方向移动 3 格，并陷入<b>伏卧</b>状态。",
		description: "将主要结构件替换为一系列注满非牛顿流体的柔性构件后，哪怕是重型机甲骨架也能以意想不到的方式弯折、扭转与机动。",
	},
	{
		id: "ms_wfz_zischagge_plating",
		name: "Zischägge Plating",
		zh_name: "齐舍格护板",
		source: "WA.ZAL",
		license: "TR-11 Jade Clipper",
		license_id: "mf_wfz_jade_clipper",
		license_level: 2,
		type: "System",
		sp: 2,
		tags: [{ id: "tg_unique" }],
		actions: [
			{
				name: "骤然咬合",
				activation: "Reaction",
				frequency: "1/round",
				trigger: "一名敌人使用近战攻击成功命中了你。",
				detail: "该敌人必须通过一次<b>敏捷豁免</b>。若失败，该敌人陷入<b>固定</b>状态，且在直至其下个回合结束前无法再次使用刚才命中你的那项攻击。",
			},
		],
		description: "层叠式鳞片装甲块在众多机甲骨架上司空见惯，但齐舍格护板借助微型液压机构，将装甲之间的铰链与转轴也化为了武器。",
	},
	{
		id: "ms_wfz_countermeasure_analytics",
		name: "Countermeasure Analytics",
		zh_name: "反制分析系统",
		source: "WA.ZAL",
		license: "TR-11 Jade Clipper",
		license_id: "mf_wfz_jade_clipper",
		license_level: 3,
		type: "System",
		sp: 2,
		tags: [{ id: "tg_unique" }],
		effect: "在每轮开始时，选择你机甲<b>爆发 3</b> 范围内的一名角色。如果该角色在你下个回合开始之前执行了反应，其必须通过一次<b>系统豁免</b>，否则你获得一个与其完全相同的额外反应（如果你原本便能执行该反应则不生效；前提是该反应不依赖于你的机甲所不具备的其他能力或特性）。你可以随心所欲地保留此复制的反应，直至选定新目标并复制新反应或场景结束。",
		description: "TR-11 研发团队选择将这台机甲本就捉襟见肘的大部分算力，全部倾注进一套精密详尽的威胁分析算法之中，使其能够可靠地复刻敌方的规避与反击程序。",
	},
	{
		id: "ms_wfz_concussion_hydraulics",
		name: "Concussion Hydraulics",
		zh_name: "震荡液压",
		source: "WA.ZAL",
		license: "TR-11 Jade Clipper",
		license_id: "mf_wfz_jade_clipper",
		license_level: 3,
		type: "System",
		sp: 1,
		tags: [{ id: "tg_unique" }],
		effect: "每当你主动结束一次<b>擒拿</b>，或因外部效果被迫结束擒拿时，你与你所擒拿的目标各朝相反方向移动 2 格（无视交战与反应）。如果这会导致你的目标移入已被占据的空间，其必须通过一次<b>敏捷豁免</b>，否则陷入<b>伏卧</b>状态并受到 <b>3 点动能伤害</b>。",
		description: "本着“被捉住或擒拿的敌方骨架本身就是一件顺手的权宜武器”这一思路，TR-11 加装了爆燃加速液压撞锤，使其能够以惊人的力道将目标狠狠抛飞出去。",
	},

	// ---- TR-12 黄假说牌照系统（3） ----
	{
		id: "ms_wfz_ablative_teleporter",
		name: "Ablative Teleporter",
		zh_name: "烧蚀传送器",
		source: "WA.ZAL",
		license: "TR-12 Yellow Hypothesis",
		license_id: "mf_wfz_yellow_hypothesis",
		license_level: 1,
		type: "System",
		sp: 3,
		tags: [{ id: "tg_unique" }, { id: "tg_limited", val: 2 }, { id: "tg_heat_self", val: 2 }],
		actions: [
			{
				name: "烧蚀传送器",
				activation: "Quick",
				heat_cost: 2,
				detail: "消耗本系统的 1 次充能，以替代你本回合的移动动作，<b>瞬间移动</b>相当于你<b>速度 + 毅力</b>的格数。位于你抵达位置<b>爆发 1</b> 范围内的所有角色必须通过一次<b>工程检定</b>，否则陷入<b>受损</b>状态直至其下个回合结束。你无法在使用此能力的同一回合执行推进，且无法连续两个回合使用此能力。",
			},
		],
		description: "扎氏兵工的应用副因果科技工作组在战术瞬移领域取得了有限的成功。尽管 TR-12 的瞬闪折叠系统相当可靠，但其骇人的能耗、发热量，以及动不动就把机甲外层装甲炸飞的毛病，着实带来了一点小小的不便。",
	},
	{
		id: "ms_wfz_ideal_romantic_scrapcode",
		name: "Ideal/Romantic Scrapcode",
		zh_name: "唯心/浪漫残码",
		source: "WA.ZAL",
		license: "TR-12 Yellow Hypothesis",
		license_id: "mf_wfz_yellow_hypothesis",
		license_level: 2,
		type: "Tech",
		sp: 2,
		tags: [{ id: "tg_unique" }, { id: "tg_invade" }],
		actions: [
			{
				name: "单子.exe",
				activation: "Invade",
				detail: "掷 <b>1d3</b>：<b>1</b>＝目标下次攻击时须在命中 −4 或承受 3 热度间二选一；<b>2</b>＝目标下次移动时须在速度减半或承受 3 热度间二选一；<b>3</b>＝目标下次启用协定或执行反应时承受 4 热度。",
			},
			{
				name: "幽灵.exe",
				activation: "Invade",
				detail: "掷 <b>1d3</b>：<b>1</b>＝目标下次受到来自你的伤害时同时承受 2 热度；<b>2</b>＝目标下次陷入任意状况时同时承受 2 热度；<b>3</b>＝当目标被摧毁或下次受到结构伤害时，爆发 2 内所有盟友清除 4 热度、所有敌人承受 4 热度。",
			},
		],
		description: "“那些失败的 NHP 算法总得找个地方塞进去吧。”",
	},
	{
		id: "ms_wfz_svejk_nhp",
		name: "Svejk-Class NHP",
		zh_name: "帅克级 NHP",
		source: "WA.ZAL",
		license: "TR-12 Yellow Hypothesis",
		license_id: "mf_wfz_yellow_hypothesis",
		license_level: 3,
		type: "AI",
		sp: 3,
		tags: [{ id: "tg_unique" }, { id: "tg_ai" }],
		effect: "你的机甲获得 <b>AI</b> 标签以及<b>日落痴癫</b>反应。当该 NHP 即将解除桎梏时，掷 1d6：若掷出 4+，该 NHP 会揭露自己一直以来都在幕后暗中操控局势，GM 可借此立即为玩家与敌人双方同时部署其所选定的储备。",
		actions: [
			{
				name: "日落痴癫",
				activation: "Reaction",
				frequency: "1/round",
				trigger: "你的机甲即将因敌人的攻击或科技攻击而受到伤害、热度，或陷入负面状况/状态效果。",
				detail: "你的机甲陷入<b>伏卧</b>状态，但你不承受任何伤害、热度或其他由敌人施加的状况/状态效果。你的机甲失去来自所有来源的 AI 标签，直至你的下个回合结束。",
			},
		],
		description: "“我们如此执迷于创造出绝顶聪明的智能，以至于有时会忘记，愚蠢本身也自有其闪耀之处。”",
	},
];

const mods = [
	// ---- TR-10 靛梦牌照模块（1） ----
	{
		id: "wm_wfz_hesh_rounds",
		name: "HESH Rounds",
		zh_name: "碎甲弹",
		source: "WA.ZAL",
		license: "TR-10 Indigo Dream",
		license_id: "mf_wfz_indigo_dream",
		license_level: 3,
		sp: 2,
		allowed_types: ["Rifle", "Cannon", "Launcher", "CQB", "Nexus"],
		restricted_types: ["Melee"],
		allowed_damage_types: ["Kinetic"],
		tags: [{ id: "tg_mod" }, { id: "tg_unique" }],
		effect: "选择一把造成<b>动能伤害</b>的<b>远程</b>武器。<br><b>命中时：</b>该武器造成等同于目标装甲值的额外<b>热度</b>。",
		description: "“铅芯高爆碎甲弹！毫无弱点！”",
	},
	// ---- TR-11 翡翠快帆牌照模块（1） ----
	{
		id: "wm_wfz_sawn_off",
		name: "Sawn-Off",
		zh_name: "锯短枪管",
		source: "WA.ZAL",
		license: "TR-11 Jade Clipper",
		license_id: "mf_wfz_jade_clipper",
		license_level: 1,
		sp: 1,
		allowed_types: ["Cannon", "Launcher", "Rifle"],
		allowed_sizes: ["Main", "Auxiliary"],
		added_tags: [{ id: "tg_overkill" }],
		min_threat: 3,
		half_range: true,
		tags: [{ id: "tg_mod" }, { id: "tg_unique" }],
		effect: "选择一件<b>主或副型大炮、发射器或步枪</b>：本武器获得<b>威胁 3</b> 与<b>杀绝</b>标签，且<b>射程减半</b>。",
		description: "把武器的大半截枪管锯掉很少真能提升火力，但它看起来他妈的确实够酷。",
	},
];

module.exports = { frames, weapons, systems, mods };
