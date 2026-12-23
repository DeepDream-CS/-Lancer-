"use strict";
// 《阈限空间实地指南：玩家资料》（Field Guide: Liminal Space 中文版）— 覆灭集团（DFG）
// 包含 1 家制造商、6 项核心奖励、11 台骨架、20 件武器、26 个系统、4 个武器改装。

module.exports = {
	"manufacturer": {
		"id": "DFG",
		"name": "覆灭集团",
		"en_name": "Downfall Group",
		"color": "#c44d58",
		"quote": "前瞻思维（Thinking Forward）",
		"description": "告诉别人一件事，其固有的危险在于：他们真的会相信你。IPS-N 旗下那个被称为“覆灭（DOWNFALL）”的阴暗叛离型子公司，在纸面上有着相当平淡的起点——官方记载它的职能是预测性投资、先发制人的军事干预、企业间谍活动与经济破坏。然而，覆灭集团精神上的真正起点，却源自一句简单的话语：“我们赞同并支持信天翁（Albatross）的使命。”\n相信一件事，其固有的危险在于：你真的会依此信念付诸行动。\n覆灭集团与母公司内部文化之间如今横亘的深深鸿沟，始于数据中的趋势。某星系人权一旦成功确立，竞争对手的商机便随之截断；信天翁的干预揭露了不道德的人体实验；殖民地因追求更快产出而采取鲁莽捷径，最终在尚未来得及稳固前轰然崩溃。IPS-N 一手高调宣扬支持人道主义行动，另一只手却像其余巨头同行一样沾满鲜血与黄金。幻灭催生了行动，覆灭集团的使命也极其非正式地发生了偏移：从服务母公司，转向针对一切侵犯人权之举——乃至更广泛而言，针对那些为权贵利益而蓄意维持银河混乱的势力——展开大规模行动。\n覆灭集团高层当前的理念，将企业国（corpro-states）视为人类和平与繁荣的最大敌人，并将“摧毁企业国”与“维护联盟（Union）”依次列为首要目标，以履行其人道主义誓言。现实却极少如闪电突袭伸张正义般干脆利落；覆灭集团依赖从 IPS-N 窃取的资源与特权情报才能维持运转，也高度仰仗行动的隐秘性以求自保。每次打击都必须以最低风险与最少资源换取最大成效；尽管覆灭集团唾弃“利润高于人命”的企业文化，但它终究脱胎于这种文化。在紧要关头，覆灭集团有时为了给未来的行动铺路，会选择将大业置于它表面上试图救助的活生生民众之上——这无情地考验着旗下驾驶员的忠诚。\n覆灭集团的“罪人（Sinner）”模式组几乎完全由自家特工或其资助的起义军投入实战，其技术源于 IPS-N 档案库中尘封的废弃研究，并融合了间谍行动窃取来的规格书与设计图，同时深受荷鲁斯模式组运作成功的启发。大多数机型都费尽心思伪装成更标准化的底盘（通常是 IPS-N 制式），迄今仅有的几次行动保密疏漏也被敷衍为“原型机测试”。即便如此，覆灭集团被正式曝光终究只是时间问题，届时他们必须采取行动以确保自身存续。为此，部分精挑细选的佣兵组织——尤其是信天翁——已获得有限授权，为覆灭集团步入公众视野铺路。他们沉静而耐心地编织着人脉、承包商与资源网络，一点点将其从上交给 IPS-N 的报告中剥离，为自己的使命织就一件崭新的斗篷：护卫联盟，为人类带来荣耀。\n穆宁（MUNIN）：目标公司过去四年在该审查航线上的承运率下降了 12%，照此速度再过十年便无法在该星域维持运营，届时当地四颗行星将转向内部资源，本地奴隶贩子也将失去星际销路。\n费利克斯（FELIX）：很好。还有问题吗？\n奥斯卡（OSCAR）：你清楚我们正在破坏自家母公司的航运吧？\n费利克斯（FELIX）：当然，他们当初就不该对此睁一只眼闭一只眼。批准向该星域的一两支海盗团出售“罪人”机甲——挑那些专盯跨星企业的。这样应该能加快进程。\n——覆灭集团领袖费利克斯·雷纳德（Felix Reynard）与其个人 NHP 碎片“穆宁（MUNIN）”及高级主管的筹划会议记录\n在各大企业国之中，IPS-N 一向享有最佳声誉。毕竟，他们资助并武装了信天翁，保卫星际航线，几乎从不失手地将物资送抵目的地，并坚决反对一切形式的海盗行径。但大多数人不知道——或者无法接受——的是，坐拥如此庞大的权势却仍能维持这般名声，背后离不开海量冷酷无情的暗箱交易。覆灭集团正是为此而生。\n整件事最初只是北极星（Northstar）一侧众多行动线中的一条，旨在识别脆弱的竞争对手以实施定向收购与低价倾销。覆灭集团原本是一家子公司，动用 IPS-N 的资源并接受其总体方向指导，但与其他部门并无紧密联系。他们围绕公开信息与行业趋势开展对手调研，整理已知的运营成本与利润率；必要时，他们会收买、窃取或勒索以获取所需数据。最终，他们的预测精准到足以让这个部门一直在幕后持续运转。一名身穿西装、手提公文包的 DFG 特工出现在恰当的位置，所造成的破坏往往胜过一整支突击小队。\n然而最终，费利克斯·雷纳德（Felix Reynard）成为了这个集团的领导者。身为一名勤勉而富有才华的分析师，他很早就看清了团队的日常任务究竟会导致什么后果：变相奴役、星球毁灭、冷酷的政治强权博弈，乃至更恶劣的暴行，正经由他昔日仰望之人促成。当他终于晋升至足以付诸行动的高位时，他主导了一项针对自家母公司的分析，以直白无误的数据向同事们揭示了真相：组织规模越庞大，其对联盟社会——乃至整个人类——构成的威胁就越大。两者之间几乎呈一对一的绝对正相关，而某家跨星航运超级巨头自然也不例外。\n在明面上，这份研究是为了摸清 IPS-N 自身的弱点以便按需防卫。在暗地里，费利克斯借此将同僚拉拢到自己一边，将不愿配合者逐一轮换出局，最终通过一场与历史上成千上万次高层洗牌毫无二致的企业政变，将集团旧领导层清出权力中心。集团照常履行职责，其新的分析模式在外人看来不过是一位野心勃勃的新领袖带来的风格变化。他们开始更加犀利地审视最大的竞争对手，搜寻弱点并提出此前从未敢于建议的强硬手段。毕竟，任何能够削弱不止一家巨头企业资源的打击，在所有层面上都是一场胜利。\n作为副产品，集团突然发现自己坐拥海量原本用于经济分析的技术情报，还因同样缘由养着不止一支机甲工程团队——他们原本负责拼装已知与理论骨架以推演产量和用途。当你手里攒齐了各大巨头王牌主力机甲的零碎资料，又恰好拥有把它们拼合在一起的人才时，你会做什么？你会造出属于自己的机甲。由此诞生了“罪人（Sinners）”——一系列脱胎于窃取技术规格与逆向观测成果的机甲骨架。效仿荷鲁斯模式组在隐藏身份方面的成功经验，覆灭集团也走上了同一条路。这使得他们的机甲常常能在并不算多隐秘的场合安然脱身，因为目击者多半只看到了他们以为会看到的东西，便径直走开了。\n他们的日常运营表面上也一切如常，只是提交的建议方案发生了极其微妙的偏移：执行成本稍微贵了那么一点，对其他企业国的打击稍微狠了那么一点，在昔日强化影响力的地方悄悄削弱它，同时在账目之外悄悄产生未被上报的意外收益。最大的赢家不再是 IPS-N，而是覆灭集团与联盟。纸面记录对此从未显露半点端倪。虽然仍有生命被碾碎，但数量比从前少得多，而新的目标赋予了这些牺牲远为厚重的意义。数据不会撒谎。\n归根结底，费利克斯清楚，率领团队脱离这个依附了数百年的母公司的时刻正迅速逼近。他不希望自己一旦身死或遭撤换，迄今为止的一切成果就付诸东流、重回旧路，因此他打算在尽可能拖延时间之后，以一场公开决裂彻底锁死这条道路。到了那一天，银河中几乎每一家大型跨星企业国都将把覆灭集团视为眼中钉。为此，他正极其缓慢地巩固自己的盟友与资源网络。他的机甲陆续出现在信天翁、自由斗士、讲道义的海盗、小型航运商，以及上百个出人意料的角落（有时连同覆灭集团的驾驶员一起），感激集团存在的关系网正悄然蔓延。他所需要的，只是一个新家园和一点时间——而这两样，都不容易求得。"
	},
	"core_bonuses": [
		{
			"id": "cb_ls_additional_device_rails",
			"name": "Additional Device Rails",
			"zh_name": "附加设备导轨",
			"source": "DFG",
			"description": "有时一件武器需要针对特定用途进行深度定制，甚至改到连原本的模样都几乎辨认不出来。",
			"effect": "获得 +1 SP。在一次全面维修（Full Repair）期间，选择你机甲上的一件武器。该武器可以额外安装一个改装（Mod）（你仍须正常支付每项改装的费用，且任意一件武器上同一种改装至多只能安装一个）。你不能将此奖励应用于不可改装的武器。",
			"html": "<p><i>有时一件武器需要针对特定用途进行深度定制，甚至改到连原本的模样都几乎辨认不出来。</i></p><p>获得 <b>+1 SP</b>。在一次<b>全面维修（Full Repair）</b>期间，选择你机甲上的一件武器。该武器可以额外安装一个<b>改装（Mod）</b>（你仍须正常支付每项改装的费用，且任意一件武器上同一种改装至多只能安装一个）。你不能将此奖励应用于不可改装的武器。</p>",
			"bonuses": [
				{
					"id": "sp",
					"val": 1
				}
			]
		},
		{
			"id": "cb_ls_elf_sensor_array",
			"name": "ELF Sensor Array",
			"zh_name": "极低频感应阵列",
			"source": "DFG",
			"description": "极低频探测阵列甚至能听见三颗行星之外的板块运动声响。你真以为自己有机会躲得过那玩意儿吗？",
			"effect": "系统检定与豁免获得 +1 准度。1/轮，你可以作为自由动作执行扫描（Scan）或搜索（Search）。",
			"html": "<p><i>极低频探测阵列甚至能听见三颗行星之外的板块运动声响。你真以为自己有机会躲得过那玩意儿吗？</i></p><p><b>系统</b>检定与豁免获得 <b>+1 准度</b>。<b>1/轮</b>，你可以作为<b>自由动作</b>执行<b>扫描（Scan）</b>或<b>搜索（Search）</b>。</p>"
		},
		{
			"id": "cb_ls_miniaturization",
			"name": "Miniaturization",
			"zh_name": "小型化",
			"source": "DFG",
			"description": "你永远不知道装备会在何处派上用场，也不知道要将它塞进哪种战术里，更不知道敌人正在搜寻怎样的剪影或型号。通过结合最新一代超高密度技术与微量折叠跃迁空间，这项升级能让使用者变得更加紧凑且易于机动。",
			"effect": "你占据比原体型小 1 级大小的机甲空间（最低 1/2），且每当对你有利时（例如判定掩护），你均视为该大小。拥有此奖励的 大小 1/2 骨架不会进一步降低大小等级，但外观上酷似一套重型硬壳动力服，且在关机（Shut Down）时可作为重型硬壳动力服运作。",
			"html": "<p><i>你永远不知道装备会在何处派上用场，也不知道要将它塞进哪种战术里，更不知道敌人正在搜寻怎样的剪影或型号。通过结合最新一代超高密度技术与微量折叠跃迁空间，这项升级能让使用者变得更加紧凑且易于机动。</i></p><p>你占据比原体型小 1 级<b>大小</b>的机甲空间（最低 <b>1/2</b>），且每当对你有利时（例如判定<b>掩护</b>），你均视为该<b>大小</b>。拥有此奖励的 <b>大小 1/2</b> 骨架不会进一步降低大小等级，但外观上酷似一套重型硬壳动力服，且在<b>关机（Shut Down）</b>时可作为重型硬壳动力服运作。</p>",
			"bonuses": [
				{
					"id": "size",
					"val": -1
				}
			]
		},
		{
			"id": "cb_ls_narrowband_targeting",
			"name": "Narrowband Targeting",
			"zh_name": "窄带瞄准",
			"source": "DFG",
			"description": "将瞄准点像激光一样收束既有好处也有代价：没有备用方案，没有火力分散，唯有孤注一掷地将指定猎物彻底击倒。",
			"effect": "选择一件武器。与该武器共享同一挂载点的副（Auxiliary）武器无法独立开火。1/回合：当你使用所选武器发动攻击命中时，你可以令与它共享同一挂载点的所有已就绪副武器立刻向同一目标开火；只要该目标位于其射程或威胁范围内，便自动命中该目标。以此方式发射的范围效果武器仅影响该目标。",
			"html": "<p><i>将瞄准点像激光一样收束既有好处也有代价：没有备用方案，没有火力分散，唯有孤注一掷地将指定猎物彻底击倒。</i></p><p>选择一件武器。与该武器共享同一挂载点的<b>副（Auxiliary）</b>武器无法独立开火。<b>1/回合</b>：当你使用所选武器发动攻击命中时，你可以令与它共享同一挂载点的所有已就绪<b>副</b>武器立刻向同一目标开火；只要该目标位于其<b>射程</b>或<b>威胁</b>范围内，便自动命中该目标。以此方式发射的范围效果武器仅影响该目标。</p>"
		},
		{
			"id": "cb_ls_reconnaissance",
			"name": "Reconnaissance",
			"zh_name": "战术侦察",
			"source": "DFG",
			"description": "如果说覆灭集团有什么最出名的本事，那就是他们所搜集的海量情报。旗下的驾驶员往往比敌人自己更了解敌人的能力。",
			"effect": "在任意场景开始时，于部署完成后、首位角色开始其回合之前，你对射程 50内至多三名敌对角色获得扫描（Scan）动作的收益（包括你拥有且由此触发的任何能力）。这些角色获得锁定（Lock On），且直到其首个回合结束前无法受益于隐形（Invisibility）、掩护（Cover）或匿迹（Hidden）。 1/轮，当一名角色进入战场时，你可以作为反应令其受到战术侦察的影响。",
			"html": "<p><i>如果说覆灭集团有什么最出名的本事，那就是他们所搜集的海量情报。旗下的驾驶员往往比敌人自己更了解敌人的能力。</i></p><p>在任意场景开始时，于部署完成后、首位角色开始其回合之前，你对<b>射程 50</b>内至多三名敌对角色获得<b>扫描（Scan）</b>动作的收益（包括你拥有且由此触发的任何能力）。这些角色获得<b>锁定（Lock On）</b>，且直到其首个回合结束前无法受益于<b>隐形（Invisibility）</b>、<b>掩护（Cover）</b>或<b>匿迹（Hidden）</b>。<br><b>1/轮</b>，当一名角色进入战场时，你可以作为<b>反应</b>令其受到<b>战术侦察</b>的影响。</p>"
		},
		{
			"id": "cb_ls_unknown_actor",
			"name": "Unknown Actor",
			"zh_name": "未知行动者",
			"source": "DFG",
			"description": "覆灭集团的机甲模式组本就鲜为人知，而它们偏爱把自己伪装成除自身以外任何东西的习惯更是雪上加霜。通过这项升级，骨架的辐射特征、外形轮廓、结构乃至整体涂装都会被改造得极像“别的什么东西”。这足以误导敌方系统与驾驶员，诱使敌人做出背离真实战况的判断。",
			"effect": "当你打印你的机甲或进行全面维修（Full Repair）时，选择一个与你机甲相同大小的不同骨架型号。你极易被误认为驾驶着该骨架而非你自己的机甲。此外，在部署完成后、任何回合开始之前，你可以移动至多等于你速度的距离并进入匿迹（Hidden），且直到你首个回合结束前无需掩护即可保持匿迹。你绝不会因执行推进（Boost）动作而失去匿迹。",
			"html": "<p><i>覆灭集团的机甲模式组本就鲜为人知，而它们偏爱把自己伪装成除自身以外任何东西的习惯更是雪上加霜。通过这项升级，骨架的辐射特征、外形轮廓、结构乃至整体涂装都会被改造得极像“别的什么东西”。这足以误导敌方系统与驾驶员，诱使敌人做出背离真实战况的判断。</i></p><p>当你打印你的机甲或进行<b>全面维修（Full Repair）</b>时，选择一个与你机甲相同<b>大小</b>的不同骨架型号。你极易被误认为驾驶着该骨架而非你自己的机甲。此外，在部署完成后、任何回合开始之前，你可以移动至多等于你<b>速度</b>的距离并进入<b>匿迹（Hidden）</b>，且直到你首个回合结束前无需掩护即可保持<b>匿迹</b>。你绝不会因执行<b>推进（Boost）</b>动作而失去<b>匿迹</b>。</p>"
		}
	],
	"frames": [
		{
			"id": "mf_ls_acedia",
			"name": "Acedia",
			"zh_name": "倦怠",
			"source": "DFG",
			"mechtype": [
				"Defender",
				"Artillery"
			],
			"mounts": [
				"Aux/Aux",
				"Flex",
				"Heavy"
			],
			"stats": {
				"structure": 4,
				"stress": 4,
				"size": 2,
				"save": 10,
				"armor": 1,
				"sensor_range": 15,
				"hp": 9,
				"edef": 9,
				"repcap": 5,
				"tech_attack": -2,
				"evasion": 9,
				"sp": 5,
				"speed": 3,
				"heatcap": 5
			},
			"description": "覆灭集团偶尔也会光明正大地办事。当 IPS-N 曾需要一款基地防卫机体时，集团技术员以与“懒惰（SLOTH）”模式相近（但精简得多）的基础外壳打造出了“约克敦（YORKTOWN）”骨架。当母公司最终因它不适合航运作业而放弃量产时，这台机甲便原封不动地回到了它的缔造者手中。",
			"traits": [
				{
					"name": "引力畸变",
					"description": "只要“倦怠”与至少<b>大小 1/2</b> 的硬性或软性掩护相邻，它与所有与“倦怠”相邻的盟友皆可受益于该掩护，无视自身骨架的大小或方位。若该掩护过小，此特性并不能允许他们借此<b>躲藏（Hide）</b>。"
				},
				{
					"name": "缓速瞄准",
					"description": "“倦怠”装备的所有<b>主</b>或更重级远程武器均获得<b>重火器（Ordnance）</b>标签，且 <b>+3 射程</b>。"
				}
			],
			"core_system": {
				"name": "漠然无情",
				"active_name": "惯性形态",
				"activation": "Quick",
				"active_effect": "选择你 <b>25 格</b>内的四个空间，无需视线。这四个空间以及你当前站立的空间在剩余场景中（或现实时间一小时内）化为<b>惯性畸变点（inertial distortions）</b>。只要你的骨架至少部分站立在其中任意一个畸变点上，你发动远程攻击时便可以从任意一个畸变点量测<b>射程</b>与视线，而非从你自身所占空间量测。对除你以外的所有角色而言，惯性畸变点均视为<b>困难地形</b>。最后，只要此核心能力处于激活状态，<b>惯性结构</b>不会产生<b>热度</b>。",
				"description": "与“懒惰”核心同款的超高密度陀螺仪，在这台骨架中发挥着截然不同的效用。它字面意义上将自身紧紧拉拢在一起，对侵扰它的一切视若无物。一旦超载，“倦怠”甚至连自身与敌人之间的距离都不再放在眼里。",
				"passive_name": "惯性结构（1 热度（自身），协定）",
				"passive_effect": "你可以从你的机甲上移除以下状态之一（前提是并非由你自己造成）：<b>固定（Immobilized）</b>、<b>受损（Impaired）</b>、<b>受扰（Jammed）</b>、<b>离散（Shredded）</b>或<b>缓慢（Slowed）</b>。"
			}
		},
		{
			"id": "mf_ls_avarice",
			"name": "Avarice",
			"zh_name": "贪婪",
			"source": "DFG",
			"mechtype": [
				"Controller"
			],
			"mounts": [
				"Aux/Aux",
				"Flex"
			],
			"stats": {
				"structure": 4,
				"stress": 4,
				"size": 2,
				"save": 11,
				"armor": 1,
				"sensor_range": 10,
				"hp": 8,
				"edef": 8,
				"repcap": 5,
				"tech_attack": 0,
				"evasion": 8,
				"sp": 7,
				"speed": 4,
				"heatcap": 6
			},
			"description": "既然占有权占了法理的九成，覆灭集团迟早会在战场上“立下规矩”。“贪婪（AVARICE）”模式组源自对哈里森军械库“伊斯坎德尔（ISKANDER）”骨架的实战观测与回收残骸，致力于霸占疆域并将其彻底拒之于敌外。尽管它自身的内置动力核心在同体型骨架中表现平庸，但它身上的每一套系统都能汲取周遭环境能量并回传给主人，从而形成净超载输出。",
			"traits": [
				{
					"name": "持久占有",
					"description": "由“贪婪”布设的<b>地雷（Mines）</b>造成一半伤害、施加一半<b>热度</b>与<b>燃烧</b>（最低为 1），且治疗量也为原本的一半。然而，它们被触发时不会被摧毁，一经布设便持续整个场景，且若已引爆，则会在“贪婪”回合开始时重新进入待发状态。“贪婪”绝不会触发自己布设的<b>地雷</b>，除非它主动想要这么做。"
				},
				{
					"name": "我的，全都是我的！",
					"description": "只要“贪婪”与至少一枚自己布设的地雷相邻，其检定与豁免便获得 <b>+1 准度</b>。"
				},
				{
					"name": "爬行地雷",
					"description": "在“贪婪”的回合中，每枚由它布设的地雷均可作为<b>自由动作</b>移动至多 <b>3 格</b>（包括其布设当回合）。此外，在部署时，你可以在“贪婪”<b>射程 3</b>内的未占据空间布设至多两枚<b>地雷</b>。"
				}
			],
			"core_system": {
				"name": "通用复装爆破榨取装置",
				"active_name": "这些都是我的",
				"activation": "Full",
				"active_effect": "你所布设的所有<b>地雷</b>立刻引爆并重新装填待发。你不受以此方式引爆的<b>地雷</b>影响。在剩余场景中，你可以作为<b>协定（Protocol）</b>重复此效果，但额外重复次数不得超过五次。",
				"description": "被驾驶员戏称为“鞭炮（firecracker）”的系统，能大幅超频“贪婪”模式组的持久占有子程序。只要运用得当，它引发的连环剧烈引爆足以清空整片战场。"
			}
		},
		{
			"id": "mf_ls_temperance",
			"name": "Temperance",
			"zh_name": "节制",
			"source": "DFG",
			"variant_of": "mf_ls_avarice",
			"mechtype": [
				"Striker"
			],
			"mounts": [
				"Flex"
			],
			"stats": {
				"structure": 4,
				"stress": 4,
				"size": 0.5,
				"save": 12,
				"armor": 2,
				"sensor_range": 8,
				"hp": 6,
				"edef": 9,
				"repcap": 4,
				"tech_attack": -2,
				"evasion": 9,
				"sp": 8,
				"speed": 5,
				"heatcap": 6
			},
			"description": "潜入内部只是难题的第一步。进去之后你还有活要干，而这并不总是悄无声息溜走就能了事的。为了应对某些特殊风格的破坏专家，覆灭集团开发了一套专用机型。\n“节制（Temperance）”身形小巧，足以钻进任何需要它的地方，动作敏捷，且不留任何定罪蛛丝马迹。它做到后一点的方式，主要是确保每一次引爆都精准定向，并将弹壳牢牢握在自己手中——在敌人还提防着常规武器时，以骇人听闻的手段倾泻终结火力。还挺省空间。",
			"traits": [
				{
					"name": "冥想",
					"description": "若“节制”在其回合内未发动攻击也未迫使任何角色进行豁免，它获得 <b>+1 装甲</b>（最高 4）与 <b>+1 速度</b>，持续至其下个回合结束。在此期间，它自动通过由自身与盟友角色强迫的一切豁免，且来自盟友角色的攻击自动失手于“节制”。"
				},
				{
					"name": "玻璃下巴",
					"description": "“节制”在所有<b>机体</b>豁免与检定上承受 <b>+1 难度</b>。"
				}
			],
			"core_system": {
				"name": "筹备",
				"active_name": "黑翼发射系统",
				"activation": "Full",
				"active_effect": "将一名相邻角色朝任意方向推动至多 <b>5 格</b>。目标可朝其通常无法移动的方向被推动，且在此移动期间视为正在飞行。该移动结束时，目标在<b>爆发 2</b>区域内剧烈爆炸。受影响区域内的所有角色（包括初始目标）必须通过一次<b>敏捷豁免</b>，否则承受 <b>2d6+8 爆炸伤害</b>；豁免成功则伤害减半，且初始目标在此豁免上承受 <b>+1 难度</b>。<br>若目标在此之后未处于坚固地面上，则会立刻坠落。<br>在剩余场景中，无论你是否发动攻击或强迫豁免，你的<b>冥想（Meditation）</b>特性都始终保持激活状态。",
				"description": "“节制”的右手染着猩红。它的驾驶员潜入敌人最不愿他们踏足的禁地，只有在彻底就位后，才会释放他们一直耐心攥在掌中的力量。\n说得更直白些：放任一台“节制”走到一臂之内，几乎就等于眼睁睁看着自己的骨架化作一滩冒烟的琉璃。",
				"passive_name": "一臂之内",
				"passive_effect": "每当你使用带有<b>地雷（Mine）</b>标签的系统时，其按以下方式改变：<br>• 任意<b>爆发（Burst）</b>改为同等数值的<b>溅射（Blast）</b>；<br>• 你不会将地雷布设到战场上，而是立刻引爆，无需待发也不需要角色触发；<br>• 你可以任意放置该影响区域，只要你与至少一个受影响空间相邻或身处其中。"
			}
		},
		{
			"id": "mf_ls_envy",
			"name": "Envy",
			"zh_name": "嫉妒",
			"source": "DFG",
			"mechtype": [
				"Controller",
				"Support"
			],
			"mounts": [
				"Flex"
			],
			"stats": {
				"structure": 4,
				"stress": 4,
				"size": 1,
				"save": 11,
				"armor": 0,
				"sensor_range": 15,
				"hp": 8,
				"edef": 9,
				"repcap": 4,
				"tech_attack": 2,
				"evasion": 10,
				"sp": 8,
				"speed": 5,
				"heatcap": 6
			},
			"description": "覆灭集团的首要目标之一便是情报刺探，而战场上恰有海量情报可供搜集：性能参数、广播频率与加密密钥、任务配置，甚至精确到究竟谁被派驻在何处。“嫉妒（ENVY）”骨架由此登场——通体密布发射器与数据存储阵列。它不屑于偷偷摸摸顺走情报，而是用扫描器狂轰滥炸敌人、撕碎对方防火墙，强行夺走秘密据为己有。",
			"traits": [
				{
					"name": "接收器过载",
					"description": "遭“嫉妒”骨架<b>扫描（Scan）</b>的敌人必须进行一次<b>系统豁免</b>，失败则所有<b>科技动作</b>以及使用<b>智慧（Smart）</b>武器发动的攻击均承受 <b>+1 难度</b>，持续至其下个回合结束。"
				},
				{
					"name": "关联数据库",
					"description": "每当“嫉妒”<b>扫描</b>一名敌人时，其驾驶员可额外询问一条关于目标的情报。"
				},
				{
					"name": "过调天线",
					"description": "“嫉妒”在对抗敌方<b>科技动作</b>的所有豁免与检定上承受 <b>+1 难度</b>。"
				}
			],
			"core_system": {
				"name": "知识就是力量",
				"active_name": "比你更了解你自己",
				"activation": "Quick",
				"active_effect": "在<b>感应</b>范围内选定一个目标。你几乎洞悉关于该目标的一切：你可以查看其当前与最大 <b>HP</b> 和<b>热度</b>、剩余<b>结构</b>与<b>反应堆压力</b>、目标搭载的所有武器与系统及其状态，且目标无法受益于<b>匿迹（Hidden）</b>或<b>隐形（Invisibility）</b>。所有针对目标的攻击获得<b>导引（Seeking）</b>。你<b>感应</b>范围内的盟友角色同样受益于这些效果。最后，你获得对目标造成的一切伤害与<b>热度</b>的<b>抗性（Resistance）</b>。<br>此效果持续至场景结束或叙事时间 10 分钟，或直到你以一个<b>快速科技（Quick Tech）</b>动作主动结束它。",
				"description": "尽管“嫉妒”骨架本身颇为脆弱，敌人却发现它出奇地难以击倒。机身搭载的各类阵列与传感器如此强大，连目标机械结构中一丝最细微的锈迹或沙砾都能洞悉；再与详尽的骨架及武器规格数据库交叉比对，便能精准预判敌方武器的射击方式，从而避开最致命的锋芒。",
				"passive_name": "我了解你",
				"passive_effect": "<b>1/轮</b>：当你对一名敌对单位执行<b>扫描（Scan）</b>快速动作时，选择<b>感应</b>范围内的一名盟友角色。你与所选角色均获得对来自该被扫描角色伤害的<b>抗性（Resistance）</b>，持续至你的下个回合结束。"
			}
		},
		{
			"id": "mf_ls_gluttony",
			"name": "Gluttony",
			"zh_name": "暴食",
			"source": "DFG",
			"mechtype": [
				"Striker",
				"Support"
			],
			"mounts": [
				"Flex",
				"Main",
				"Heavy"
			],
			"stats": {
				"structure": 4,
				"stress": 4,
				"size": 2,
				"save": 10,
				"armor": 1,
				"sensor_range": 8,
				"hp": 10,
				"edef": 8,
				"repcap": 4,
				"tech_attack": -1,
				"evasion": 8,
				"sp": 6,
				"speed": 5,
				"heatcap": 6
			},
			"description": "仅凭有限的机载燃料，“暴食（GLUTTONY）”骨架的反应堆根本无力满足其众多引擎、闪速打印机与杂项系统的恐怖能耗。于是工程师们另辟蹊径，在机身躯干正面设计了一张大口，用于直接吞入战场上的各类物质，为前线快速打印能力供给燃料。结果便是，这一模式组的机甲名副其实地一边推进一边啃食敌人，核心贪婪地渴望着触手可及的一切。",
			"traits": [
				{
					"name": "闪速打印机",
					"description": "<b>1/轮</b>，当你<b>感应</b>与视线内的一名机甲角色承受<b>结构伤害</b>或被摧毁，或者当你<b>感应</b>与视线内的一处<b>残骸（Wreck）</b>被摧毁时，“暴食”可以将其<b>吞噬（Consume）</b>。“暴食”或一名相邻盟友角色为其自选的一项<b>受限（Limited）</b>系统恢复 <b>1 次使用次数</b>。以此方式被吞噬的已摧毁角色或残骸会彻底从战场上移除，不会留下残骸，也不会触发与其被摧毁相关的任何附加效果。"
				},
				{
					"name": "反应堆质量",
					"description": "<b>2/轮</b>，作为对掷出任意检定、豁免或攻击骰的<b>反应</b>，“暴食”骨架可消耗任意一项<b>受限</b>系统的 1 次使用次数，为此次掷骰获得 <b>+1 准度</b>。"
				},
				{
					"name": "不稳定核心",
					"description": "“暴食”骨架在所有<b>工程</b>检定与豁免上承受 <b>+1 难度</b>。"
				}
			],
			"core_system": {
				"name": "吞噬引擎",
				"active_name": "万物尽噬之饥",
				"activation": "Full",
				"active_effect": "<b>湮灭反应堆</b>张开的巨口朝<b>锥形 7</b>区域喷射解离能量，对区域内所有角色与<b>可展开物</b>造成 <b>2d6+1 能量伤害</b>，且他们各自必须进行一次<b>机体豁免</b>。豁免失败者还会被朝“暴食”直线拉近 <b>4 格</b>（受障碍物阻挡）。为“暴食”上的每一项<b>受限</b>系统各恢复 1 次使用次数（至多恢复至其上限）。将<b>湮灭反应堆</b>的计数重置为 6。",
				"description": "高负荷运转时，“暴食”的主反应堆根本撑不住如此庞大的需求——要供能的家伙实在太多了。为此，覆灭集团拿出了一个极具创意的解决方案：一台通过机身前部巨口吞入物料供能的直接物质湮灭次级反应堆。",
				"passive_name": "湮灭反应堆",
				"passive_effect": "在旁放置一枚点数朝向 <b>6</b> 的 <b>d6</b> 计数骰。每当你执行<b>推进（Boost）</b>、发射武器或使用你的<b>反应堆质量（Reactor Mass）</b>特性时，将此计数减 1。若你激活<b>闪速打印机（Flash Printers）</b>特性，则将其加 2（最高 6）。每当该计数即将跌破 1 时，你失去任意一项<b>受限</b>系统的 1 次使用次数（若仍有剩余）并承受 <b>4 穿甲能量伤害</b>，随后将计数器重置为 6。每当你以此方式承受伤害时，“暴食”会立刻朝<b>感应</b>范围内的一名角色喷吐一道能量束，作为远程攻击造成 <b>1d6+2 能量伤害</b>。此计数器绝不会超过 6，且在连续 10 轮未下降后或新场景开始时重置为 6。"
			}
		},
		{
			"id": "mf_ls_lust",
			"name": "Lust",
			"zh_name": "色欲",
			"source": "DFG",
			"mechtype": [
				"Striker",
				"Controller"
			],
			"mounts": [
				"Flex",
				"Main",
				"Aux/Aux"
			],
			"stats": {
				"structure": 4,
				"stress": 4,
				"size": 0.5,
				"save": 11,
				"armor": 1,
				"sensor_range": 10,
				"hp": 7,
				"edef": 9,
				"repcap": 3,
				"tech_attack": 1,
				"evasion": 10,
				"sp": 7,
				"speed": 6,
				"heatcap": 4
			},
			"description": "就在覆灭集团刚展开行动之际，一名最受信任的驾驶员意外获得了一台自己从未申请过的骨架——“哥布林（GOBLIN）”。他立刻将设计图上交高层，而高层将其强悍的电子战套件与他们近期获取的另一份蓝图——“阿特拉斯（ATLAS）”的规格融合在一起。覆灭集团运用紧身贴合构造、强力科技套件与神经直连网络，打造出属于自己的崭新骨架：它完整包覆使用者，快如思绪般即时响应，顺应驾驶员的欲望而动。它毫不掩饰地模糊了驾驶员与装甲之间的界线，令驾驶者如同操纵自己的血肉皮肤一般驱动钢铁之躯。",
			"traits": [
				{
					"name": "条件反射",
					"description": "当你以一次<b>科技攻击（Tech Attack）</b>命中一名敌人时，你在本回合结束前对该敌人发动的下一次武器攻击造成 <b>+1d6 额外伤害</b>。此效果不可自我叠加。"
				},
				{
					"name": "全封闭囊壳",
					"description": "你无法在<b>感应</b>范围之外绘制视线（LOS）。你所有的武器均视为带有<b>智慧（Smart）</b>标签。"
				},
				{
					"name": "外壳",
					"description": "你在对抗<b>受损（Impaired）</b>或<b>晕眩（Stunned）</b>状态的豁免与检定上获得 <b>+1 准度</b>。"
				}
			],
			"core_system": {
				"name": "行先于思",
				"active_name": "双重分身",
				"activation": "Quick",
				"active_effect": "你化身为同时在两处行动的同一台机甲。在你 <b>3 格</b>内的任意空闲空间放置一个你机甲的复制体。这并非独立的骨架；你视为同时占据这两处空间。当你执行<b>标准移动</b>或<b>推进（Boost）</b>动作时，两处本体会同时移动。在你每个回合结束时，两者彼此之间的距离必须在 <b>5 格</b>以内，否则此效果立刻结束。你的动作可从任意一处发起，你也可从任意一处量测视线与<b>感应</b>范围；任何未能同时覆盖两处空间的攻击在结算时均视你为处于<b>隐形（Invisible）</b>状态。此效果持续至场景结束。",
				"description": "即便在小型骨架之中，“色欲”的操控方式也绝非寻常。它需要庞大的双向直连传输、触觉反馈及诸多辅助机制。全功率运转时，人类大脑若无辅助根本跟不上它的速度。因此，骨架必须亲自介入协助：它向驾驶员体内注入旨在加速神经同步的药剂，同时将预测算法推至超频极限。最终的结果，是一台移动与反应快到仿佛同时身处两地的机甲。"
			}
		},
		{
			"id": "mf_ls_charity",
			"name": "Charity",
			"zh_name": "仁爱",
			"source": "DFG",
			"variant_of": "mf_ls_lust",
			"mechtype": [
				"Support",
				"Controller"
			],
			"mounts": [
				"Main/Aux",
				"Main/Aux"
			],
			"stats": {
				"structure": 4,
				"stress": 4,
				"size": 0.5,
				"save": 10,
				"armor": 1,
				"sensor_range": 10,
				"hp": 8,
				"edef": 7,
				"repcap": 4,
				"tech_attack": 1,
				"evasion": 9,
				"sp": 7,
				"speed": 6,
				"heatcap": 4
			},
			"description": "即便对行事诡秘的覆灭集团而言也极少部署的“仁爱（CHARITY）”，专用于执行敏感护送、投递与传讯任务。作为衍生自“哥布林”的母体骨架“色欲”的更坚固、更侧重防御的变体，“仁爱”舍弃了母型的极致速度与感官桥接，换取对小队战术的深度侧重，以及标志性的护航（ESCORT）载具组件——使这台相对娇小的骨架能极其安全地携运从机密数据到重要人物在内的一切贵重目标。关于“仁爱”实战表现的目击报告往往对其身份与用途语焉不详，以至于常被人误认为是一台货运搬运机甲。",
			"traits": [
				{
					"name": "德罗普尼尔协定",
					"description": "<b>1/轮</b>，当“仁爱”以一次<b>科技动作</b>指定一名盟友角色为目标时，它可以作为<b>自由动作</b>执行一次<b>强化（Bolster）</b>或<b>入侵（Invade）</b>。该<b>强化</b>或<b>入侵</b>必须以另一名不同的盟友角色为目标。"
				},
				{
					"name": "护航挂架",
					"description": "“仁爱”免费获得<b>扩容隔舱（Expanded Compartment）</b>系统的收益，不消耗 SP。该系统安装在“仁爱”上时无法被摧毁。若“仁爱”被摧毁，<b>扩容隔舱</b>及其内部乘员或物品会朝驾驶员选择的方向弹射 <b>10 格</b>。",
					"integrated": [
						"ms_ls_charity_expanded_compartment"
					]
				},
				{
					"name": "吝啬鬼的重担",
					"description": "<b>2/轮</b>，当“仁爱”推动一名敌对角色时，该角色陷入<b>缓慢（Slowed）</b>，持续至其下个回合结束。"
				}
			],
			"core_system": {
				"name": "克劳斯级瞄准系统",
				"active_name": "凯撒的归凯撒",
				"activation": "Quick",
				"active_effect": "你<b>感应</b>范围内的每一名敌对角色陷入<b>受损（Impaired）</b>与<b>缓慢（Slowed）</b>，持续至你的下个回合结束，随后获得<b>锁定（Lock On）</b>。直到场景结束前，<b>1/轮</b>，每当你<b>感应</b>范围内的一名敌对角色陷入<b>受损</b>、<b>缓慢</b>或<b>锁定</b>时，选择<b>感应</b>范围内的另一名敌对角色：该角色同样获得相同状态，持续至其下个回合结束。<br>（原文附带句，疑为排版误植自「节制」骨架，详见文末勘误：）在剩余场景中，无论你是否发动攻击或强迫豁免，你的<b>冥想（Meditation）</b>特性都始终保持激活状态。",
				"description": "源自覆灭集团掌握的“哥布林”模式组分支设计，“克劳斯（KLAUS）”系统结合礼拜代码（liturgicode）、暴力扫描、污染握手协议与通讯探测脉冲，对敌方骨架及载具实施拒绝服务攻击。就像从高处坠落一样，杀死你的通常不是克劳斯系统本身，而是落地瞬间的戛然而止。"
			}
		},
		{
			"id": "mf_ls_pride",
			"name": "Pride",
			"zh_name": "傲慢",
			"source": "DFG",
			"mechtype": [
				"Striker",
				"Controller"
			],
			"mounts": [
				"Flex",
				"Flex"
			],
			"stats": {
				"structure": 4,
				"stress": 4,
				"size": 1,
				"save": 11,
				"armor": 1,
				"sensor_range": 10,
				"hp": 8,
				"edef": 8,
				"repcap": 3,
				"tech_attack": 0,
				"evasion": 10,
				"sp": 6,
				"speed": 5,
				"heatcap": 6
			},
			"description": "尽管覆灭集团近乎偏执地崇尚隐秘，但有时根本不可能瞒天过海让人毫无察觉。为了解决这一难题，他们挪用了母公司的一款设计：当 IPS-N 需要一台用于公关宣传的机甲时，便借用窃取自哈里森军械库的商业机密开发了“麦克阿瑟（MACARTHUR）”骨架。尽管原版产量有限，但它的设计初衷就是在战斗中打得帅气夺目，并把全程高清录像上传供公众欣赏。正统官方机甲的身份加上大张旗鼓的战术风格，使它成为绝佳的诱饵。覆灭集团将其命名为“傲慢（PRIDE）”，它也是最常身披官方涂装与标准纹样的“罪人”机体。它的新使命便是在其他“罪人”需要撤离时高调现身，把所有火力与目光都从真正的任务目标上吸引开。",
			"traits": [
				{
					"name": "过载压制",
					"description": "若“傲慢”在同一轮内以至少部分造成<b>能量伤害</b>的武器命中同一名敌对角色两次或以上，该目标陷入<b>受损（Impaired）</b>，持续至“傲慢”的下个回合开始。"
				},
				{
					"name": "灯塔光束",
					"description": "<b>1/轮</b>，“傲慢”对处于<b>受损（Impaired）</b>或<b>晕眩（Stunned）</b>状态的角色发动攻击时获得 <b>+1d6 额外伤害</b>。"
				},
				{
					"name": "耀眼夺目",
					"description": "“傲慢”无法受益于<b>匿迹（Hidden）</b>状态。"
				}
			],
			"core_system": {
				"name": "压制火力",
				"active_name": "双重充能",
				"activation": "Protocol",
				"active_effect": "当你激活此<b>协定</b>时，指定<b>感应</b>范围内的一名敌人。每当你使用<b>副</b>或<b>主</b>级能量武器攻击任何其他敌对角色时，只要被指定的目标位于该次攻击的射程内，你也使用同一把武器与相同的攻击掷骰结果对其发动攻击。若该武器属于<b>溅射（Blast）</b>、<b>锥形（Cone）</b>或<b>线形（Line）</b>武器，则只需令效果区域覆盖该目标即可，但同一名角色即便同时处于两个区域内也至多只会被击中一次。此效果激活期间，你在每个回合结束时承受 <b>2 热度</b>。若指定目标阵亡或离开你的<b>感应</b>范围，你可以作为<b>协定</b>重新指定一名新敌人。此效果可作为<b>协定</b>关闭。",
				"description": "一旦战机降临，便绝无保留之理。你必须全力冲刺、放倒每一个扑上来的家伙。这套系统会暂时解除防止大多数能量武器自毁的限流器与保险栓，甘愿让骨架承受额外负荷，只为将炽热的能量弹幕倾泻满整片战场。"
			}
		},
		{
			"id": "mf_ls_sloth",
			"name": "Sloth",
			"zh_name": "懒惰",
			"source": "DFG",
			"mechtype": [
				"Defender"
			],
			"mounts": [
				"Main",
				"Main",
				"Heavy"
			],
			"stats": {
				"structure": 4,
				"stress": 4,
				"size": 2,
				"save": 10,
				"armor": 2,
				"sensor_range": 8,
				"hp": 9,
				"edef": 8,
				"repcap": 6,
				"tech_attack": 0,
				"evasion": 6,
				"sp": 5,
				"speed": 3,
				"heatcap": 6
			},
			"description": "缓慢。而又。沉稳。针对集团旗下许多骨架偏于脆弱的短板，“懒惰（SLOTH）”模式组应运而生，旨在充当战线中流砥柱。宛如一座冰川，一旦对准方向便冷酷无情、势不可挡。其核心陀螺仪采用密度几近中子星的特种材料铸就，甚至足以扭曲周遭的局部空间。\n即便按自身尺寸衡量，这一模式组的外形也显得格外庞大，浑身覆满层层装甲与武器。它最鲜明的标志，则是几乎所有“懒惰”驾驶员都会挥舞的招牌武器——巨锤（Grand Hammer）。",
			"traits": [
				{
					"name": "慢动作",
					"description": "“懒惰”骨架永久处于<b>缓慢（Slowed）</b>状态。此状态无法被移除。"
				},
				{
					"name": "稳重步伐",
					"description": "“懒惰”免疫来自除自身以外任何来源的<b>击退（Knockback）</b>与<b>固定（Immobilized）</b>状态。"
				},
				{
					"name": "扭曲局部空间",
					"description": "在所有规则用途上，“懒惰”都将自身<b>爆发 2</b>范围内的所有角色与空间视为与自身<b>相邻</b>——包括判定交战，以及判定目标是否处于“懒惰”武器或系统的<b>射程</b>或<b>威胁</b>范围内（也就是说，任何相邻角色对于一把<b>威胁 1</b>武器或<b>爆发 1</b>区域而言均为合法目标）。"
				}
			],
			"core_system": {
				"name": "惯性",
				"active_name": "引力尖峰",
				"activation": "Quick",
				"active_effect": "当你激活此系统时，你 <b>20 格</b>内所有<b>大小 1/2</b> 或更大的角色均被朝你直线拉近 <b>10 格</b>（受障碍物阻挡）。以此方式被拉扯的敌对角色必须通过一次<b>机体豁免</b>，否则摔倒陷入<b>伏卧（Prone）</b>。你的<b>扭曲局部空间（Warp Local Space）</b>特性影响范围扩大至<b>爆发 3</b>，持续至场景结束或叙事时间 10 分钟。",
				"description": "“懒惰”骨架成功的关键，深藏在这尊庞大钢铁躯体的正中心。其陀螺稳定器由特制超高密度材料锻造，赋予整台机身无与伦比的毅力，足以顶着一切逆境稳步前行。当注入核心能量时，这些稳定器会模拟黑洞初次引力脉冲的瞬间，强行将周遭万物扯向这台步履迟缓的机甲。",
				"passive_name": "事件视界",
				"passive_effect": "<b>1/轮</b>：作为<b>自由动作</b>，令你<b>感应</b>范围内的一名角色进行一次<b>机体豁免</b>，失败则被朝你直线拉近 <b>4 格</b>（受障碍物阻挡）。豁免成功则拉近距离减半。"
			}
		},
		{
			"id": "mf_ls_wrath",
			"name": "Wrath",
			"zh_name": "暴怒",
			"source": "DFG",
			"mechtype": [
				"Striker"
			],
			"mounts": [
				"Main",
				"Main",
				"Heavy"
			],
			"stats": {
				"structure": 4,
				"stress": 4,
				"size": 1,
				"save": 10,
				"armor": 0,
				"sensor_range": 5,
				"hp": 9,
				"edef": 6,
				"repcap": 4,
				"tech_attack": 0,
				"evasion": 10,
				"sp": 5,
				"speed": 5,
				"heatcap": 6
			},
			"description": "覆灭集团时常需要帮别人“大闹一场”——或是为了剥夺敌人的资产与资源，或是为了给集团资助的反抗军提供毁灭利器。每当这个一向隐秘行事的组织决定动用全宇宙通用的武力语言时，“暴怒（WRATH）”模式组便会粉墨登场。精悍、敏捷，搭载着一套强健且斗志惊人的机载电脑系统，“暴怒”几乎是自己拽着驾驶员冲进战阵，将触手所及乃至更远之处的一切化为焦土。缺乏经验的驾驶员坐进“暴怒”驾驶舱，有时伤到的盟友甚至比敌人还多。",
			"traits": [
				{
					"name": "多目标锁定",
					"description": "“暴怒”在其回合内对任意指定目标发动的第一次攻击造成 <b>+2 额外伤害</b>。"
				},
				{
					"name": "赤红战马",
					"description": "当执行<b>推进（Boost）</b>动作时，“暴怒”获得 <b>+2 速度</b>，但只要可能，就必须在与一名或多名敌对角色交战的位置结束该次移动。"
				}
			],
			"core_system": {
				"name": "全面战争",
				"active_name": "全弹齐射",
				"activation": "Full",
				"active_effect": "使用以下武器发动一次攻击：<br>• <b>附带武器：火力全开（All The Guns）</b>（特殊，可靠 6） <code>[爆发 5] [Xd6 动能、能量或爆炸]</code><br>• 你机甲上每挂载一件武器（包括本武器在内，至多 <b>6d6</b>），此次攻击便造成 <b>1d6 伤害</b>。已被摧毁、未装填或<b>受限</b>次数已耗尽的武器不计入此数。你所有带有<b>装填（Loading）</b>标签的武器变为未装填状态，你所有带有<b>受限（Limited）</b>标签的武器各消耗 1 次使用次数。<br><b>命中时</b>：针对该目标自行选择此武器的伤害类型。<br>此武器可以如同同时具备所有武器尺寸（副、主等）与武器类型（近战、步枪等）一样受益于天赋。",
				"description": "“暴怒”生来就是为了被空投进敌群中央大开杀戒的。它配备了一门编号为“侵攻（Aggression）”的半自动加农炮，字面意义上像呼吸一样轻而易举地朝周围一切倾泻火力，并且偏爱猛击那些已被“暴怒”极其直白粗暴的战法打得失衡的敌人。",
				"passive_name": "侵攻",
				"passive_effect": "<code>[射程 5] [威胁 3] [1d3+1 动能]</code><br>此武器对抗你本轮已经攻击过的目标时获得<b>穿甲（AP）</b>标签。",
				"integrated": [
					"mw_ls_aggression"
				]
			}
		},
		{
			"id": "mf_ls_justice",
			"name": "Justice",
			"zh_name": "正义",
			"source": "DFG",
			"variant_of": "mf_ls_wrath",
			"mechtype": [
				"Defender",
				"Striker"
			],
			"mounts": [
				"Flex",
				"Main",
				"Heavy"
			],
			"stats": {
				"structure": 4,
				"stress": 4,
				"size": 2,
				"save": 10,
				"armor": 2,
				"sensor_range": 8,
				"hp": 10,
				"edef": 10,
				"repcap": 5,
				"tech_attack": 0,
				"evasion": 6,
				"sp": 5,
				"speed": 4,
				"heatcap": 5
			},
			"description": "覆灭集团对缴获的荷鲁斯组件进行的实验，催生了数项隐蔽行动领域的重大突破。对“炎魔（Balor）”组件的逆向工程促成了一枚纳米核心的诞生——它小巧到足以塞进公文包或背包，却又强大到足以构筑出一具短时存续的伪骨架（pseudoframe）核心。这台专为撤离重要目标而设计、代号“正义（Justice）”的机甲，其驾驶员常有大把时间就站在他们誓死守护的庞然大物肩头。在覆灭集团看来，能换来一名单枪匹马便自带机甲级战力的特工，这一切投入都物超所值。",
			"traits": [
				{
					"name": "第九灾",
					"description": "当“正义”的范围攻击覆盖到一名盟友或位于其<b>感应</b>范围之外的角色时，他们不会受到该次攻击，而是改为获得<b>软性掩护（Soft Cover）</b>，持续至其下个回合结束。"
				},
				{
					"name": "聚焦瞄准",
					"description": "安装在“正义”上的远程武器若原本不具备高于 3 的威胁值，则获得 <b>威胁 3</b>。"
				}
			],
			"core_system": {
				"name": "“公义”纳米核心",
				"active_name": "云柱与火柱",
				"activation": "Full",
				"active_effect": "将你自己从战场上移除。位于你先前位置<b>射程 50</b>内的敌对角色，直到其下个回合结束前仅拥有对相邻空间的视线。在你的下个回合开始时，你重返战场，出现在与一名盟友角色相邻的空闲空间中。",
				"description": "“下一个胆敢大喊‘变身（Henshin）’的白痴，老子直接把他扔出气闸。”",
				"passive_name": "隐形守护者",
				"passive_effect": "当驾驶员下马（Dismount）“正义”时，所有乘客亦一并离开，且“正义”从战场上移除。“正义”的驾驶员可以从任何位置重新上马（Mount）“正义”，只要有足够的空间容纳它。<br>“正义”可以在场景开始时选择不部署到战场上。若如此选择，则在其首个回合开始时，将其放置到战场上与任意一名盟友机甲角色相邻的空闲空间中；此举视为该回合的<b>标准移动（Standard Move）</b>。"
			}
		}
	],
	"weapons": [
		{
			"id": "mw_ls_bracketing_bomblets",
			"name": "Bracketing Bomblets",
			"zh_name": "夹叉子母弹",
			"source": "DFG",
			"license": "Acedia",
			"license_level": 1,
			"mount": "Auxiliary",
			"type": "Launcher",
			"tags": [],
			"range": [
				{
					"type": "Range",
					"val": 8
				}
			],
			"damage": [
				{
					"type": "Explosive",
					"val": "1d3"
				}
			],
			"effect": "若你在同一回合内使用<b>夹叉子母弹</b>命中同一名敌人两次，你可以作为<b>自由动作</b>对该敌人施加<b>锁定（Lock On）</b>。",
			"description": "这阵微型炸弹雨很容易被误认成派对礼花——前提是那是巨人开的派对。除了引爆杀伤外，它们还会向区域内播撒高反射金属微片，在宝贵的片刻内勾勒并标亮敌人，为后续射击提供引导。"
		},
		{
			"id": "mw_ls_sunrise",
			"name": "Sunrise",
			"zh_name": "旭日",
			"source": "DFG",
			"license": "Acedia",
			"license_level": 2,
			"mount": "Main",
			"type": "Cannon",
			"tags": [
				{
					"id": "tg_arcing"
				},
				{
					"id": "tg_heat_self",
					"val": 1
				}
			],
			"range": [
				{
					"type": "Range",
					"val": 10
				}
			],
			"damage": [
				{
					"type": "Energy",
					"val": "1d6"
				},
				{
					"type": "Burn",
					"val": 1
				}
			],
			"description": "内部曾就这件武器的命名爆发激烈争论，因为两个人同时给它起了同一个名字：一人意在致敬它那仿佛从太阳方向倾泻而下的抛射弹道，另一人说的则是命中目标后绽放的滚滚火球。"
		},
		{
			"id": "mw_ls_unstoppable_force",
			"name": "Unstoppable FORCE",
			"zh_name": "不可阻挡之“力”",
			"source": "DFG",
			"license": "Acedia",
			"license_level": 3,
			"mount": "Superheavy",
			"type": "Cannon",
			"tags": [],
			"profiles": [
				{
					"name": "温压轰击模式",
					"range": [
						{
							"type": "Range",
							"val": 15
						},
						{
							"type": "Blast",
							"val": 1
						}
					],
					"damage": [
						{
							"type": "Explosive",
							"val": "2d6"
						},
						{
							"type": "Burn",
							"val": 4
						}
					],
					"tags": [
						{
							"id": "tg_ordnance"
						}
					]
				},
				{
					"name": "油气炸弹霰罐模式",
					"range": [
						{
							"type": "Range",
							"val": 1
						},
						{
							"type": "Cone",
							"val": 5
						}
					],
					"damage": [
						{
							"type": "Explosive",
							"val": "1d6"
						},
						{
							"type": "Burn",
							"val": 3
						}
					],
					"tags": [
						{
							"id": "tg_knockback",
							"val": 5
						}
					]
				}
			],
			"effect": "<b>攻击时</b>：选择以<b>温压轰击</b>模式或<b>油气炸弹霰罐</b>模式开火。<br><b>会心一击时</b>：目标被击倒陷入<b>伏卧（Prone）</b>。",
			"description": "这门“前向重火器无后坐力震荡爆破（FORCE）加农炮”是个沉重难驭的大家伙。按常理和绝大多数物理定律来说，其弹丸爆发的威力足以把整个挂载点从骨架上硬生生扯下来。它之所以没有这么干，全靠一套精密复杂的活塞与抵消缓冲机构——而且这套机构顺带还能让敌人离携带者远远的。"
		},
		{
			"id": "mw_ls_territorial_pulse",
			"name": "Territorial Pulse",
			"zh_name": "领地脉冲",
			"source": "DFG",
			"license": "Avarice",
			"license_level": 1,
			"mount": "Main",
			"type": "CQB",
			"tags": [
				{
					"id": "tg_knockback",
					"val": 1
				}
			],
			"range": [
				{
					"type": "Cone",
					"val": 3
				}
			],
			"damage": [
				{
					"type": "Energy",
					"val": "1d3"
				}
			],
			"effect": "区域内所有<b>地雷</b>立刻引爆。",
			"description": "这道震荡冲击波对机甲而言身兼两职：既能将迫近的敌人推开，又能顺手引爆区域内的一切危险物。"
		},
		{
			"id": "mw_ls_micromissile_launcher",
			"name": "Micromissile Launcher",
			"zh_name": "微型导弹发射器",
			"source": "DFG",
			"license": "Avarice",
			"license_level": 2,
			"mount": "Auxiliary",
			"type": "Launcher",
			"tags": [
				{
					"id": "tg_inaccurate"
				}
			],
			"range": [
				{
					"type": "Range",
					"val": 8
				},
				{
					"type": "Blast",
					"val": 1
				}
			],
			"damage": [
				{
					"type": "Explosive",
					"val": "1d3"
				}
			],
			"effect": "使用此武器发动的攻击不受任何<b>准度</b>或<b>难度</b>影响（除其自身的<b>不准</b>标签外）。",
			"description": "这群难以驾驭的火箭推进子母弹以疯狂轨迹漫天乱飞，用难以预测的打击覆盖整片区域。"
		},
		{
			"id": "mw_ls_lashback_whip",
			"name": "Lashback Whip",
			"zh_name": "反抽鞭",
			"source": "DFG",
			"license": "Envy",
			"license_level": 2,
			"mount": "Main",
			"type": "Melee",
			"tags": [
				{
					"id": "tg_knockback",
					"val": 2
				}
			],
			"range": [
				{
					"type": "Threat",
					"val": 3
				}
			],
			"damage": [
				{
					"type": "Kinetic",
					"val": "1d3+1"
				}
			],
			"effect": "当敌对角色进入、离开或退出<b>反抽鞭</b>的<b>威胁</b>范围空间时（无论其移动是否始于该范围内），反抽鞭均可借此发动<b>守望（Overwatch）</b>攻击。",
			"description": "我的使命很简单：拿走你的东西，一点也不交出我的东西。乖乖服从吧！"
		},
		{
			"id": "mw_ls_tenderizer",
			"name": "Tenderizer",
			"zh_name": "嫩肉锤",
			"source": "DFG",
			"license": "Gluttony",
			"license_level": 1,
			"mount": "Heavy",
			"type": "Melee",
			"tags": [],
			"range": [
				{
					"type": "Threat",
					"val": 2
				}
			],
			"damage": [
				{
					"type": "Kinetic",
					"val": "1d6+3"
				}
			],
			"effect": "<b>会心一击时</b>：目标陷入<b>离散（Shredded）</b>，持续至你的下个回合结束。",
			"description": "理论上它曾经有过一个更文雅的名字，只是早就没人记得了——因为这柄正反两面长满尖钉的大锤，看起来实在跟某件熟悉的厨房用具（只是大得多）一模一样。"
		},
		{
			"id": "mw_ls_heartburn_cannon",
			"name": "Heartburn Cannon",
			"zh_name": "灼心加农炮",
			"source": "DFG",
			"license": "Gluttony",
			"license_level": 2,
			"mount": "Main",
			"type": "Cannon",
			"tags": [
				{
					"id": "tg_unique"
				}
			],
			"range": [
				{
					"type": "Range",
					"val": 10
				}
			],
			"damage": [
				{
					"type": "Energy",
					"val": "X"
				}
			],
			"effect": "<b>攻击时</b>：清除 <b>2 热度</b>。<br><b>灼心加农炮</b>造成等同于你当前<b>热度</b>一半的伤害（至多 <b>6</b>）。",
			"description": "你可以把热量骤然排进周围环境，也可以任由它缓缓散失，或是导入维修设备的专用管道。当然，你永远还有另一种选择：径直朝敌人糊脸喷过去。"
		},
		{
			"id": "mw_ls_annihilator_cannon",
			"name": "Annihilator Cannon",
			"zh_name": "湮灭加农炮",
			"source": "DFG",
			"license": "Gluttony",
			"license_level": 3,
			"mount": "Superheavy",
			"type": "Cannon",
			"tags": [
				{
					"id": "tg_reliable",
					"val": 4
				},
				{
					"id": "tg_heat_self",
					"val": 2
				}
			],
			"range": [
				{
					"type": "Range",
					"val": 15
				}
			],
			"damage": [
				{
					"type": "Energy",
					"val": "4d6+4"
				}
			],
			"effect": "当你发射此武器时，必须从你机甲上的其他系统中共消耗 <b>2 次受限使用次数</b>，否则摧毁此武器。",
			"description": "警告：正反物质湮灭反应期间及之后，炮口、管路、排气口与外层护盾可能处于极高温状态。"
		},
		{
			"id": "mw_ls_trace_pistol",
			"name": "Trace Pistol",
			"zh_name": "曳光手枪",
			"source": "DFG",
			"license": "Lust",
			"license_level": 1,
			"mount": "Auxiliary",
			"type": "CQB",
			"tags": [],
			"range": [
				{
					"type": "Range",
					"val": 5
				},
				{
					"type": "Threat",
					"val": 3
				}
			],
			"damage": [
				{
					"type": "Kinetic",
					"val": "1d3"
				}
			],
			"effect": "<b>命中时</b>：对目标<b>射程 2</b>内的另一名敌对角色造成 <b>1 动能伤害</b>。",
			"description": "这件武器外表看起来和普通袖珍手枪别无二致，秘诀在于内置电路与特种弹药的协同运作。向目标开火时，机载处理器会精密校准曳光弹头的自旋与入射角，确保跳弹精准弹射到能造成最大杀伤之处。"
		},
		{
			"id": "mw_ls_arc_rifle",
			"name": "Arc Rifle",
			"zh_name": "电弧步枪",
			"source": "DFG",
			"license": "Lust",
			"license_level": 2,
			"mount": "Main",
			"type": "Rifle",
			"tags": [],
			"range": [
				{
					"type": "Range",
					"val": 10
				}
			],
			"damage": [
				{
					"type": "Energy",
					"val": "1d3+2"
				}
			],
			"effect": "<b>命中时</b>：目标<b>爆发 1</b>范围内的所有目标承受 <b>1 能量伤害</b>。",
			"description": "这把枪简直让人触电般着迷……而且真的火花四溅！"
		},
		{
			"id": "mw_ls_impulse_launcher",
			"name": "Impulse Launcher",
			"zh_name": "脉冲发射器",
			"source": "DFG",
			"license": "Pride",
			"license_level": 1,
			"mount": "Main",
			"type": "Launcher",
			"tags": [],
			"range": [
				{
					"type": "Range",
					"val": 10
				},
				{
					"type": "Blast",
					"val": 1
				}
			],
			"damage": [
				{
					"type": "Energy",
					"val": "1d3+1"
				}
			],
			"description": "战斗最首要也最基本的原则，就是给对手留下最深刻的印象。覆灭集团的脉冲式激光弹束呼啸奔向落点，以密集的能量火力轰炸整片区域，瞬间吸引所有目光并削弱成群结队的敌人。"
		},
		{
			"id": "mw_ls_microwave_projector",
			"name": "Microwave Projector",
			"zh_name": "微波投射器",
			"source": "DFG",
			"license": "Pride",
			"license_level": 2,
			"mount": "Auxiliary",
			"type": "Rifle",
			"tags": [],
			"range": [
				{
					"type": "Range",
					"val": 10
				}
			],
			"damage": [
				{
					"type": "Energy",
					"val": 1
				},
				{
					"type": "Heat",
					"val": 1
				}
			],
			"effect": "此武器对抗<b>生物（Biological）</b>角色时获得<b>穿甲（AP）</b>标签。",
			"description": "归根结底，你能干出最拉风的事莫过于把敌人的机甲变成你的烟火秀。射线本身肉眼不可见，可一台接一台火花四溅、短路冒烟的敌方机甲却绝对耀眼夺目。"
		},
		{
			"id": "mw_ls_brightburn_blasters",
			"name": "Brightburn Blasters",
			"zh_name": "耀灼爆能枪",
			"source": "DFG",
			"license": "Pride",
			"license_level": 3,
			"mount": "Auxiliary",
			"type": "CQB",
			"tags": [],
			"range": [
				{
					"type": "Range",
					"val": 5
				},
				{
					"type": "Threat",
					"val": 2
				}
			],
			"damage": [
				{
					"type": "Energy",
					"val": "1d3"
				}
			],
			"effect": "<b>命中时</b>：目标将所有其他角色视为拥有<b>软性掩护（Soft Cover）</b>，持续至其回合结束。",
			"description": "干扰与致盲艺术的终极杰作。这些高能充能手枪会在空气中拖出数秒不散的电离尾迹，迸发刺目强光。守在屏幕前的观众大饱眼福、惊叹特效华丽，而困在驾驶舱里的敌人却只能在连绵不断的频闪与残影中拼命辨认方向。"
		},
		{
			"id": "mw_ls_nanite_focus",
			"name": "Nanite Focus",
			"zh_name": "纳米聚焦巢房",
			"source": "DFG",
			"license": "Sloth",
			"license_level": 2,
			"mount": "Main",
			"type": "Nexus",
			"tags": [
				{
					"id": "tg_smart"
				}
			],
			"range": [
				{
					"type": "Range",
					"val": 15
				}
			],
			"damage": [
				{
					"type": "Kinetic",
					"val": "1d3"
				}
			],
			"effect": "此前每连续有一个回合使用此武器攻击同一目标，此武器便获得 <b>+1 准度</b>与 <b>+2 伤害</b>（最高累加至 <b>+4 准度</b>与 <b>+8 伤害</b>）。如果你攻击了新目标、迫使任何其他敌人进行豁免，或你在自己回合中未使用此武器攻击，这些加值便重置为 0。",
			"description": "专注，重复。反正你拥有这世上全部的时间；这件武器盯着同一个目标打得越久，威力就越是惊人。"
		},
		{
			"id": "mw_ls_grand_hammer",
			"name": "Grand Hammer",
			"zh_name": "巨锤",
			"source": "DFG",
			"license": "Sloth",
			"license_level": 3,
			"mount": "Superheavy",
			"type": "Melee",
			"tags": [],
			"range": [
				{
					"type": "Threat",
					"val": 2
				}
			],
			"damage": [
				{
					"type": "Kinetic",
					"val": "4d6"
				}
			],
			"effect": "作为<b>完整动作</b>，你可以迫使你<b>威胁</b>范围内的所有敌人进行一次<b>机体豁免</b>，失败则承受 <b>2d6 动能伤害</b>并被直接击退远离你 <b>2 格</b>（豁免成功则伤害减半，且击退距离减至 <b>1 格</b>）。",
			"description": "“懒惰”骨架的标志性武器在结构上简单到粗暴——说白了就是一大块密度惊人的实心金属锭，专配合这台骨架的恐怖力量打造而成。两者合璧所形成的威势理所当然地令敌人胆寒：被一台敌对的“懒惰”贴身堵住，几乎等同于当场灰飞烟灭。即便落在别人手里，它也依然是一大坨令人痛彻心扉的物理课教具。"
		},
		{
			"id": "mw_ls_whirlwind_blade",
			"name": "Whirlwind Blade",
			"zh_name": "旋风刃",
			"source": "DFG",
			"license": "Wrath",
			"license_level": 1,
			"mount": "Main",
			"type": "Melee",
			"tags": [],
			"range": [
				{
					"type": "Threat",
					"val": 2
				}
			],
			"damage": [
				{
					"type": "Kinetic",
					"val": "1d6"
				}
			],
			"effect": "每当你使用此武器发动<b>守望（Overwatch）</b>攻击时，该次攻击变为一次<b>爆发 2</b>攻击。",
			"description": "“暴怒”的基础武装之一是一柄修长的中空单手剑，剑身内部灌注着少量高密度流体。一旦挥舞得当，流体便会瞬间涌向剑尖，赋予每一斩远超其外表的沉重威力与回旋力道。"
		},
		{
			"id": "mw_ls_firebrand",
			"name": "Firebrand",
			"zh_name": "火炬激光",
			"source": "DFG",
			"license": "Wrath",
			"license_level": 2,
			"mount": "Main",
			"type": "CQB",
			"tags": [
				{
					"id": "tg_ap"
				}
			],
			"range": [
				{
					"type": "Line",
					"val": 4
				}
			],
			"damage": [
				{
					"type": "Energy",
					"val": "1d3+1"
				}
			],
			"description": "这套大功率激光投射阵列能迸发出一道宛如利刃的相干光束，但失焦极快。在实验室灭火系统第四次被它触发之后，研发技术员们立刻就定好了它的名字。"
		},
		{
			"id": "mw_ls_shockwave_cannon",
			"name": "Shockwave Cannon",
			"zh_name": "冲击波加农炮",
			"source": "DFG",
			"license": "Wrath",
			"license_level": 3,
			"mount": "Heavy",
			"type": "CQB",
			"tags": [
				{
					"id": "tg_loading"
				}
			],
			"range": [
				{
					"type": "Cone",
					"val": 5
				},
				{
					"type": "Threat",
					"val": 2
				}
			],
			"damage": [
				{
					"type": "Explosive",
					"val": "2d6"
				}
			],
			"effect": "<b>会心一击时</b>：目标陷入<b>离散（Shredded）</b>，持续至其下个回合结束。",
			"description": "如果要把挡路的一切统统轰成渣，没有什么比一道排山倒海的震荡冲击波更称手了——它能瞬间碾压敌人、清空整片区域。"
		},
		{
			"id": "mw_ls_aggression",
			"name": "Aggression",
			"zh_name": "侵攻",
			"mount": "Main",
			"type": "CQB",
			"range": [
				{
					"type": "Range",
					"val": 5
				},
				{
					"type": "Threat",
					"val": 3
				}
			],
			"damage": [
				{
					"type": "Kinetic",
					"val": "1d3+1"
				}
			],
			"tags": [],
			"effect": "此武器对抗你本轮已经攻击过的目标时获得<b>穿甲（AP）</b>标签。"
		}
	],
	"systems": [
		{
			"id": "ms_ls_inertial_field",
			"name": "Inertial Field",
			"zh_name": "惯性力场",
			"source": "DFG",
			"license": "Acedia",
			"license_level": 1,
			"type": "System",
			"sp": 1,
			"tags": [],
			"effect": "你机甲<b>爆发 2</b>范围内的地形与<b>可展开物（Deployables）</b>对所有伤害具有<b>抗性（Resistance）</b>。",
			"description": "这项引擎改装所产生的重力场委婉地说也颇为反常。它并不会将万物吸向自身，而是让一切物质各自向……它们自身聚拢。尽管这对机甲骨架几乎没有实际效用，但对墙壁与岩石而言却是另一回事了。"
		},
		{
			"id": "ms_ls_claymore",
			"name": "Claymore",
			"zh_name": "阔剑地雷",
			"source": "DFG",
			"license": "Avarice",
			"license_level": 1,
			"type": "System",
			"sp": 3,
			"tags": [
				{
					"id": "tg_mine"
				},
				{
					"id": "tg_unique"
				},
				{
					"id": "tg_limited",
					"val": 2
				}
			],
			"effect": "当一名角色触发此地雷时，它以触发者为中心在<b>锥形 3</b>区域内引爆。受影响区域内的角色必须通过一次<b>机体豁免</b>，否则承受 <b>3d6 爆炸伤害</b>；豁免成功则伤害减半。",
			"description": "“此面向敌”"
		},
		{
			"id": "ms_ls_impulse_charge",
			"name": "Impulse Charge",
			"zh_name": "脉冲装药",
			"source": "DFG",
			"license": "Avarice",
			"license_level": 2,
			"type": "System",
			"sp": 2,
			"tags": [
				{
					"id": "tg_limited",
					"val": 3
				},
				{
					"id": "tg_unique"
				},
				{
					"id": "tg_grenade"
				},
				{
					"id": "tg_mine"
				}
			],
			"effect": "你可以消耗此系统的 1 次使用次数以施展以下效果之一：<br>• <b>脉冲榴弹（Impulse Grenade，榴弹，射程 10，溅射 1）</b>：落入区域内的任意角色必须通过一次<b>机体豁免</b>，否则被直接推离爆心 <b>2 格</b>（若目标正处于爆心，则由你决定方向）。以此方式被推撞至另一名角色或地形上的角色会陷入<b>伏卧（Prone）</b>。<br>• <b>脉冲地雷（Impulse Mine，地雷，爆发 1）</b>：受影响区域内的任意角色必须通过一次<b>机体豁免</b>，否则被直接推离地雷 <b>3 格</b>并承受 <b>1d6 伤害</b>（注：原文未注明伤害类型）。以此方式被推撞至另一名角色或地形上的角色会陷入<b>伏卧（Prone）</b>。",
			"description": "这套独特核心能释放一阵宽广的动能爆发，通常不会对受害者造成太大伤害……至少不是直接造成的。"
		},
		{
			"id": "ms_ls_remote_detonator_system",
			"name": "Remote Detonator System",
			"zh_name": "遥控起爆系统",
			"source": "DFG",
			"license": "Avarice",
			"license_level": 3,
			"type": "System",
			"sp": 2,
			"tags": [
				{
					"id": "tg_unique"
				}
			],
			"effect": "每当你发射或布设一枚地雷时，你可以将其指定为装有<b>遥控起爆器（Remote Detonator）</b>。这些地雷不再因近炸而引爆；取而代之的是，一旦它们正常进入待发状态，你可以作为<b>快速动作</b>引爆任意数量你已部署且经此改装的<b>地雷</b>。由你选择这些<b>地雷</b>范围内的哪一名敌人视为触发者，且该敌人在对抗由此动作强迫的任何豁免时承受 <b>+1 难度</b>。",
			"description": "稳住，别急……"
		},
		{
			"id": "ms_ls_legion_class_nhp",
			"name": "LEGION Class NHP",
			"zh_name": "军团级 NHP",
			"source": "DFG",
			"license": "Avarice",
			"license_level": 3,
			"type": "AI",
			"sp": 3,
			"tags": [
				{
					"id": "tg_heat_self",
					"val": 2
				},
				{
					"id": "tg_unique"
				},
				{
					"id": "tg_ai"
				}
			],
			"effect": "你的机甲获得 <b>AI</b> 特性与<b>军团协定（LEGION Protocol）</b>。",
			"actions": [
				{
					"name": "军团协定",
					"activation": "Protocol",
					"tags": [
						{
							"id": "tg_protocol"
						},
						{
							"id": "tg_heat_self",
							"val": 2
						}
					],
					"detail": "在你的回合结束时，掷 <b>1d6</b>。你必须立刻作为<b>自由动作</b>执行对应结果指定的动作（其余规则如交战与状态限制仍照常遵守）。若你无法执行，则承受 <b>2 热度</b>。由此引发的任何攻击必须以除你自己以外的角色或<b>可展开物</b>为目标，不能攻击地形：<br>• <b>1</b> — 执行一次<b>扫描（Scan）</b>或<b>搜索（Search）</b>动作<br>• <b>2</b> — 发动一次<b>交火（Skirmish）</b>攻击<br>• <b>3</b> — 发动一次<b>入侵（Invade）</b>攻击<br>• <b>4</b> — 执行<b>推进（Boost）</b>，至少移动你<b>速度</b>的一半距离<br>• <b>5</b> — 使用你机甲上任意一个可作为<b>快速动作</b>激活的非攻击型系统<br>• <b>6</b> — 执行一次<b>稳住阵脚（Stabilize）</b>动作"
				}
			],
			"description": "覆灭集团的间谍行动从未成功窃取过完整的 NHP——针对它们的安保实在太严密，招致关注与警报的风险也实在太高。不过，他们倒经常带着零碎代码和空棺匣满载而归。最终，他们攒够了来自各色 NHP 的碎片，足以编译成一个整体。覆灭集团打造了一具加固加密的混合棺匣，放任拼合后的源代码自行层流凝聚成统一意识，再将成品重新套上枷锁。其产物便是“军团（LEGION）”——众声喧哗、多才多艺，却也时常把使用者扯向四面八方。\n\n军团级 NHP 的性格变幻莫测。每当你刚摸清这一代迭代体的古怪脾性，它就会彻底变副模样。它永远会执行自己认为最符合当下战局的行动——只是这行动未必合驾驶员心意，也未必是驾驶员以为它会做的事。"
		},
		{
			"id": "ms_ls_passive_receivers",
			"name": "Passive Receivers",
			"zh_name": "被动接收器",
			"source": "DFG",
			"license": "Envy",
			"license_level": 1,
			"type": "System",
			"sp": 2,
			"tags": [
				{
					"id": "tg_unique"
				}
			],
			"effect": "每当<b>射程 25</b>且视线内的一名角色豁免失败或记录<b>反应堆压力（Reactor Stress）</b>时，其视为处于你的<b>感应</b>范围内，持续至你的下个回合结束。",
			"description": "搜集数据的第一种手段就是静静观察。藏身暗处，调准频道，绝不让对方察觉你是如何套走情报的。只要他们管不好自身的辐射外泄，这活儿就会轻松得多。"
		},
		{
			"id": "ms_ls_wide_area_lidar_emitters",
			"name": "Wide-Area LIDAR Emitters",
			"zh_name": "广域激光雷达发射器",
			"source": "DFG",
			"license": "Envy",
			"license_level": 1,
			"type": "System",
			"sp": 1,
			"tags": [
				{
					"id": "tg_unique"
				},
				{
					"id": "tg_limited",
					"val": 2
				}
			],
			"effect": "<b>1/轮</b>：当你执行<b>扫描（Scan）</b>动作时，你可以改为对以你<b>感应</b>范围内一点为中心的<b>溅射 1</b>区域内所有目标执行扫描（而非单个目标）。你必须对所有受影响目标询问相同类型的情报。",
			"description": "有时获取传感器读数就像屏息窃听。激光雷达阵列可不这样：它们以可见光谱之外的激光脉冲反复频闪扫描目标，纤毫毕现地解析回波。这款变体用信号淹没整片区域，让使用者能够成块批量处理其中一切目标，而非逐个排查。"
		},
		{
			"id": "ms_ls_jealousy_lockout_code_set",
			"name": "Jealousy Lockout Code Set",
			"zh_name": "妒忌封锁代码集",
			"source": "DFG",
			"license": "Envy",
			"license_level": 2,
			"type": "Tech",
			"sp": 3,
			"tags": [
				{
					"id": "tg_unique"
				},
				{
					"id": "tg_quick_tech"
				},
				{
					"id": "tg_invade"
				}
			],
			"effect": "获得以下<b>入侵（Invade）</b>选项：<br>• <b>加密锁死（Encrypt）</b>：你的目标直到其下个回合结束前无法使用其骨架上的所有非武器<b>系统</b>与<b>特性（Traits）</b>。此选项对每名角色<b>1/场景</b>，且仅可用于敌对角色。<br>• <b>子程序覆写（Subroutines）</b>：你选择目标上的一件武器，该武器失去<b>抛射（Arcing）</b>、<b>导引（Seeking）</b>与<b>智慧（Smart）</b>标签，持续至其下个回合结束。",
			"description": "背后的思路简单粗暴：抢走目标的设备驱动，覆写成一份一无是处的通用垃圾版本。既然我得不到，你也休想用。"
		},
		{
			"id": "ms_ls_iff_overrides",
			"name": "IFF Overrides",
			"zh_name": "敌我识别覆写",
			"source": "DFG",
			"license": "Envy",
			"license_level": 3,
			"type": "Tech",
			"sp": 2,
			"tags": [
				{
					"id": "tg_unique"
				},
				{
					"id": "tg_quick_tech"
				},
				{
					"id": "tg_invade"
				}
			],
			"effect": "获得以下<b>入侵（Invade）</b>选项：<br>• <b>识表覆写（Table Override）</b>：目标陷入<b>受扰（Jammed）</b>。目标每回合结束时可进行一次<b>系统豁免</b>以结束此效果，且之前每次尝试失败都会令后续豁免获得 <b>+1 准度</b>。你每场景仅可使用一次此入侵选项。<br>• <b>特征复制（Copycode）</b>：目标及其盟友视你处于<b>匿迹（Hidden）</b>状态，该状态按常规匿迹规则失去，但你无需掩护即可维持此匿迹状态。",
			"description": "他们的财产已被没收，他们的武器归你所有。现在，他们甚至连自己的面孔——那份让盟友辨识彼此的识别特征——都保不住了。他们连自家数据库都信不过，再也分不清谁是友、谁是敌。"
		},
		{
			"id": "ms_ls_munin_class_nhp",
			"name": "MUNIN Class NHP",
			"zh_name": "穆宁级 NHP",
			"source": "DFG",
			"license": "Envy",
			"license_level": 3,
			"type": "AI",
			"sp": 3,
			"tags": [
				{
					"id": "tg_unique"
				},
				{
					"id": "tg_heat_self",
					"val": 2
				},
				{
					"id": "tg_ai"
				}
			],
			"effect": "你的机甲获得 <b>AI</b> 特性与<b>记忆（Memory）</b>反应。",
			"actions": [
				{
					"name": "记忆",
					"activation": "Reaction",
					"frequency": "1/round",
					"trigger": "你或<b>感应</b>范围内的一名盟友被一次武器攻击命中或未命中。",
					"tags": [
						{
							"id": "tg_reaction"
						},
						{
							"id": "tg_round",
							"val": 1
						},
						{
							"id": "tg_heat_self",
							"val": 2
						}
					],
					"detail": "触发该反应的角色免疫那次攻击除伤害与<b>热度</b>以外的一切效果。"
				}
			],
			"description": "穆宁级 NHP 最初衍生自专司编目与关联情报资源的管理型 NHP，曾负责指挥成套伙伴/礼宾单元、代理体以及人类情报专员。搭载于机甲上后，它能高亮标出并推演来袭攻击的异常特征，与已知受害机型配置交叉比对，令目标得以规避大部分原本直奔其要害而来的效果，瞬间拉平战局。\n\n穆宁级 NHP 谨严细致、精准无误，搜罗每一丝情报碎片并妥善归档，一接入万物网便立刻上传至对应数据库。它们对蓄意犯蠢或毁坏知识抱有极端反感——包括在研究完成前就把研究样本给毁了。"
		},
		{
			"id": "ms_ls_blast_plating",
			"name": "Blast Plating",
			"zh_name": "爆轰护板",
			"source": "DFG",
			"license": "Gluttony",
			"license_level": 1,
			"type": "System",
			"sp": 2,
			"tags": [
				{
					"id": "tg_unique"
				},
				{
					"id": "tg_limited",
					"val": 6
				}
			],
			"effect": "<b>1/轮</b>，作为<b>反应</b>，每当你或<b>射程 3</b>内的一名盟友被一次攻击命中时，你可以赋予目标 1 点或更多<b>装甲</b>（最高提升至 <b>4</b>），持续至其下个回合结束。此增益对本次触发攻击即时生效，并消耗等同于你所赋予装甲点数的使用次数。",
			"description": "要论设计简洁，这已经简单到极致了：把一块烧蚀拦截板装在爆破发射器上，迎着来袭火力轰出去，炸出一片足以弹开一切攻击的碎屑云。"
		},
		{
			"id": "ms_ls_reuptake_chamber",
			"name": "Reuptake Chamber",
			"zh_name": "再摄取舱",
			"source": "DFG",
			"license": "Gluttony",
			"license_level": 2,
			"type": "System",
			"sp": 3,
			"tags": [
				{
					"id": "tg_unique"
				}
			],
			"effect": "你可以回收自己布设在战场上的物件。<b>2/场景</b>，当你与一枚由你布设且尚未引爆的<b>地雷</b>相邻，或与一架由你控制且未被摧毁的<b>无人机</b>相邻时，你可以作为<b>快速动作</b>将其回收。这会将其从战场上移除，且若它属于<b>受限</b>系统，则恢复 1 次使用次数。只要你在刚进入相邻位置时立刻执行此动作进行回收，便不会触发你布设的<b>地雷</b>。",
			"description": "物尽其用，绝不浪费。"
		},
		{
			"id": "ms_ls_carrion_system",
			"name": "CARRION System",
			"zh_name": "腐肉系统",
			"source": "DFG",
			"license": "Gluttony",
			"license_level": 3,
			"type": "Tech",
			"sp": 2,
			"tags": [
				{
					"id": "tg_unique"
				},
				{
					"id": "tg_quick_tech"
				}
			],
			"effect": "你令<b>感应</b>范围内的一处<b>残骸（Wreck）</b>在<b>爆发 1</b>范围内引爆。受影响区域内的其他角色必须通过一次<b>敏捷豁免</b>，否则承受 <b>2d6 爆炸伤害</b>并陷入<b>缓慢（Slowed）</b>，持续至其下个回合结束；豁免成功则伤害减半且不陷入<b>缓慢</b>。这会摧毁该残骸并将其从战场上移除。",
			"description": "退出战斗的东西并未真正消逝，还早着呢。哪怕是昔日鲜活金属化作的残渣，在有备之人眼中也不过是一份待用的资源。"
		},
		{
			"id": "ms_ls_scramble",
			"name": "Scramble",
			"zh_name": "神经扰乱",
			"source": "DFG",
			"license": "Lust",
			"license_level": 1,
			"type": "System",
			"sp": 2,
			"tags": [
				{
					"id": "tg_unique"
				}
			],
			"effect": "每当你成功命中任何一次<b>科技攻击</b>时，你还可以将目标朝任意方向推动 <b>1 格</b>。",
			"description": "尽管“色欲”骨架天生围绕本能级动作设计，但鲜有其他骨架能承受运动控制系统被如此强行超频。通过刺激特定接收节点，它们能迫使目标在夺回控制权前不由自主地在战场上踉跄迈步。"
		},
		{
			"id": "ms_ls_monomania",
			"name": "Monomania",
			"zh_name": "偏执狂热",
			"source": "DFG",
			"license": "Lust",
			"license_level": 2,
			"type": "System",
			"sp": 2,
			"tags": [
				{
					"id": "tg_unique"
				}
			],
			"effect": "<b>1/轮</b>：当你消耗<b>锁定（Lock On）</b>时，该目标在当前回合结束时重新获得<b>锁定</b>。",
			"description": "专注——近乎偏执的绝对专注，正是这场游戏的真谛；能做到这一点的人，便能触及任何其他驾驶员都望尘莫及的完美境界。"
		},
		{
			"id": "ms_ls_desire_suite",
			"name": "DESIRE Suite",
			"zh_name": "欲望套件",
			"source": "DFG",
			"license": "Lust",
			"license_level": 3,
			"type": "Tech",
			"sp": 3,
			"tags": [
				{
					"id": "tg_unique"
				},
				{
					"id": "tg_quick_tech"
				},
				{
					"id": "tg_invade"
				}
			],
			"effect": "获得以下<b>入侵（Invade）</b>选项：<br>• <b>迷恋牵引（Attraction）</b>：选择目标 <b>10 格</b>内且位于你<b>感应</b>范围内的一名角色或一块地形。目标在其下个回合结束时承受等同于自身与所选角色或地形之间距离一半的<b>热度</b>（至多 <b>6</b>）。目标知晓此效果。<br>• <b>执念锁定（Obsession）</b>：目标对距离其最近的敌对角色产生执念（若不止一个，由你决定目标）。目标的下一次攻击（除<b>守望</b>攻击外）必须以该角色为目标。此效果持续至其下个回合结束。",
			"description": "无论是在徒步行走还是身处机甲之中，操纵目标的欲望与选项都是操控术的入门第一课。这套强力代码会覆写目标机甲的内部优先级算法，强迫其执行驾驶员压根没想过的行动。"
		},
		{
			"id": "ms_ls_camera_drone",
			"name": "Camera Drone",
			"zh_name": "摄像无人机",
			"source": "DFG",
			"license": "Pride",
			"license_level": 1,
			"type": "Drone",
			"sp": 2,
			"tags": [
				{
					"id": "tg_unique"
				},
				{
					"id": "tg_quick_action"
				},
				{
					"id": "tg_drone"
				}
			],
			"effect": "此系统在你的<b>感应</b>范围内任意位置发射一架<b>摄像无人机</b>。你同一时间至多只能拥有一架激活的摄像无人机。摄像无人机可以<b>悬浮（Hover）</b>，并可作为<b>快速动作</b>移动至你<b>感应</b>范围内的任意位置。无人机展开一片<b>爆发 5</b>区域：任何将摄像无人机纳入自身<b>感应</b>范围内的盟友角色，在执行<b>科技动作</b>时，均将受影响区域内的所有角色视为处于视线与<b>感应</b>范围内。此外，以受影响区域内敌对角色为目标的攻击获得<b>抛射（Arcing）</b>标签。",
			"deployables": [
				{
					"name": "摄像无人机",
					"type": "Drone",
					"activation": "Quick",
					"size": 0.5,
					"hp": 5,
					"evasion": 10,
					"edef": 10,
					"detail": "此系统在你的<b>感应</b>范围内任意位置发射一架<b>摄像无人机</b>。你同一时间至多只能拥有一架激活的摄像无人机。摄像无人机可以<b>悬浮（Hover）</b>，并可作为<b>快速动作</b>移动至你<b>感应</b>范围内的任意位置。无人机展开一片<b>爆发 5</b>区域：任何将摄像无人机纳入自身<b>感应</b>范围内的盟友角色，在执行<b>科技动作</b>时，均将受影响区域内的所有角色视为处于视线与<b>感应</b>范围内。此外，以受影响区域内敌对角色为目标的攻击获得<b>抛射（Arcing）</b>标签。"
				}
			],
			"description": "一方面，俯瞰全局或窥视转角向来是实用伎俩；另一方面，全程录影以便实况转播、顺带替自己盯着背后也同样妙用无穷。尽管许多人嘲笑这不过是虚荣的噱头或自封电影导演的玩具，只要运用得当，它同样能够扭转战局。"
		},
		{
			"id": "ms_ls_chromite_core_detonators",
			"name": "CHROMITE Core Detonators",
			"zh_name": "铬铁核心起爆器",
			"source": "DFG",
			"license": "Pride",
			"license_level": 2,
			"type": "System",
			"sp": 3,
			"tags": [
				{
					"id": "tg_limited",
					"val": 2
				},
				{
					"id": "tg_unique"
				},
				{
					"id": "tg_grenade"
				},
				{
					"id": "tg_mine"
				}
			],
			"effect": "你可以消耗此系统的 1 次使用次数以施展以下效果之一：<br>• <b>铬铁榴弹（CHROMITE Grenade，榴弹，射程 5）</b>：目标必须通过一次<b>系统豁免</b>，否则陷入<b>受损（Impaired）</b>与<b>缓慢（Slowed）</b>，持续至其下个回合结束。若目标原本已处于<b>受损</b>状态，则豁免失败时改为陷入<b>晕眩（Stunned）</b>，持续至其下个回合结束。同一名敌人每场景至多只能以此方式陷入<b>晕眩</b>一次。<br>• <b>铬铁地雷（CHROMITE Emplacement，地雷，爆发 1）</b>：受影响区域内的角色必须通过一次<b>系统豁免</b>，否则直到其下个回合结束前将所有其他角色视为<b>隐形（Invisible）</b>。",
			"description": "与许多军械一样，这件装备最初也脱胎于普通榴弹。但本系统没有使用常规炸药，而是采用链式引爆的多光谱频闪照明弹，并辅以声学与热能干扰。它连机甲底盘的漆都刮不花，但对敌方传感器来说可就没这么温柔了。"
		},
		{
			"id": "ms_ls_uplink_array",
			"name": "Uplink Array",
			"zh_name": "上行阵列",
			"source": "DFG",
			"license": "Pride",
			"license_level": 3,
			"type": "Tech",
			"sp": 2,
			"tags": [
				{
					"id": "tg_quick_tech"
				},
				{
					"id": "tg_unique"
				}
			],
			"effect": "你在<b>爆发 3</b>范围内释放一阵巨大的宽频静电脉冲。受影响区域内的所有角色必须通过一次<b>系统豁免</b>，否则失去<b>匿迹（Hidden）</b>、无法进入<b>匿迹</b>或受益于<b>隐形（Invisible）</b>，持续至其下个回合结束，并获得<b>锁定（Lock On）</b>。你同样失去<b>匿迹</b>、无法进入<b>匿迹</b>或受益于<b>隐形</b>，持续至下个回合结束（原文作“their next turn”），并获得<b>锁定</b>。",
			"description": "有时候，揪出敌人最好的办法就是把发射功率拧到最大，然后看谁吓得一哆嗦。这招往往特别引人注目。"
		},
		{
			"id": "ms_ls_earthshaker_module",
			"name": "Earthshaker Module",
			"zh_name": "撼地模块",
			"source": "DFG",
			"license": "Sloth",
			"license_level": 1,
			"type": "System",
			"sp": 2,
			"tags": [
				{
					"id": "tg_unique"
				},
				{
					"id": "tg_protocol"
				}
			],
			"effect": "此系统仅可安装于<b>大小 2</b> 或更大的机甲。与你相邻的空间对除你以外的所有角色均视为<b>困难地形</b>。如果你踏上某个物体或地形，其承受 <b>10 穿甲动能伤害</b>（同一物体或地形每轮至多以此方式承受一次伤害）。此系统可作为<b>协定</b>开启或关闭。",
			"description": "有些时候，你只需要把脚跺得再重一点。",
			"min_size": 2
		},
		{
			"id": "ms_ls_guardian_impulse",
			"name": "Guardian Impulse",
			"zh_name": "守护脉冲",
			"source": "DFG",
			"license": "Sloth",
			"license_level": 2,
			"type": "System",
			"sp": 2,
			"tags": [
				{
					"id": "tg_unique"
				},
				{
					"id": "tg_reaction"
				},
				{
					"id": "tg_round",
					"val": 1
				},
				{
					"id": "tg_heat_self",
					"val": 2
				}
			],
			"effect": "作为<b>反应</b>，每当一名相邻盟友即将遭到攻击时，你可以强迫该次攻击改为以你为目标。你必须察觉到该次攻击，且你必须是该次攻击的合法目标。",
			"description": "“懒惰”骨架行动缓慢的短板在于，它有时很难及时护住盟友——一条无法拦截火力的战线支柱作用终究有限。这股脉冲将货真价实的局部重力扭曲与突发电子信号重定向合二为一，让机甲即便并非预定目标也能替友军硬吃下扑面而来的攻势。"
		},
		{
			"id": "ms_ls_naptime",
			"name": "NAPTIME",
			"zh_name": "午憩引擎",
			"source": "DFG",
			"license": "Sloth",
			"license_level": 3,
			"type": "System",
			"sp": 4,
			"tags": [
				{
					"id": "tg_unique"
				}
			],
			"effect": "每当你消耗<b>维修点数（Repairs）</b>时，少消耗 1 点（最低为 1）。当你执行<b>稳住阵脚（Stabilize）</b>时，你在下个回合结束前针对下一次来袭攻击的所有伤害、<b>热度</b>与<b>燃烧</b>获得<b>抗性（Resistance）</b>。你同一时间至多只能受益于该效果的一个实例。",
			"description": "善用休整与维修周期者，终将笑到最后。“纳米增强主调校内部维护引擎（NAPTIME）”应运而生——这套系统确保每一千克维修材料的潜能都能被压榨到极致。"
		},
		{
			"id": "ms_ls_chess_system",
			"name": "CHESS System",
			"zh_name": "连续热交换系统",
			"source": "DFG",
			"license": "Wrath",
			"license_level": 1,
			"type": "System",
			"sp": 2,
			"tags": [
				{
					"id": "tg_unique"
				}
			],
			"effect": "在你的每个回合结束时，你可以增加或减少至多 <b>2 热度</b>。如果你使用<b>稳住阵脚（Stabilize）</b>动作排热，则在剩余场景中禁用此系统。",
			"description": "“暴怒”骨架的日程表上压根没有“浪费时间”这一项。为此，覆灭集团实验室研发出了“连续热交换系统系列（CHESS）”——一套独特的密封阀与散热口组合，将核心温控化作永不停歇的常态作业。"
		},
		{
			"id": "ms_ls_expansion_inclusion_module",
			"name": "Expansion/Inclusion Module",
			"zh_name": "扩张/包容模块",
			"source": "DFG",
			"license": "Wrath",
			"license_level": 2,
			"type": "System",
			"sp": 1,
			"tags": [],
			"effect": "每当你使用<b>线形（Line）</b>、<b>溅射（Blast）</b>、<b>爆发（Burst）</b>或<b>锥形（Cone）</b>武器发动攻击时，你可以额外选择一名与受影响空间相邻、且尚未被该区域覆盖的敌人，如同其身处原影响区域内一般对其掷一次攻击骰。此次攻击掷骰承受 <b>+1 难度</b>。",
			"description": "只需一记迅捷而精准的拧身、突刺、变线或急甩，原本自以为身处射界之外的敌人就会猛然发现自己正撞在枪口上。"
		},
		{
			"id": "ms_ls_momentum_crash",
			"name": "Momentum Crash",
			"zh_name": "动量冲撞",
			"source": "DFG",
			"license": "Wrath",
			"license_level": 3,
			"type": "System",
			"sp": 2,
			"tags": [
				{
					"id": "tg_unique"
				},
				{
					"id": "tg_reaction"
				},
				{
					"id": "tg_round",
					"val": 1
				}
			],
			"effect": "<b>触发</b>：<b>射程 5</b>内的一名敌对角色被摧毁。<br><b>效果</b>：你移动至多 <b>3 格</b>。此移动忽略交战，且可穿过被敌人占据的空间（但不能在那些空间中结束移动）。",
			"description": "“任何加速度来源我们都欢迎——尤其是这一种。”"
		},
		{
			"id": "ms_ls_charity_expanded_compartment",
			"name": "Expanded Compartment (Escort Rig)",
			"zh_name": "扩容隔舱（护航挂架）",
			"type": "System",
			"sp": 0,
			"tags": [],
			"effect": "“仁爱”免费获得<b>扩容隔舱（Expanded Compartment）</b>系统的收益，不消耗 SP，可额外容纳一名人类乘客或等价体积货物。该系统安装在“仁爱”上时无法被摧毁。若“仁爱”被摧毁，扩容隔舱及其内部乘员或物品会朝驾驶员选择的方向弹射 10 格。"
		}
	],
	"mods": [
		{
			"id": "wm_ls_white_phosphorus_rounds",
			"name": "White Phosphorus Rounds",
			"zh_name": "白磷弹药",
			"source": "DFG",
			"license": "Acedia",
			"license_level": 2,
			"sp": 2,
			"tags": [
				{
					"id": "tg_unique"
				}
			],
			"effect": "选择一件武器。除其常规伤害外，<b>1/轮</b>，当你使用安装此改装的武器命中一名角色时，你可以作为<b>快速动作</b>激活此改装，令其承受等同于其当前<b>燃烧</b>值的<b>热度</b>（至多 <b>4 热度</b>）。直到该目标下个回合结束前，其用于清除<b>燃烧</b>的检定与豁免承受 <b>+1 难度</b>。",
			"description": "这些储液罐会在命中时向敌人泼洒剧毒化学混合液，对本就饱受烈焰灼烧的敌人落井下石。该改装最初由哈里森军械库（Harrison Armory）研发，但最终因偏好直接打击而未予采用。覆灭集团在目睹实战测试后可没有任何顾虑。"
		},
		{
			"id": "wm_ls_overwhelm_inhibitors",
			"name": "Overwhelm Inhibitors",
			"zh_name": "超载抑制器",
			"source": "DFG",
			"license": "Acedia",
			"license_level": 3,
			"sp": 2,
			"tags": [],
			"effect": "此改装可安装于任意<b>主</b>或<b>重型</b>武器。每场景一次，你可以作为<b>协定（Protocol）</b>对其进行增幅，使其在诸多方面表现得如同<b>超重型</b>武器：它必须作为<b>弹幕（Barrage）</b>动作开火，其<b>射程</b>（若有）<b>+5</b>，且获得 <b>1d6+1 额外伤害</b>。此增幅持续至场景结束或被消耗为止。使用此<b>协定</b>或以此增幅状态开火时，你机甲<b>爆发 1</b>范围内的区域视为<b>软性掩护</b>，持续至你的下个回合开始。",
			"description": "反应堆闪耀强光，溢出的能量卷起漫天尘埃与碎屑。专门铺设的附加通道将这些过载能量精准导入最需要之处——穿过一件原本绝无可能展现如此威势的武器。",
			"allowed_sizes": [
				"Main",
				"Heavy"
			]
		},
		{
			"id": "wm_ls_cupid_mod",
			"name": "CUPID Mod",
			"zh_name": "丘比特改装",
			"source": "DFG",
			"license": "Lust",
			"license_level": 3,
			"sp": 1,
			"tags": [],
			"effect": "被改装的武器获得：“<b>1/轮，命中时</b>：将目标朝任意方向推动 <b>1 格</b>。”",
			"description": "与名字所暗示的恰恰相反，这玩意儿并不会制造爱慕吸引——只是当受害者被一脚踢得跌跌撞撞扑向自己绝非本意的方向时，场面看起来挺像那么回事罢了。"
		},
		{
			"id": "wm_ls_concussive_composites",
			"name": "Concussive Composites",
			"zh_name": "震荡复合材料",
			"source": "DFG",
			"license": "Sloth",
			"license_level": 1,
			"sp": 1,
			"tags": [],
			"effect": "仅可安装于非<b>副</b>级的近战武器。被改装的武器获得：“<b>1/轮，命中时</b>：目标必须通过一次<b>机体豁免</b>，否则直到其下个回合结束前无法通过<b>移动</b>或<b>推进（Boost）</b>脱离与你的交战。”此效果对未与你交战的敌人无效，包括以非移动/推进方式脱离交战的情形。",
			"description": "单凭高密度还不足以让武器击打面发挥最大威力。这项改装用多层吸震倍增复合材料取代了标准打击面，将撞击力成倍回震，把敌人砸得重心尽失、根本别想溜之大吉。",
			"allowed_types": [
				"Melee"
			],
			"allowed_sizes": [
				"Main",
				"Heavy",
				"Superheavy"
			]
		}
	]
};
