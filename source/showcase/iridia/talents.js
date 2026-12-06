"use strict";

// 《伊瑞迪亚实地指南 1.7.1》4 项驾驶员天赋（12 阶，含符文施法者内建符文集 I–III）

const talents = [
	{
		"id": "mofft_devout",
		"name": "Devout",
		"zh_name": "虔信者",
		"pdf_page": 4,
		"description": "你心中怀揣着一份真挚的信念——它或许指向至高神明，或许只是对你挚友们毫不动摇的信赖。无论如何，命运似乎总偏向于你。也许真有冥冥存在在注视着你，也许空气中真的弥漫着一丝魔法——又或许，你之所以成功，只因你深信自己绝无可能失败。",
		"note": "",
		"ranks": [
			{
				"rank": 1,
				"name": "Fervent Belief",
				"zh_name": "炽热信仰",
				"html": "<p>获得 <b>3 枚虔诚标记（Devotion Tokens）</b>。<b>1/轮</b>，你可以使用<b>唤起虔诚（Invoke Devotion）</b>自由动作消耗 1 枚标记，对视线内的一名盟友施展一项祈愿。</p><p>若在<b>休息（Rest）</b>期间你剩余的虔诚标记不超过 1 枚，你可以回复 1 枚虔诚标记；执行<b>全面维修（Full Repair）</b>时回复全部虔诚标记。</p>",
				"extras": [
					{
						"kind": "action",
						"name": "唤起虔诚",
						"en": "Invoke Devotion",
						"meta": "自由动作",
						"detail": "<p><b>1/回合</b>，在你的回合中作为<b>自由动作</b>，你可以消耗 1 枚虔诚标记，对视线内的一名盟友施展以下祈愿之一：</p><ul><li><b>守护祈愿（Invocation of Protection）</b>：目标获得 <b>4 护盾（Overshield）</b>。</li><li><b>治愈祈愿（Invocation of Healing）</b>：目标清除以下并非由自身造成的异常之一：<b>固定（Immobilized）</b>、<b>受损（Impaired）</b>、<b>受扰（Jammed）</b>、<b>锁定（Lock On）</b>或<b>缓慢（Slowed）</b>。</li><li><b>自由祈愿（Invocation of Freedom）</b>：在目标的下个回合期间，其<b>标准移动</b>不会触发反应。</li></ul>"
					}
				]
			},
			{
				"rank": 2,
				"name": "Boundless Spirit",
				"zh_name": "无垠灵性",
				"html": "<p>你的初始虔诚标记增至 <b>5 枚</b>（取代原本的 3 枚）。你可以在施展祈愿时消耗 <b>2 枚</b>标记（而非 1 枚）以获得强化效果。注意，你每轮仍限施展一次祈愿。</p>",
				"extras": [
					{
						"kind": "action",
						"name": "唤起强化虔诚",
						"en": "Invoke Enhanced Devotion",
						"meta": "自由动作",
						"detail": "<p><b>1/回合</b>，在你的回合中作为<b>自由动作</b>，你可以消耗 2 枚虔诚标记，对视线内的一名盟友施展以下强化祈愿之一：</p><ul><li><b>守护祈愿</b>：目标获得 <b>4 护盾（Overshield）</b>，且获得对所有伤害的<b>抗性（Resistance）</b>，持续至其下个回合开始。</li><li><b>治愈祈愿</b>：目标清除一项并非由自身造成的<b>固定</b>、<b>受损</b>、<b>受扰</b>、<b>锁定</b>或<b>缓慢</b>异常，并再清除第二项异常（第二项亦可从<b>离散（Shredded）</b>或<b>晕眩（Stunned）</b>中选择）。</li><li><b>自由祈愿</b>：在目标的下个回合期间，其<b>标准移动</b>不触发反应，且该次标准移动视为<b>飞行（Flying）</b>。若目标在此次移动结束时未能着陆且原本无法飞行，则立刻坠落。</li></ul>"
					}
				]
			},
			{
				"rank": 3,
				"name": "Eternal Confidence",
				"zh_name": "永恒笃信",
				"html": "<p>你的初始虔诚标记增至 <b>6 枚</b>（取代原本的 5 枚）。<b>1/场景</b>，当一名盟友承受<b>结构伤害</b>或<b>压力伤害</b>时，你可以作为<b>反应</b>对其施展一项 1 级祈愿，无需消耗任何虔诚标记；若你额外消耗 1 枚虔诚标记，则可改为对其施加对应的 2 级强化效果。</p><p>每场景中你首次承受<b>结构伤害</b>或<b>压力伤害</b>时，你获得 <b>1 枚虔诚标记</b>（此举可使标记数超过你的初始上限）。</p>",
				"extras": []
			}
		]
	},
	{
		"id": "mofft_runecaster",
		"name": "Runecaster",
		"zh_name": "符文施法者",
		"pdf_page": 4,
		"description": "整片超凡界域正横亘于人类感知之外，仅隔毫厘。在绝大多数人手中，它不过是一柄威力巨大却笨重难驭的大锤；但另一些人却学会了将以太界域细细切分，将那股力量化作一座包罗万象的工具箱。",
		"note": "",
		"ranks": [
			{
				"rank": 1,
				"name": "Runic Channeling",
				"zh_name": "符文引导",
				"html": "<p>你构筑了数条军团空间导管来强化你的黑客入侵。获得<b>符文集（Rune Collection）</b>内建系统（0 SP，受限 6，1/回合）。</p><p><b>1/回合</b>，当你使用一项具有目标的<b>科技动作</b>时，你可以消耗对应次数为该动作附加以下效果之一（若你执行完整科技以施展两项快速科技选项，此效果仅作用于其中一项快速科技）：</p><ul><li><b>穿刺（Piercing，1 次）</b>：该动作可以指定<b>生物（Biological）</b>角色为目标；此外，若该动作属于<b>科技攻击</b>，则最终攻击掷骰绝不受<b>难度（Difficulty）</b>影响。</li><li><b>显形（Revealing，1 次）</b>：一名目标直到其下个回合开始前无法受益于<b>掩护（Cover）</b>。</li><li><b>强力（Forceful，1 次）</b>：将一名目标朝你直线拉近 <b>1 格</b>。</li></ul>",
				"extras": [
					{
						"kind": "integrated",
						"name": "符文集 I",
						"en": "Rune Collection I",
						"meta": "0 SP，受限（6），1/回合",
						"detail": "<p><b>1/回合</b>，使用带目标的<b>科技动作</b>时消耗次数附加一项效果：穿刺（1 次）、显形（1 次）或强力（1 次）。详情见天赋「符文施法者」。</p>"
					}
				]
			},
			{
				"rank": 2,
				"name": "Augmented Collection",
				"zh_name": "增幅符文集",
				"html": "<p>你的<b>符文集</b>解锁新的符文种类，每项消耗 <b>2 次</b>（而非 1 次）：</p><ul><li><b>百发百中（Unerring，2 次）</b>：该动作无需视线，且无视<b>隐形（Invisible）</b>与<b>匿迹（Hidden）</b>。</li><li><b>凋零（Withering，2 次）</b>：一名目标陷入<b>受损（Impaired）</b>，持续至其下个回合结束。</li><li><b>失向（Disorienting，2 次）</b>：一名目标直到其下个回合结束前无法执行<b>反应</b>。</li></ul>",
				"extras": [
					{
						"kind": "integrated",
						"name": "符文集 II",
						"en": "Rune Collection II",
						"meta": "0 SP，受限（6），1/回合",
						"detail": "<p><b>1/回合</b>，使用带目标的<b>科技动作</b>时消耗次数附加一项效果：穿刺（1 次）、显形（1 次）、强力（1 次）、百发百中（2 次）、凋零（2 次）或失向（2 次）。详情见天赋「符文施法者」。</p>"
					}
				]
			},
			{
				"rank": 3,
				"name": "Regenerative Power",
				"zh_name": "再生魔力",
				"html": "<p>每场景中，你首次使用每一项不同的<b>快速科技（Quick Tech）</b>或<b>完整科技（Full Tech）</b>选项时，获得 <b>1 枚魔力标记（Power Token）</b>。用于此目的时，每项<b>入侵（Invade）</b>选项均视为独立的快速科技。</p><p>每当你集齐 <b>3 枚魔力标记</b>时，将其清零，随后你的<b>符文集</b>回复 <b>X 次</b>使用次数（X 等于本场景中你清零魔力标记的累计次数）。所有魔力标记在场景结束时消失。</p>",
				"extras": [
					{
						"kind": "integrated",
						"name": "符文集 III",
						"en": "Rune Collection III",
						"meta": "0 SP，受限（6），1/回合",
						"detail": "<p><b>1/回合</b>，使用带目标的<b>科技动作</b>时消耗次数附加一项效果（同符文集 II），且配合「再生魔力」可通过魔力标记回复使用次数。详情见天赋「符文施法者」。</p>"
					}
				]
			}
		]
	},
	{
		"id": "mofft_silver_centurion",
		"name": "Silver Centurion",
		"zh_name": "白银百夫长",
		"pdf_page": 5,
		"description": "许多人惧怕失控脱缰的力量。他们口口声声谈论风险，谈论吞噬万物的白银狂潮。但你比他们更明白：这股力量完全可以被驯服、掌控、引导——锻造成听命于你的钢铁军团。",
		"note": "此天赋与核心天赋「百手巨人（Centimane）」互斥。",
		"ranks": [
			{
				"rank": 1,
				"name": "Burning Swarm",
				"zh_name": "炽燃虫群",
				"html": "<p>你的<b>巢房（Nexus）</b>武器在攻击处于<b>超温危域（Danger Zone）</b>或<b>暴露（Exposed）</b>状态的角色时获得 <b>+1 准度</b>。</p><p><i>（此天赋与百手巨人互斥。）</i></p>",
				"extras": []
			},
			{
				"rank": 2,
				"name": "Devouring Legion",
				"zh_name": "吞噬军团",
				"html": "<p><b>1/轮</b>，当你使用<b>巢房</b>武器命中一名角色时，在掷完所有伤害骰之后（包括<b>杀绝（Overkill）</b>与<b>会心一击</b>），选择以下效果之一：</p><ul><li>重掷其中一枚伤害骰，任选两次结果之一生效（新结果仅影响触发该效果的角色）；</li><li>触发该效果的角色在你的下个回合开始前进行的下一次<b>检定</b>或<b>豁免</b>承受 <b>+1 难度</b>。</li></ul><p><i>（此天赋与百手巨人互斥。）</i></p>",
				"extras": []
			},
			{
				"rank": 3,
				"name": "Wrathful Tide",
				"zh_name": "狂怒浪潮",
				"html": "<p>每当你承受<b>结构伤害</b>或<b>压力伤害</b>时，你下一次使用<b>巢房</b>武器发动的攻击掷骰会将该武器的基础伤害全部转化为<b>燃烧（Burn）</b>。若该武器原本便造成任意点数<b>燃烧</b>，则此攻击命中时还可无视频率限制触发一次<b>吞噬军团（Devouring Legion）</b>（此举可允许吞噬军团在同一次攻击中触发两次）。</p><p><i>（此天赋与百手巨人互斥。）</i></p>",
				"extras": []
			}
		]
	},
	{
		"id": "mofft_ward_shaper",
		"name": "Ward Shaper",
		"zh_name": "结界塑形师",
		"pdf_page": 5,
		"description": "世上总有人梦想和平，却仍不得不以战止战。你正是将自身技艺——或许是科技，或许不止于科技——倾注于守护挚爱之人的护道者。无论你引动力量庇护盟友，还是将怀揣恶意者封禁阻隔，他们都再无所惧。",
		"note": "",
		"ranks": [
			{
				"rank": 1,
				"name": "Enhanced Generators",
				"zh_name": "强化发生器",
				"html": "<p>你所有带有<b>盾牌（Shield）</b>标签的系统在激活其动作或触发其反应时获得 <b>+5 射程</b>（但不影响延后触发的非反应效果），生成的任意<b>线形（Line）</b>长度可 <b>+2</b>，生成的任意<b>溅射（Blast）</b>或<b>爆发（Burst）</b>范围可 <b>+1</b>。此外，在涉及带有<b>盾牌</b>标签的系统时，你的<b>感应（Sensors）</b>视为 <b>+5</b>。</p>",
				"extras": []
			},
			{
				"rank": 2,
				"name": "Overload Shielding",
				"zh_name": "过载盾幕",
				"html": "<p><b>1/场景</b>，当<b>射程 10</b>内的一名盟友角色被一次攻击命中时，你可以主动摧毁自己机甲上一项有效的<b>盾牌（Shield）</b>标签系统，在该次攻击结算前赋予该盟友对此次攻击全部伤害与<b>热度</b>的<b>抗性（Resistance）</b>，以及 <b>2+毅力 护盾（Overshield）</b>。以此方式被摧毁的盾牌系统在<b>休息（Rest）</b>期间无需消耗<b>维修点数（Repairs）</b>即可修复。</p>",
				"extras": [
					{
						"kind": "action",
						"name": "过载盾幕",
						"en": "Overload Shield",
						"meta": "自由动作",
						"detail": "<p><b>1/场景</b>，当<b>射程 10</b>内的一名盟友角色被攻击命中时，摧毁一项有效<b>盾牌</b>系统，在攻击结算前赋予目标对该攻击所有伤害与热度的<b>抗性</b>及 <b>2+毅力 护盾</b>。</p>"
					}
				]
			},
			{
				"rank": 3,
				"name": "Containment Aegis",
				"zh_name": "收容圣盾",
				"html": "<p>你获得一枚<b>圣盾骰（Aegis Die）</b>，以一枚 d6 计数，起始点数为 <b>1</b>。<b>1/轮</b>，当你激活或使用由<b>盾牌（Shield）</b>标签系统赋予的反应，或使用<b>过载盾幕</b>摧毁一项系统时，你可以将圣盾骰点数 <b>+1</b>（最高 <b>6</b>）。</p><p>当圣盾骰达到 <b>6</b> 时，你可以将其重置为 <b>1</b>，并作为<b>自由动作</b>选择<b>射程 10</b>内的一名角色，将其移出战场直至其下个回合结束。随后该角色重返其消失前的原空间，或由其选择尽可能靠近原位置的空闲空间。圣盾骰点数在场景之间保留，但在<b>全面维修（Full Repair）</b>时重置为 1。</p>",
				"extras": [
					{
						"kind": "action",
						"name": "激活收容圣盾",
						"en": "Activate Containment Aegis",
						"meta": "自由动作",
						"detail": "<p>仅可在圣盾骰为 6 时使用。将圣盾骰重置为 1，作为<b>自由动作</b>将<b>射程 10</b>内的一名角色移出战场直至其下个回合结束，随后其返回原空间或尽可能靠近的空闲空间。</p>"
					}
				]
			}
		]
	}
];

module.exports = { talents };
