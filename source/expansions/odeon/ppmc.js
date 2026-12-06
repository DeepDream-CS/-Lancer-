"use strict";

// 《奥德翁实地指南》（V1.5 中文版）：扶柩者（PPMC）7 部骨架与 42 件牌照装备

const frames = [
	{
		"id": "mf_ode_oseberg",
		"name": "Oseberg",
		"zh_name": "奥塞贝格",
		"source": "PPMC",
		"mechtype": [
			"Striker"
		],
		"pdf_page": 12,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 10,
			"evasion": 10,
			"edef": 6,
			"heatcap": 5,
			"repcap": 4,
			"sensor_range": 5,
			"tech_attack": -2,
			"save": 10,
			"speed": 4,
			"sp": 6
		},
		"mounts": [
			"Aux/Aux",
			"Flex",
			"Heavy"
		],
		"traits": [
			{
				"name": "剖开血脉",
				"description": "每轮一次，奥塞贝格可以抵消单次快速动作、完整动作、豁免或检定上的任意净难度。该抵消在所有准度与难度来源相互抵消之后生效。"
			},
			{
				"name": "流体机动",
				"description": "奥塞贝格不受困难地形影响，且所有以反应形式对其发动的攻击均带有 +1 难度。"
			},
			{
				"name": "重度神经计算整合",
				"description": "从奥塞贝格弃机或下马时，其驾驶员将分别陷入晕眩或受损状态，持续至场景结束。"
			}
		],
		"core_system": {
			"name": "超适应刺激套件",
			"description": "超适应刺激套件（HASS）能够强化并加速驾驶员肌肉与神经系统的可塑性。在 HASS 达到峰值活性时，驾驶员与机甲骨架的构造将变得完全可变，能够随战况需求即时调整肌肉密度、反应神经与神经结构。获得这种适应性的代价，是驾驶员与骨架之间的界限日渐消融。当两者深度融合之际，任何突如其来的分离都可能招致灾难性的后果。",
			"active_name": "自钉棺木",
			"activation": "Protocol",
			"active_effect": "狂躁骰立即调高至 6，且在本场景剩余时间内，所有赋予狂躁骰的点数均翻倍。你解锁「爆发增生」与「认知扩展」两项狂躁加成。<br>• 爆发增生（Explosive Hypertrophy）：奥塞贝格陷入缓慢状态，但获得 +2 装甲（最高不超过 4），且所有近战攻击获得杀绝标签。<br>• 认知扩展（Expanded Cognition）：你的电子防御与回避数值互换，且当你执行锁定快速科技动作时，你可以作为一个自由动作扫描你的目标。",
			"passive_name": "赴死前行",
			"passive_effect": "每个场景开始时，你获得一颗狂躁骰（Mania Die），这是一颗起始数值为 2 的 d6。每当你满足以下任一条件时，狂躁骰数值向上调高 1：<br>• 被攻击命中，或因 NPC 的系统或特征而受到伤害。<br>• 造成一次会心一击。<br>• 将一名 NPC 的 HP 降至 0。<br>上述每项条件每轮各自独立至多使狂躁骰增加一次。<br>每当狂躁骰数值达到 6 时，你可以每轮一次以自由动作获得下列加成之一。一旦选定某项加成，狂躁骰便会在你的每个回合结束时向下调低 2。当狂躁骰即将降至 0（此时重置为 1）、你选择了一项新加成，或你以一项协定将其取消时，当前加成结束。<br>• 疾速（Speed）：只要缓慢与固定并非由你自身的系统、天赋、武器或擒拿所施加，你便免疫这两种状态，且奥塞贝格的基础速度变为 6。<br>• 动量（Momentum）：每当你冲撞或擒拿目标时，你始终视为大小最大的角色。你的冲撞在命中时造成 3 动能伤害并附带击退 3；每当你结束擒拿时，你可以依照击退标签将你的擒拿目标击退 5 格。<br>• 暴力（Violence）：每当你执行弹幕时，你可以作为一个自由动作使用单件非超重型武器发动攻击，命中时造成一半伤害。<br>如果奥塞贝格在正受益于上述任一加成期间、或狂躁骰处于 6 时被摧毁，其驾驶员会立即陷入昏迷状态。"
		},
		"description": "<p>奥塞贝格是霍普坦蒂研发部门的产物，也是扶柩者旗下全能型的突击尖兵底盘。奥塞贝格在其最常身处的高风险交战中如鱼得水，极其擅长随机应变，并以残酷的近距离搏杀死死压制单一目标。无论付出何种代价，都应避免与这台扶柩者骨架进行一对一决斗。</p><p>目前，奥塞贝格的牌照正受到联盟官员的严格管制；部分原因在于它与荷鲁斯（HORUS）样式群（PG）之间存在蛛丝马迹般的相似性，另一部分原因则在于其人机界面游走在现行脱肉体化（DeCorp）技术法规的边缘。据联盟线人透露，奥塞贝格的前代原型——“吕塔”（Lytta）——在这些特质上比当前市售版本走得还要深远得多。</p>"
	},
	{
		"id": "mf_ode_kurgan",
		"name": "Kurgan",
		"zh_name": "库尔干",
		"source": "PPMC",
		"mechtype": [
			"Defender",
			"Controller"
		],
		"pdf_page": 15,
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 2,
			"hp": 8,
			"evasion": 6,
			"edef": 8,
			"heatcap": 4,
			"repcap": 5,
			"sensor_range": 7,
			"tech_attack": 0,
			"save": 10,
			"speed": 4,
			"sp": 7
		},
		"mounts": [
			"Main",
			"Heavy"
		],
		"traits": [
			{
				"name": "守护者",
				"description": "邻接友军可以将库尔干当作硬性掩护使用。"
			},
			{
				"name": "威慑",
				"description": "每轮一次，当视线内的敌人以攻击对库尔干或正受益于库尔干「守护者」特征的友军造成伤害时，你可以执行一次反应，迫使该攻击者在下一次交火或弹幕中的所有攻击掷骰承受 +1 难度。"
			},
			{
				"name": "回声定位套件",
				"description": "库尔干在搜索匿迹目标时的检定获得 +1 准度，且在自身回合中无视感应范围内敌人的隐形状态。"
			}
		],
		"core_system": {
			"name": "D.R.G.N 杀手声波失稳套件",
			"description": "“起初悄无声息。双臂微微发颤，与上战场时的紧张发抖没什么两样。再等片刻，你会感到牙齿与颅骨也开始震颤。再多挑衅命运一会儿，你四肢的哆嗦便会与那曾经护佑着你的五英寸厚痉挛金属再难分彼此。而在这之后，它便会矗立于你抽搐的躯壳之上——一尊肩缀玫瑰的巨人，前来终结你的苦痛。”",
			"active_name": "开启伊克纽蒙之凝视",
			"activation": "Protocol",
			"active_effect": "直至场景结束，你获得以下完整动作：<br>选择视线内的一名敌人。每当该目标在库尔干的视线内开始其回合，或受到库尔干「威慑」特征效果影响时，目标的所有攻击掷骰承受可叠加的 -2 减值。该效果最高可叠加至 -6，并持续至场景结束、目标执行稳住阵脚以重置层数、目标阵亡，或你以完整动作选择一名新目标为止。"
		},
		"description": "<p>作为扶柩者市售底盘中唯一以防御为导向的骨架，库尔干显得颇为另类。尽管扶柩者骨架普遍偏向激进战术与高风险高回报的系统，库尔干的建造初衷却是被动防御与火力压制。</p><p>据称库尔干出自霍普坦蒂研发部门之手，但鉴于他们推出的首款市售骨架——奥塞贝格——乃是扶柩者机械底盘中最具侵略性的一员，这一说法鲜有人信。坊间猜测，库尔干既折射出霍普坦蒂内部的社会转向，也是一次试图打造更具市场亲和力、性格不那么暴烈骨架的尝试。</p>"
	},
	{
		"id": "mf_ode_ossuary",
		"name": "Ossuary",
		"zh_name": "纳骨堂",
		"source": "PPMC",
		"mechtype": [
			"Striker",
			"Controller"
		],
		"pdf_page": 18,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 8,
			"evasion": 8,
			"edef": 6,
			"heatcap": 7,
			"repcap": 4,
			"sensor_range": 5,
			"tech_attack": -1,
			"save": 10,
			"speed": 4,
			"sp": 6
		},
		"mounts": [
			"Main",
			"Heavy"
		],
		"traits": [
			{
				"name": "破障棱角底盘",
				"description": "作为一项协定，纳骨堂可以预备其硬破障系统。处于预备状态期间，在进行标准移动或推进时，纳骨堂只能沿单一笔直路径移动且不可分段移动，但移动路径上的任何物体都将承受 10 AP 动能伤害。若此伤害足以摧毁这些物体，你可以不受阻碍地穿行而过。"
			},
			{
				"name": "滑速机动系统",
				"description": "进入交战状态不会终止纳骨堂的移动。"
			},
			{
				"name": "卓越反应堆",
				"description": "纳骨堂在工程检定与工程豁免中获得 +1 准度。",
				"bonuses": [
					{
						"id": "engineering",
						"accuracy": 1
					}
				]
			}
		],
		"core_system": {
			"name": "PERPETUS 核心反应堆",
			"description": "“关于 PERPETUS，我们什么都不会告诉你们。不管你们开出什么价码、态度有多强硬，我们都毫不在乎。你，还有拉斯沙姆拉上那帮混蛋大可以试着来硬抢。但你们得清楚，我们可不是伏拉多尔人——我们能永远飞下去。”",
			"active_name": "PERPETUS 能量分流：正反馈回路",
			"activation": "Protocol",
			"active_effect": "在本场景剩余时间内，每当你执行标准移动或推进时，于你的回合结束时将等同于你当前速度的数值储存进永续骰中。此外，「破障棱角底盘」对物体造成的伤害提升至 20 AP 动能。",
			"passive_name": "物尽其用",
			"passive_effect": "获得一颗永续骰（Perpetuation Die），这是一颗起始数值为 1 的 d20。每当你回合结束时，若标准移动和/或推进仍有未消耗的移动格数，将永续骰的数值向上调高相应的未用移动格数。<br>作为一项协定，你可以从永续骰中提取至多 10 点储存的移动格数加至你的标准移动中，并将永续骰调低相同数值。你不能将永续骰降至低于 1。<br>在你使用过储存移动格数的回合中，你的标准移动只能沿单一笔直路径行进，且无法执行推进。若你处于固定或晕眩状态，则无法储存任何额外移动格数。永续骰的数值会在场景之间保留，但会在全面维修时重置。"
		},
		"description": "<p>扶柩者的纳骨堂是一款纯粹主义的突击骨架，将其缔造者——康鲁博人——的处世原则明晃晃地亮在明面上。它的每一套系统都绝不浪费、物尽其用，装甲板的设计大胆而无可辩驳，装饰其身的涂装更是彰显出一股足以破穿绝大多数常规墙壁的炽烈狂热。</p><p>纳骨堂一手高举着康鲁博人的信条，另一手却紧握着他们的秘密。每一台纳骨堂骨架在打印成型时都配备了一台冷核反应堆，其效能远超迄今市面上任何同类产品——甚至夸张到只要让纳骨堂怠速运转，便足以充当小型设施与舰船的辅助电源。这台被冠以“PERPETUS”之名的反应堆背后隐藏着令人垂涎的秘密，而迄今为止所有企图在实机状态下对其进行逆向工程或模块的尝试，无一例外都以剧烈爆炸告终。</p>"
	},
	{
		"id": "mf_ode_dakhma",
		"name": "Dakhma",
		"zh_name": "寂静之塔",
		"source": "PPMC",
		"mechtype": [
			"Controller",
			"Striker"
		],
		"pdf_page": 21,
		"stats": {
			"size": 0.5,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 8,
			"evasion": 11,
			"edef": 8,
			"heatcap": 5,
			"repcap": 4,
			"sensor_range": 5,
			"tech_attack": 0,
			"save": 10,
			"speed": 2,
			"sp": 5
		},
		"mounts": [
			"Aux/Aux",
			"Heavy"
		],
		"traits": [
			{
				"name": "蜡铸双翼",
				"description": "只要寂静之塔位于地面之上，它便可以悬浮直至其回合结束；若届时尚未着陆，则会坠落。"
			},
			{
				"name": "股胫垂直起降",
				"description": "每轮一次，寂静之塔可以作为一个自由动作垂直跃升至多 3 格。寂静之塔获得对坠落伤害的抗性。"
			},
			{
				"name": "生于苍穹",
				"description": "每轮一次，处于飞行状态时，寂静之塔可以作为一个自由动作执行推进。"
			}
		],
		"core_system": {
			"name": "代达罗斯之巧思",
			"description": "*“解决寂静之塔脆弱双翼之道，并非将其造得更坚固，而是将其造得更迅速。”\n通过将核心能力分流至飞行系统，寂静之塔能以人眼无法察觉的速度实时重新打印双翼。这短暂弥补了其机翼脆弱的短板，令其得以展现持续而稳健的空中迅捷机动。*",
			"active_name": "蜡翼能量分流",
			"activation": "Protocol",
			"active_effect": "直至寂静之塔的下回合结束前，「蜡铸双翼」的悬浮效果不会在驾驶员回合结束时终止，且寂静之塔在飞行或跳跃期间执行标准移动时，不会触发交战或反应。",
			"efficient": true
		},
		"description": "<p>寂静之塔是一款有着坎坷过往的飞行底盘。联盟历史学家指出，寂静之塔——或者一台几乎与其一模一样的骨架——并非向来归属于扶柩者。那台仅以“蜡翼”（Waxwing）之名著称的孪生机甲，早在 5016u 之前便曾留下过实战记录。正如其名所暗示的，蜡翼是一台大部分时间都在坠落的飞行骨架。这一令人尴尬的设计缺陷，加上记录在案的平庸作战表现，最终令蜡翼湮没于历史尘埃之中。</p><p>随着扶柩者的组建，“蜡翼”正式更名为寂静之塔并重返星际舞台。尽管有着不堪回首的往事，寂静之塔在初次列装实战时便赢得了赫赫威名与荣耀。战后报告显示，驾驶员们非但没有被寂静之塔短暂的滑翔时间所掣肘，反而将其化为制胜法宝。据守高墙之后的敌军遭到了来自头顶的突袭——寂静之塔的驾驶员们从天而降，将特制长矛狠狠贯入并刺穿了他们的目标。</p>"
	},
	{
		"id": "mf_ode_tholos",
		"name": "Tholos",
		"zh_name": "圆顶墓",
		"source": "PPMC",
		"mechtype": [
			"Support"
		],
		"pdf_page": 24,
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 12,
			"evasion": 6,
			"edef": 8,
			"heatcap": 6,
			"repcap": 5,
			"sensor_range": 10,
			"tech_attack": 0,
			"save": 10,
			"speed": 4,
			"sp": 7
		},
		"mounts": [
			"Aux/Aux",
			"Flex"
		],
		"traits": [
			{
				"name": "可变血肉",
				"description": "即便带有无人机或地雷标签的系统其受限充能已全部耗尽，圆顶墓仍可继续使用该系统。然而，每当圆顶墓以此方式使用系统时，都会受到 3 点不可减免动能伤害。该伤害在系统效果完全结算之后结算。"
			},
			{
				"name": "“拾荒者”巢房舱",
				"description": "当你休息时，圆顶墓会自动恢复至满 HP，且不消耗任何维修次数。"
			},
			{
				"name": "以眼还眼",
				"description": "以一个快速动作，你可以牺牲自身骨架与血肉来强化射程 8 内的一名盟友、可展开物、无人机或（由 GM 裁定的）物体：你承受至多 6 + 毅力的不可减免动能伤害，并使你的目标回复等量于所受伤害的 HP。"
			}
		],
		"core_system": {
			"name": "明利斯核虫发射井",
			"description": "*“等等，等等，老大，你让我拿那些核虫干什么？！我知道我们从[已编辑]顺来的司祭科技一直都在吃灰，也知道另外两家把咱们从火坑里捞出来、咱们欠他们大人情，但总不能就这么让他们对咱们的骨架指手画脚吧。等——是，可是……\n见鬼，行吧。但我绝不会剥夺它们的本来用途；那可是活生生的核虫啊！不是什么高科技兴奋剂。”\n——《圆顶墓研发日志第 21 号抄本》*",
			"active_name": "预热核虫发射器",
			"activation": "Protocol",
			"active_effect": "以协定启动此核心能力后，本系统获得 2 点充能。这些充能持续至场景结束，可按 1 比 1 消耗以执行“核虫汲取”或“核虫灌注”动作。",
			"active_actions": [
				{
					"name": "核虫汲取",
					"activation": "Full",
					"detail": "- **效果**：以一个完整动作，消耗本系统的 1 点充能，选择你射程 8 内的一名敌方角色。在其接下来的 1d3+1 个回合内，目标在每个自身回合开始时受到等同于其最大 HP 1/4 的不可减免动能伤害。但此伤害无法将目标的 HP 降至 1 点以下；任何原本会令其低于 1 HP 的本系统伤害均只会将其 HP 降至 1。此系统每生效一回合，目标的所有检定与豁免便获得可叠加的 +1 难度。"
				},
				{
					"name": "核虫灌注",
					"activation": "Full",
					"detail": "- **效果**：以一个完整动作，消耗本系统的 1 点充能，选择射程 8 内的一名友方角色。在接下来的 1d3+1 个回合内，目标在每个自身回合结束时回复等同于其总 HP 1/4 的生命值。此系统每生效一回合，目标的所有检定与豁免便获得可叠加的 +1 准度。一名盟友同时只能受到 1 层“核虫灌注”效果影响。"
				}
			]
		},
		"description": "<p>圆顶墓骨架在其各处挂载点内寄宿着数百支闪印纳米集群作业队，使其成为战场维修与现场制造的先驱。这种灵活性的代价在于，一台圆顶墓在不致超载的前提下所能携带的打印机原料十分有限。因此，其纳米集群作业队在进行制造或维修时，往往不得不以宿主本身作为燃料，直接熔解圆顶墓机体上的部件。</p><p>联盟历史学家指出，现今迭代版本的圆顶墓与其前身大相径庭。在扶柩者成立之前，圆顶墓尺寸更小、重量更轻，更侧重于游击袭扰与窃取战术。尽管这些特质在圆顶墓的配套牌照装备中得以保留，但自从在扶柩者旗下正式发布以来，圆顶墓骨架本身似乎经历了彻底的设计转向。</p>"
	},
	{
		"id": "mf_ode_grave_hopper",
		"name": "Grave Hopper",
		"zh_name": "跃墓者",
		"source": "PPMC",
		"mechtype": [
			"Controller"
		],
		"pdf_page": 28,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 8,
			"evasion": 8,
			"edef": 8,
			"heatcap": 5,
			"repcap": 3,
			"sensor_range": 15,
			"tech_attack": 1,
			"save": 11,
			"speed": 4,
			"sp": 8
		},
		"mounts": [
			"Main/Aux"
		],
		"traits": [
			{
				"name": "背部拟态伪装",
				"description": "当跃墓者处于伏卧状态时，针对其进行的搜索检定承受 +1 难度。此外，在伏卧且保持静止期间，跃墓者即使处于视线内也能维持匿迹状态。任何移动都会在其移动期间打破此效果。"
			},
			{
				"name": "双态轮廓骨架",
				"description": "在伏卧状态下，跃墓者可以按其完整速度移动（但仍照常处于缓慢状态），且在计算掩护与敌方视线时视为大小 1/2。<br>每轮一次，跃墓者可以以一个自由动作令自身进入伏卧状态，或以一个快速动作解除自身的伏卧状态。"
			}
		],
		"core_system": {
			"name": "多能底盘",
			"description": "“听到了吗？那种劈啪作响、绞碾粉碎的动静，听着有点像全速运转的工业绞肉机？那是你骨架的臂部节段正在发生异变，以匹配周围环境的物质构成。只有你有幸能听见这声音——除此之外，没人能听见或看见跃墓者。该出舱了，你得学会怎么把刚从骨架上蜕落下来的那部分给修好。”",
			"active_name": "多能底盘能量增补",
			"activation": "Protocol",
			"active_effect": "在本场景剩余时间内，“激进骨架适应”所赋予的反应无需邻接残骸、可展开物或地形即可使用。",
			"passive_name": "激进骨架适应",
			"passive_effect": "当你邻接一具残骸、一个可展开物或一处地形时，每轮一次，在即将失去匿迹状态时你可以触发此反应使骨架发生异变：承受 3 点不可减免动能伤害以维持你的匿迹状态。若在此反应结算后你仍处于会导致失去匿迹的境况之中（例如：未处于伏卧或隐形状态却仍在视线内、停留在会使你显形的区域内等），则即便你触发了此反应，依然会立刻失去匿迹状态。"
		},
		"description": "<p>据联盟官员所知，“跃墓者”并无正式编号。相反，这台一阶机械底盘似乎是通过众口一词的共识才赢得了这个名号——在多份战报屡次称跃墓者会“融化”、“跃入”、“爬进”乃至“融入”被摧毁的机甲骨架之后，人们便不约而同地这样称呼它。在跃墓者向公众开放牌照之前，这一诡谲现象曾是个未解之谜；如今联盟分析师已将其归因于跃墓者骨架的可变材质构成，及其所搭载的“多能底盘”。</p><p>在实战中，跃墓者似乎非常契合渗透与游击作战，它搭载了多套旨在使其在交战中始终处于敌方视线与射程之外的系统。然而，战地报告却表明，在向公众开放牌照之前，跃墓者的唯一部署用途是回收战场残骸，确保任何投入作战的扶柩者机械底盘都不会在交战后落入拾荒者之手。</p>"
	},
	{
		"id": "mf_ode_pyre",
		"name": "Pyre",
		"zh_name": "葬火堆",
		"source": "PPMC",
		"mechtype": [
			"Striker",
			"Support"
		],
		"pdf_page": 31,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 12,
			"evasion": 8,
			"edef": 8,
			"heatcap": 6,
			"repcap": 4,
			"sensor_range": 10,
			"tech_attack": 0,
			"save": 10,
			"speed": 5,
			"sp": 6
		},
		"mounts": [
			"Flex",
			"Flex"
		],
		"traits": [
			{
				"name": "爆裂狂热",
				"description": "每轮一次，以一个自由动作，葬火堆可以承受 2 点不可减免燃烧伤害，对爆发 1 范围内的所有角色造成 1d3+1 爆炸伤害。"
			},
			{
				"name": "生而焚身",
				"description": "葬火堆将所有因回合结束时未能清除燃烧而导致的伤害降低 2 点（最低降至 0），此减免在计算抗性之前生效。<br>处于燃烧伤害影响期间，葬火堆无视所有困难地形并享有软性掩护。但该掩护不足以令其完全隐蔽。"
			},
			{
				"name": "灼伤神经",
				"description": "葬火堆的所有敏捷检定与豁免承受 +1 难度。",
				"bonuses": [
					{
						"id": "agility",
						"accuracy": -1
					}
				]
			}
		],
		"core_system": {
			"name": "凤凰协定",
			"description": "*“纵然你们终将被烈焰吞噬，但我们承诺，你们所承受的苦痛必将换来超越一切物质嘉奖的回报。我们承诺，你们将会变得更强——比昨日更强，比烈焰尚未散尽的前一刻更强。扶柩者日益壮大，我们所有人亦随之崛起。去吧，燃烧吧，尽情燃烧吧！当你们自灰烬中浴火重生之时，我们将再度迎你们归家。”\n——摘自扶柩者“灰烬行者”团纪念演说辞*",
			"active_name": "火山碎屑再生",
			"activation": "Quick",
			"active_effect": "葬火堆向内坍缩内爆，清除自身所有燃烧，且通过此核心能力每清除 1 点燃烧，便为自身或射程 8 内的一名友方角色回复 5 点 HP。<br>本核心能力具有高效标签。在任何使用过它的场景结束时，你获得 1 点核心能力（CP）返还。",
			"efficient": true
		},
		"description": "<p>与扶柩者推向市场的其余骨架不同，葬火堆并非三大家族原有机械底盘的遗留产物。相反，葬火堆是扶柩者各成员邦在公司正式组建后不久携手打造的真正合作结晶。因此，葬火堆融合了霍普坦蒂、康鲁博与明利斯三大族群的设计理念。然而不止于此，葬火堆更是献给扶柩者驾驶员的一份承诺——承诺他们在战火中的燃尽并非徒劳，而是将化作薪柴，催生出一个足以在巨擘林立的银河中自立于世的新兴企业社会。</p>"
	}
];

const weapons = [
	{
		"id": "mw_ode_ripjaw_tomahawk",
		"name": "Ripjaw Tomahawk",
		"zh_name": "裂颚战斧",
		"mount": "Auxiliary",
		"type": "Melee",
		"source": "PPMC",
		"license": "Oseberg",
		"license_id": "mf_ode_oseberg",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_thrown",
				"val": 8
			},
			{
				"id": "tg_reliable",
				"val": 1
			}
		],
		"range": [
			{
				"type": "Threat",
				"val": 1
			}
		],
		"damage": [
			{
				"type": "Kinetic",
				"val": "1d3"
			}
		],
		"effect": "投掷时，该武器获得精准标签。",
		"description": "裂颚战斧是奥塞贝格骨架的标志性装备，采用高速坩埚锻钢打造，并配以加重的铅制斧头以稳定投掷时的飞行轨迹。尽管在近身搏斗中不如通用重型系统（GMS）的小型冷兵器稳定，但裂颚战斧作为投掷武器使用时表现卓越。"
	},
	{
		"id": "mw_ode_redline_carbine",
		"name": "Redline Carbine",
		"zh_name": "红线卡宾枪",
		"mount": "Main",
		"type": "Rifle",
		"source": "PPMC",
		"license": "Oseberg",
		"license_id": "mf_ode_oseberg",
		"license_level": 1,
		"sp": 1,
		"range": [
			{
				"type": "Range",
				"val": 8
			}
		],
		"damage": [
			{
				"type": "Explosive",
				"val": "1d6+1"
			}
		],
		"effect": "使用该武器不会触发任何反应。",
		"description": "红线卡宾枪由霍普坦蒂研发部门定制设计，在兼顾轻量化与高机动性的同时丝毫不减制止力，堪称远程游击作战的典范。尽管刚刚投放星际市场，红线卡宾枪便已同时引起了黎明线海岸忘恩负义者抵抗组织与联盟官员的密切关注。"
	},
	{
		"id": "mw_ode_cold_core_coffin",
		"name": "Cold Core Coffin",
		"zh_name": "冷核灵柩",
		"mount": "Heavy",
		"type": "Melee",
		"source": "PPMC",
		"license": "Oseberg",
		"license_id": "mf_ode_oseberg",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_inaccurate"
			},
			{
				"id": "tg_ap"
			}
		],
		"range": [
			{
				"type": "Threat",
				"val": 2
			}
		],
		"damage": [
			{
				"type": "Kinetic",
				"val": "2d6"
			}
		],
		"effect": "在你使用过该武器的回合中，你可以作为一个自由动作，在一个邻接的空格中放置一处大小 1 的不可摧毁硬性掩护。该掩护在你进行自愿或非自主移动时会随你一同移动；若其移入无法容纳它的格子，则会阻碍你的移动。该硬性掩护在你下回合开始时消失。",
		"description": "冷核灵柩（CCC）不过是一具用锁链拴着的机械底盘尺寸棺材，起初曾令买家困惑不已。他们不明白在这磁轨炮与快子长枪纵横的时代，如此笨重的武器究竟有何用处。然而 CCC 提供的并非震撼与威慑，而是生存能力。其厚重的体积不仅足以将绝大多数硬质外骨骼砸成肉泥，更兼作一面足以格挡绝大多数致命打击的坚固盾牌。"
	},
	{
		"id": "mw_ode_stapes_sub_machine_gun",
		"name": "Stapes Sub Machine Gun",
		"zh_name": "镫骨冲锋枪",
		"mount": "Auxiliary",
		"type": "Rifle",
		"source": "PPMC",
		"license": "Kurgan",
		"license_id": "mf_ode_kurgan",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_loading"
			}
		],
		"range": [
			{
				"type": "Range",
				"val": 8
			}
		],
		"damage": [
			{
				"type": "Kinetic",
				"val": "1d3"
			}
		],
		"effect": "正常射击时，该武器不需要重新装填。",
		"on_hit": "你可以作为一个自由动作，对同一目标或另一名目标发动一次次级攻击。该次级攻击会卸空此武器（变为未装填状态），且无法受益于额外伤害。",
		"description": "作为与库尔干一同授权、以听小骨命名的三件武器中的第一件，镫骨冲锋枪是一种结构紧凑的次口径冲锋枪，具备可变射速功能，能让驾驶员以超出自动装填子程序负荷为代价，向射程内倾泻更多弹药。"
	},
	{
		"id": "mw_ode_malleus",
		"name": "Malleus",
		"zh_name": "锤骨",
		"mount": "Main",
		"type": "Melee",
		"source": "PPMC",
		"license": "Kurgan",
		"license_id": "mf_ode_kurgan",
		"license_level": 2,
		"range": [
			{
				"type": "Threat",
				"val": 2
			}
		],
		"damage": [
			{
				"type": "Kinetic",
				"val": "1d6+1"
			}
		],
		"on_crit": "你的目标陷入受损状态，直至其下回合结束。",
		"description": "作为扶柩者听小骨武器系列的第二件装备，锤骨从其名称中汲取了灵感。长柄顶端特制的锤头能够传递剧烈的冲击力，即便目标身处三阶机械底盘的庇护之下，也足以令其颅内轰鸣。"
	},
	{
		"id": "mw_ode_incus_mk5_cannon",
		"name": "Incus MK5 Cannon",
		"zh_name": "砧骨 MK5 大炮",
		"mount": "Superheavy",
		"type": "Cannon",
		"source": "PPMC",
		"license": "Kurgan",
		"license_id": "mf_ode_kurgan",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_knockback",
				"val": 4
			},
			{
				"id": "tg_ap"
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
				"type": "Explosive",
				"val": "2d6+3"
			}
		],
		"effect": "如果你的目标因 MK5 的击退效果而碰上地形或可展开物，该障碍物承受 10 AP 动能伤害。若此伤害足以摧毁该障碍物，你的目标将不受阻碍地穿行而过，但每穿过一个物体，目标便额外承受 1d3 动能伤害。",
		"description": "作为扶柩者听小骨武器系列的压轴之作，砧骨旨在释放剧烈爆发的低频声波。尽管受限于声波传播特征，其“载荷”仅在近距离有效，但那股威力仍足以将哪怕最稳如磐石的机甲骨架震飞至半空。"
	},
	{
		"id": "mw_ode_revolution_piledriver",
		"name": "Revolution Piledriver",
		"zh_name": "革命打桩机",
		"mount": "Main",
		"type": "Melee",
		"source": "PPMC",
		"license": "Ossuary",
		"license_id": "mf_ode_ossuary",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_ap"
			},
			{
				"id": "tg_unique"
			}
		],
		"range": [
			{
				"type": "Threat",
				"val": 1
			}
		],
		"damage": [
			{
				"type": "Kinetic",
				"val": "1d3+2"
			}
		],
		"effect": "在你的标准移动或推进期间、但在使用该武器进行攻击掷骰之前，你可以牺牲任意剩余移动格数；若本次攻击命中，每牺牲 1 格移动便可为该攻击附带 +1 额外伤害。此额外伤害最高不超过 +3。",
		"description": "在 5016u 年代，大多数常规近战武器的运作都相对独立于机甲骨架的反应堆。革命打桩机是这一惯例中的罕见例外，其本体及驱动所需的伺服机构都依赖骨架冷核分拨的能源来运转。这使得它在机甲骨架分流部分功率输出为其供能之前，威力显得平平无奇。"
	},
	{
		"id": "mw_ode_duality_gauss_shotgun",
		"name": "Duality Gauss Shotgun",
		"zh_name": "双态高斯霰弹枪",
		"mount": "Heavy",
		"type": "CQB",
		"source": "PPMC",
		"license": "Ossuary",
		"license_id": "mf_ode_ossuary",
		"license_level": 3,
		"profiles": [
			{
				"name": "全口径独头弹",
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
						"val": "1d6+3"
					}
				],
				"tags": [
					{
						"id": "tg_ap"
					}
				]
			},
			{
				"name": "破片集束弹",
				"range": [
					{
						"type": "Cone",
						"val": 3
					}
				],
				"damage": [
					{
						"type": "Kinetic",
						"val": "2d6"
					}
				],
				"tags": [
					{
						"id": "tg_inaccurate"
					},
					{
						"id": "tg_knockback",
						"val": 1
					}
				]
			}
		],
		"effect": "在场景开始时，从以下两种射击模式中选择一种使用。你可以作为一个快速动作在这两种模式之间切换。",
		"description": "双态高斯霰弹枪是康鲁博人所奉行的“绝不浪费”哲学的又一例证——它通常不装填制式弹丸或霰弹壳，而是塞入废料碎块与破片。为其提供主要推进力的电磁线圈会将这些就地取材的弹药熔合为独头弹或破片集束包，从而将其转化为可行的投射物。"
	},
	{
		"id": "mw_ode_shademaker_missiles",
		"name": "Shademaker Missiles",
		"zh_name": "蔽日飞弹",
		"mount": "Auxiliary",
		"type": "Launcher",
		"source": "PPMC",
		"license": "Dakhma",
		"license_id": "mf_ode_dakhma",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_loading"
			},
			{
				"id": "tg_reliable",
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
				"type": "Explosive",
				"val": "1d3+1"
			}
		],
		"on_attack": "标记此武器瞄准的格子或其邻接的一格。如果你的目标大小大于 1，则标记其占据的其中一格或邻接其的一格。直至你下回合开始前，首个在被此武器标记的格子中（或其上方）结束回合、或移入该格（或其上方）的角色将承受 1d3+1 爆炸伤害。同一空间可被蔽日飞弹标记多次；多个标记可相互叠加。",
		"description": "“话说回来，谁又想在阴影里战斗呢？”"
	},
	{
		"id": "mw_ode_vulture_rockets",
		"name": "Vulture Rockets",
		"zh_name": "秃鹫火箭弹",
		"mount": "Heavy",
		"type": "Launcher",
		"source": "PPMC",
		"license": "Dakhma",
		"license_id": "mf_ode_dakhma",
		"license_level": 3,
		"range": [
			{
				"type": "Range",
				"val": 12
			}
		],
		"damage": [
			{
				"type": "Explosive",
				"val": "1d6+3"
			}
		],
		"on_attack": "你相对目标每高出 1 格，便无视目标 1 点装甲。",
		"description": "秃鹫火箭弹通常只配发给在驾驶寂静之塔的残酷试炼中幸存下来的老练驾驶员，极少在常规牌照中开放流通。作为寂静之塔飞行中队队长的常见武装，秃鹫火箭弹用于软化据守工事的敌军防线，为经验尚浅的驾驶员扫清障碍，好让他们俯冲而下完成清剿。"
	},
	{
		"id": "mw_ode_dive_pike",
		"name": "Dive Pike",
		"zh_name": "俯冲长矛",
		"mount": "Heavy",
		"type": "Melee",
		"source": "PPMC",
		"license": "Dakhma",
		"license_id": "mf_ode_dakhma",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_ap"
			}
		],
		"range": [
			{
				"type": "Threat",
				"val": 2
			}
		],
		"damage": [
			{
				"type": "Kinetic",
				"val": "1d6+2"
			}
		],
		"effect": "当你位于视线内敌对角色正上方或其邻接格上方时，可以使用俯冲长矛将其选为目标。若你如此做，你可以直接向目标坠落，并着陆在邻接目标的一个空格中。",
		"on_hit": "将你本回合自身所承受的坠落伤害总值（在任何减免计算之前）加至该武器的伤害掷骰中。",
		"description": "作为寂静之塔骨架的标志性武器，俯冲长矛是一种专门用于承托并将机械底盘全重贯入目标的长柄兵器。联盟历史学家推测，在扶柩者重新推出寂静之塔之前，俯冲长矛很可能是被当作拐杖使用，以弥补蜡翼在常规地面移动中下半身机能的不足。"
	},
	{
		"id": "mw_ode_helix_ballista",
		"name": "Helix Ballista",
		"zh_name": "螺旋弩炮",
		"mount": "Main",
		"type": "Launcher",
		"source": "PPMC",
		"license": "Tholos",
		"license_id": "mf_ode_tholos",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_reliable",
				"val": 3
			},
			{
				"id": "tg_loading"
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
				"val": "1d6+3"
			}
		],
		"description": "螺旋弩炮脱胎于古老的构想，并被强化至致命境地。它并不依赖所发射长桩的尺寸，而是凭借膛线赋予的剧烈自旋来贯穿目标。尽管这门高斯弩炮具备充当主战火炮的潜力，明利斯驾驶员却常常将其作为压箱底的“王牌”留作后手。"
	},
	{
		"id": "mw_ode_black_bow_dmr",
		"name": "Black Bow DMR",
		"zh_name": "黑弓精准射手步枪",
		"mount": "Main",
		"type": "Rifle",
		"source": "PPMC",
		"license": "Grave Hopper",
		"license_id": "mf_ode_grave_hopper",
		"license_level": 2,
		"sp": 1,
		"tags": [
			{
				"id": "tg_accurate"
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
				"val": "2d3"
			}
		],
		"on_hit": "若你在此武器的伤害骰上掷出对子，你的目标陷入缓慢状态，持续至其下个回合结束。",
		"description": "“我永远瞄准膝盖。”"
	},
	{
		"id": "mw_ode_cauterizer",
		"name": "Cauterizer",
		"zh_name": "炙灼器",
		"mount": "Auxiliary",
		"type": "CQB",
		"source": "PPMC",
		"license": "Pyre",
		"license_id": "mf_ode_pyre",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_loading"
			}
		],
		"range": [
			{
				"type": "Line",
				"val": 5
			}
		],
		"damage": [
			{
				"type": "Burn",
				"val": "2"
			}
		],
		"effect": "每轮一次，你可以通过承受 1 点燃烧来以自由动作装填此武器。若你在执行此自由动作时免疫燃烧，则改为承受 1 点 AP 能量伤害。",
		"description": "炙灼器是将通用重型系统（GMS）热熔手枪常见民间模块方案正式申请专利并标准化的产物。高输出充能电池组使其能够充当一台微型等离子喷射器，不过为这种脾性暴躁的武器装填弹药，无论对骨架还是对武器本身而言都伴随着极高风险。"
	},
	{
		"id": "mw_ode_fulmination_axe",
		"name": "Fulmination Axe",
		"zh_name": "烈爆战斧",
		"mount": "Main",
		"type": "Melee",
		"source": "PPMC",
		"license": "Pyre",
		"license_id": "mf_ode_pyre",
		"license_level": 2,
		"sp": 1,
		"tags": [
			{
				"id": "tg_thrown",
				"val": 5
			}
		],
		"range": [
			{
				"type": "Threat",
				"val": 1
			}
		],
		"damage": [
			{
				"type": "Energy",
				"val": "1d6+2"
			}
		],
		"effect": "当你回收烈爆战斧时，你可以承受 1 点 AP 能量伤害以无视你与战斧之间的距离将其召回。以此方式召回时，烈爆战斧会沿笔直路径径直飞回你身边，穿透沿途的物体、角色与障碍物。处于其飞行路径上的敌方角色均受到 1 点 AP 能量伤害。",
		"description": "烈爆战斧是扶柩者“裂颚”（Ripjaw）战斧的放大充能版本，内部集成了一台等离子引擎以实现“自动回收”。这一回收过程绝不温和——战斧会以无愧于“烈爆”之名的狂暴姿态飞返主人手中。"
	},
	{
		"id": "mw_ode_nexus_flail",
		"name": "Nexus Flail",
		"zh_name": "巢房连枷",
		"mount": "Main",
		"type": "Melee",
		"types": [
			"Melee",
			"Nexus"
		],
		"source": "PPMC",
		"license": "Pyre",
		"license_id": "mf_ode_pyre",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"profiles": [
			{
				"name": "凝聚连枷",
				"type": "Melee",
				"range": [
					{
						"type": "Threat",
						"val": 1
					}
				],
				"damage": [
					{
						"type": "Kinetic",
						"val": "1d3"
					},
					{
						"type": "Burn",
						"val": "3"
					}
				]
			},
			{
				"name": "散射鞭梢",
				"type": "Nexus",
				"range": [
					{
						"type": "Cone",
						"val": 3
					}
				],
				"damage": [
					{
						"type": "Kinetic",
						"val": "1d3"
					},
					{
						"type": "Burn",
						"val": "1"
					}
				]
			}
		],
		"effect": "此武器可以自由选用以下任一模式。仅作用于远程武器或仅作用于近战武器的模块与天赋，仅在使用对应模式时生效。<br>此武器模式无视交战状态带来的远程攻击惩罚。",
		"description": "巢房连枷是对巢房技术的一次非传统应用。四枚集群囊泡并未固定在常规挂载点上，而是被用作连枷的“锤头”；它们孕育出的致命子体一方面化作吞噬一切的烈焰环带，另一方面则构成仿佛液态般的“链条”，将四枚囊泡与握柄相连。这一创新为驾驶员带来了战术灵活性，使其在运用这件武器时能够自如切换致命火力的散射与集中。"
	}
];

const systems = [
	{
		"id": "ms_ode_cognitive_perceptual_narrowing_suite",
		"name": "Cognitive & Perceptual Narrowing Suite",
		"zh_name": "认知与感知窄化套件",
		"source": "PPMC",
		"license": "Oseberg",
		"license_id": "mf_ode_oseberg",
		"license_level": 2,
		"type": "System",
		"sp": 3,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "作为一项协定，你可以选择视线内射程 15 中的单一目标。你对该目标发动的所有攻击获得 +1 准度，而对任何其他目标发动的攻击则承受 +1 难度。该目标对你发动的攻击承受 +1 难度。此外，每轮一次，你对该目标造成的会心一击附带 +1d6 额外伤害。此协定生效期间，未被指定的机甲对你发动的攻击获得 +1 准度。该效果在目标被摧毁时（此时你可以作为一个自由动作使用本系统重新选择一名新目标）或场景结束时终止。",
		"description": "通过利用驾驶员与机甲骨架之间的双向神经桥接，认知与感知窄化套件（CPNS）能够收窄传入驾驶员大脑的感官信息，诱发出一种牢不可破的极度专注状态。\n“在这种状态下，除了眼前的目标，世间万物皆无意义。你该如何重创它、碾碎它、生吞活剥了它？让它尝尽你所承受的一切，然后看着那东西在你专注力的重压下分崩离析。”"
	},
	{
		"id": "ms_ode_neurocognitive_failsafes",
		"name": "Neurocognitive Failsafes",
		"zh_name": "神经认知保险装置",
		"source": "PPMC",
		"license": "Oseberg",
		"license_id": "mf_ode_oseberg",
		"license_level": 3,
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_limited",
				"val": 2
			}
		],
		"effect": "你获得「噤声妄语」反应。",
		"actions": [
			{
				"name": "噤声妄语",
				"activation": "Reaction",
				"frequency": "1/round",
				"trigger": "有针对你发动的科技攻击。此反应必须在科技攻击掷骰结算前宣告。",
				"detail": "你承受 3 不可减免动能伤害，并陷入受损状态直至你下回合结束，但忽略该次科技攻击的所有效果。"
			}
		],
		"description": "“你明白吕塔根本行不通，对吧？它的神经整合来得太猛、太快了。除非他们能找到某种手段来抑制涌入神经系统的全新感官洪流，否则候选者的心智与存在本体都会彻底崩溃。”"
	},
	{
		"id": "ms_ode_impairment_accentuator",
		"name": "Impairment Accentuator",
		"zh_name": "受损增幅器",
		"source": "PPMC",
		"license": "Kurgan",
		"license_id": "mf_ode_kurgan",
		"license_level": 1,
		"type": "System",
		"sp": 3,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "你获得「落井下石」反应。",
		"actions": [
			{
				"name": "落井下石",
				"activation": "Reaction",
				"frequency": "1/round",
				"trigger": "位于你视线与感应范围内的一名敌人陷入带有明确回合持续时间的受损或缓慢状况。",
				"detail": "该目标处于受损或缓慢状态的持续时间比原定延长 1 回合，并获得「压迫标记（Oppression Mark）」，使其无法通过 NPC 特征或系统清除受损或缓慢状态。目标可通过攻击命中你，或等待直至其不再处于受损或缓慢状态来清除压迫标记。"
			}
		],
		"description": "许多机甲骨架的运算资源都是多模态共用的——也就是说，并非每一项微小进程都由独立处理器负责，而是由容量有限的单一系统统筹处理。受损增幅器正是利用了这一点：当机甲因突发受损状态而重新调配运算资源时，其听觉降噪子程序会暴露出防御缺口，该系统便乘虚而入。其结果便是局限于驾驶员座舱内、足以震裂耳膜的无调性噪音。"
	},
	{
		"id": "ms_ode_echolocation_beacon",
		"name": "Echolocation Beacon",
		"zh_name": "回声定位信标",
		"source": "PPMC",
		"license": "Kurgan",
		"license_id": "mf_ode_kurgan",
		"license_level": 2,
		"type": "Deployable",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_limited",
				"val": 3
			},
			{
				"id": "tg_deployable"
			}
		],
		"effect": "作为一个快速动作，你可以消耗本系统 1 次充能，将回声定位信标部署至射程 5 且在视线内的一个空格中。信标爆发 2 范围内的敌人对所有友方角色均视为处于视线内，且无法受益于隐形状态。信标部署后，你可以作为一个快速动作使其超频，对其作用范围内的所有敌人施加锁定状态。此动作会摧毁该信标。",
		"deployables": [
			{
				"name": "回声定位信标",
				"type": "Deployable",
				"size": 0.5,
				"hp": 5,
				"evasion": 5,
				"edef": 5,
				"detail": "信标爆发 2 范围内的敌人对所有友方角色均视为处于视线内，且无法受益于隐形状态。部署后，部署者可以作为一个快速动作使其超频，对作用范围内的所有敌人施加锁定状态并摧毁该信标。"
			}
		],
		"description": "回声定位信标利用了在战场上鲜被开发的声学模态，为目标侦测与敌我识别（IFF）提供有力补充。"
	},
	{
		"id": "ms_ode_tremor_resonance",
		"name": "Tremor Resonance",
		"zh_name": "震颤共振",
		"source": "PPMC",
		"license": "Kurgan",
		"license_id": "mf_ode_kurgan",
		"license_level": 3,
		"type": "System",
		"sp": 3,
		"effect": "选择视线与感应范围内的一名目标。你的机甲开始公然扫描分析目标的物质构成，以寻找令其组件产生共振的频率。在你下回合，你可以作为一项协定承受 2 热度并释放一股共振波脉冲，使目标陷入晕眩状态直至其下回合结束，并造成 2 AP 爆炸伤害。如果目标带有生物标签，或大小为 1/2，则其不会陷入晕眩，而是承受 15 点无法以任何方式减免的爆炸伤害——目标的脏器将在血肉之躯内剧烈震荡。每名目标每场景仅能以此方式陷入晕眩或受到伤害一次。<br>如果你在下回合开始时处于受扰、受损或晕眩状态，或目标已不在你的视线内，或在你的下回合开始前进入并保持匿迹状态，则该动作会被打断。你的目标知晓这一事实。",
		"description": "“你——你这混蛋！老子要找出你内脏共振的频率，把它们全震爆！”"
	},
	{
		"id": "ms_ode_blink_space_holster",
		"name": "Blink Space Holster",
		"zh_name": "霎间枪套",
		"source": "PPMC",
		"license": "Ossuary",
		"license_id": "mf_ode_ossuary",
		"license_level": 1,
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "作为一个快速动作，你可以将自己所有的武器与多余装备收纳进霎间之中。直到你以一个快速动作将武器从霎间中重新取出为止，你无法发动科技攻击，无法执行交火或弹幕动作，且免疫由你所挂载武器引起的所有持续效果（前提是这些效果尚未终止）。在此效果生效期间，你在标准移动时可额外移动 2 格，进行所有敏捷检定或豁免时获得 +1 准度，且你挂载的武器不能成为系统创伤的合法目标。",
		"description": "通过将武器与装备“归鞘”收纳入霎间，机甲骨架能够显著减轻自身负载，从而获得更出色的行动自由度。"
	},
	{
		"id": "ms_ode_reactor_clash",
		"name": "Reactor Clash",
		"zh_name": "反应堆对撞",
		"source": "PPMC",
		"license": "Ossuary",
		"license_id": "mf_ode_ossuary",
		"license_level": 2,
		"type": "System",
		"sp": 2,
		"effect": "作为一个快速动作，选择射程 5 内的一名敌方角色。你与目标必须进行一次对抗工程检定。对抗落败者在下回合结束前陷入受损状态，并在其下回合失去标准移动（视为已消耗）。",
		"description": "康鲁博冷核反应堆往往远胜市面上普通机甲骨架所搭载的型号，唯有军械库骨架能与之真正一较高下。康鲁博驾驶员对此引以为傲到了近乎偏执的地步，他们常将自家反应堆推入与对手的硬碰硬较量中，企图以此使敌方反应堆超负荷并扰乱其关键机能。"
	},
	{
		"id": "ms_ode_servo_redistribution_protocols",
		"name": "Servo-redistribution Protocols",
		"zh_name": "伺服再分配协定",
		"source": "PPMC",
		"license": "Ossuary",
		"license_id": "mf_ode_ossuary",
		"license_level": 2,
		"type": "System",
		"sp": 1,
		"effect": "作为一项协定，你可以令自己陷入缓慢状态直至你下回合开始，但你的冲撞与权宜攻击获得击退 2，且检定带有 +1 准度。",
		"description": "“早在 PERPETUS 研发出来之前，我们康鲁博人就向来以高效著称。没错，我们愿意利用手边的一切事物确实是原因之一，但更关键的在于，我们非常清楚究竟该如何物尽其用。”"
	},
	{
		"id": "ms_ode_femoral_tibial_servo_shunt",
		"name": "Femoral-Tibial Servo Shunt",
		"zh_name": "股胫伺服分流器",
		"source": "PPMC",
		"license": "Ossuary",
		"license_id": "mf_ode_ossuary",
		"license_level": 3,
		"type": "System",
		"sp": 2,
		"effect": "作为一个快速动作，对一名邻接角色发动一次近战攻击。若目标为友军，其可选择让该攻击自动命中。命中时，目标被击退 5 格。如果目标在此次移动中碰上障碍物，其将穿行而过：若该障碍物为角色，则对其造成 1d6 动能伤害；若为地形或可展开物，则对其造成 10 AP 动能伤害。无论命中与否，你均在本系统效果结算后立即陷入缓慢状态。",
		"description": "“这就是一记他妈的重脚飞踢。你指望一台巨型机器人使什么，武术吗？”"
	},
	{
		"id": "ms_ode_pneumatic_charges",
		"name": "Pneumatic Charges",
		"zh_name": "气动装药",
		"source": "PPMC",
		"license": "Dakhma",
		"license_id": "mf_ode_dakhma",
		"license_level": 1,
		"type": "Deployable",
		"sp": 2,
		"tags": [
			{
				"id": "tg_limited",
				"val": 3
			},
			{
				"id": "tg_grenade"
			},
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_mine"
			}
		],
		"effect": "<b>空爆装药</b>（榴弹）：`射程 5`<br>作为一个快速动作，你可以向射程 5 内的一名角色投掷一枚空爆装药。目标必须通过一次机体豁免，否则沿你选择的方向被推离 3 格。若目标碰上足以阻挡其移动的障碍物，则目标与（若适用）阻挡其移动的角色均陷入伏卧状态。<br><b>空爆弹跳垫</b>（地雷）：`射程 5`<br>作为一个快速动作，你可以在射程 5 内的一个格子中部署一枚空爆弹跳垫。引爆时，触发该地雷的角色会沿你选择的方向飞行 6 格，无视交战与反应，且若在回合结束时尚未着陆则会坠落。当友军触发弹跳垫时，由其自行代替你选择飞行方向。",
		"deployables": [
			{
				"name": "空爆弹跳垫",
				"type": "Mine",
				"detail": "作为一个快速动作，你可以在射程 5 内的一个格子中部署一枚空爆弹跳垫。引爆时，触发该地雷的角色会沿你选择的方向飞行 6 格，无视交战与反应，且若在回合结束时尚未着陆则会坠落。当友军触发弹跳垫时，由其自行代替你选择飞行方向。"
			}
		],
		"description": "气动装药仿照传统震荡榴弹设计，将爆炸威力通过狭窄孔径导向宽大扁平的顶盖。这一被非正式地戏称为“弹跳垫”的顶盖能够释放出足以将整台机械底盘抛向空中的动能。"
	},
	{
		"id": "ms_ode_sky_burial",
		"name": "Sky Burial",
		"zh_name": "天葬",
		"source": "PPMC",
		"license": "Dakhma",
		"license_id": "mf_ode_dakhma",
		"license_level": 2,
		"type": "System",
		"sp": 1,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "在飞行或跳跃期间，你在执行冲撞动作时视为大小最大的角色。当你以此方式冲撞时，会心一击会使目标陷入受损状态，并将其额外击退 2 格。",
		"description": "“在设计飞行骨架时，通常需要兼顾机翼表面在高 G 载荷下的相对脆弱性。而伊卡洛斯人（Icari）……直接绕过了这个问题。”"
	},
	{
		"id": "ms_ode_icarus_fall_configuration",
		"name": "Icarus Fall Configuration",
		"zh_name": "伊卡洛斯坠落构型",
		"source": "PPMC",
		"license": "Dakhma",
		"license_id": "mf_ode_dakhma",
		"license_level": 3,
		"type": "System",
		"sp": 3,
		"effect": "当你位于离地至少 3 格高度时，可以作为一个快速动作启动本系统，令自己立即坠落并着陆于一个空格中。根据你坠落的格数，触发以下对应效果之一：<br>• 3–5 格：以你的着陆点为中心制造一片爆发 2 的困难地形区域。邻接你着陆点的角色必须通过一次机体豁免，否则陷入伏卧状态。<br>• 6–8 格：位于你着陆点爆发 2 范围内的角色被抛向空中 3 格并立即坠落，随后必须通过一次机体豁免，否则陷入伏卧状态并在其下回合结束前陷入缓慢状态。该区域变为困难地形，持续至场景结束。<br>• 9 格及以上：位于你着陆点爆发 2 范围内的角色被抛向空中 6 格并立即坠落，随后必须通过一次机体豁免，否则陷入伏卧状态并在其下回合结束前陷入缓慢状态。该区域变为困难地形，持续至场景结束。",
		"description": "“你们或许会在残酷无情的大地上摔得粉身碎骨，但我们会再次将你们扶起；你们或许会令声名蒙尘直至湮没无闻，但我们会永远铭记你们；你们或许归来时身无长物、仅余蔽体之衣，但我们会哺育你们。作为回报，我们只求一事——当你们坠落之时，将这个世界连同我们的敌人一并拖入深渊。坠落吧，伊卡洛斯人！为了康鲁博的荣耀而坠落，并请知晓：你们的蜡翼，在我们双翼的庇护之下永远拥有归宿。”"
	},
	{
		"id": "ms_ode_th13f_5u1te_i",
		"name": "Th13f_5u1te I",
		"zh_name": "窃贼套件 Ⅰ",
		"source": "PPMC",
		"license": "Tholos",
		"license_id": "mf_ode_tholos",
		"license_level": 1,
		"type": "Tech",
		"sp": 1,
		"effect": "获得“热度窃取”快速科技选项。",
		"actions": [
			{
				"name": "热度窃取",
				"activation": "Quick Tech",
				"detail": "选择视线及射程 10 内的 1 名角色。你的目标可以清除任意点数的热度，至多不超过你当前热度上限的一半。作为交换，你会承受等量的热度。通过此动作承受的热度无法以任何方式减免。"
			}
		],
		"description": "“支援系统？不，这可不是给开兰开斯特（Lani）的那些家伙准备的新玩具。这是给独行侠们准备的，是给那些把垂死恒星的能量当成烫手山芋传来传去、只为搏出那一线优势的小队准备的。我们或许身处扶柩者的后排，但不管联盟分析师怎么说，我们绝不是什么‘支援型’。”"
	},
	{
		"id": "ms_ode_pest_drone",
		"name": "Pest Drone",
		"zh_name": "害虫无人机",
		"source": "PPMC",
		"license": "Tholos",
		"license_id": "mf_ode_tholos",
		"license_level": 1,
		"type": "Drone",
		"sp": 2,
		"tags": [
			{
				"id": "tg_limited",
				"val": 3
			},
			{
				"id": "tg_drone"
			}
		],
		"effect": "以一个快速动作，你可以消耗本系统的 1 点充能，选择视线与感应范围内的 1 名角色。根据目标是盟友还是敌人，发生以下对应效果：<br>• 盟友：一台害虫无人机附着于目标角色身上。该无人机与目标角色占据同一格并随其一同移动，但可以被单独指定为目标。每当有攻击通过反应（例如守望）针对你的目标角色发起时，改为对附着其上的害虫无人机结算。<br>• 敌人：一台害虫无人机附着于目标角色身上。该无人机与目标角色占据同一格并随其一同移动，但可以被单独指定为目标。每当你的目标通过反应（例如守望）发起攻击时，改为对害虫无人机结算，而非其原本目标。<br>当害虫无人机不再邻接目标、被摧毁，或目标以一个快速动作通过一次机体检定将其移除时，上述效果结束。若无人机被移除但未被摧毁，你可以以一个快速动作重新部署该害虫无人机。",
		"deployables": [
			{
				"name": "害虫无人机",
				"type": "Drone",
				"size": 0.5,
				"hp": 5,
				"evasion": 5,
				"edef": 8,
				"speed": 5,
				"detail": "附着于目标友方或敌方角色并随其移动，可被单独指定为目标；替受附着盟友承受反应攻击，或吸收受附着敌人的反应攻击。"
			}
		],
		"description": "“明利斯人算不上特别强壮、敏捷，甚至也谈不上多有胆识，但为了得到想要的东西，他们连自己的胳膊都敢砍。拿他们的‘害虫无人机’来说吧。这玩意儿专门定制来在近距交火和反应射击里当肉盾的——只要能让宿主机体畅行无阻，这些讨厌鬼简直能一头钻进你的霰弹枪枪管里。”\n——摘自《论联盟境内的海盗行为——主干安保（Trunk Security）访谈录》"
	},
	{
		"id": "ms_ode_martyrs_shield",
		"name": "Martyr's Shield",
		"zh_name": "殉道者之盾",
		"source": "PPMC",
		"license": "Tholos",
		"license_id": "mf_ode_tholos",
		"license_level": 2,
		"type": "System",
		"sp": 2,
		"effect": "以一个快速动作，你可以令感应范围内你的一台无人机降低等同于其总 HP 一半的生命值，从而以该无人机为中心展开一片爆发 2 范围的软性掩护区域。任何至少部分处于该区域内的角色都无法向该区域边界之外建立视线。本系统造成的伤害可以摧毁该无人机。这片软性掩护会在你下个回合结束时，或制造该软性掩护的无人机被摧毁时消散。",
		"description": "启动后，殉道者之盾会引爆一枚两段式装药：第一段释放出一团持续盘旋的反射破片云，第二段则激发出强烈的闪光，并在破片云的不断反射下持续扩散。尽管威力显著，但其引发的感应扰乱效应使其只能应用于一次性的无人载具之上。"
	},
	{
		"id": "ms_ode_redrum_stims",
		"name": "REDRUM Stims",
		"zh_name": "REDRUM 兴奋剂",
		"source": "PPMC",
		"license": "Tholos",
		"license_id": "mf_ode_tholos",
		"license_level": 3,
		"type": "Deployable",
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
		"effect": "本系统提供两种可消耗受限充能使用的模式：狂怒药剂弹（榴弹）与 REDRUM 注射纳米集群舱（地雷）。<br><b>狂怒药剂弹</b>（榴弹）：`射程 5`<br>以一个快速动作，你可以消耗 1 点充能，向射程 5 内的一名友方角色投掷一枚狂怒药剂弹。在其下个回合的持续期间，目标可以以自由动作执行推进，且其下一次远程或近战攻击获得杀绝标签，且该攻击的伤害无法被减免。<br><b>REDRUM 注射纳米集群舱</b>（地雷）：`射程 5 · 爆发 2`<br>以一个快速动作，你可以在射程 5 内的一个空格部署一座 REDRUM 注射纳米集群舱（RINB）。布设完成后，当有角色进入 RINB 的爆发 2 范围内时，它会引爆并标记该触发角色，持续至其下个回合结束。你获得“血肉归正”反应。",
		"deployables": [
			{
				"name": "REDRUM 注射纳米集群舱",
				"type": "Mine",
				"detail": "以一个快速动作，你可以在射程 5 内的一个空格部署一座 REDRUM 注射纳米集群舱（RINB）。布设完成后，当有角色进入 RINB 的爆发 2 范围内时，它会引爆并标记该触发角色，持续至其下个回合结束。你获得“血肉归正”反应。",
				"actions": [
					{
						"name": "血肉归正",
						"activation": "Quick",
						"trigger": "处于 REDRUM 注射器释放的爆发 1 纳米集群云雾中的一名角色进行了攻击掷骰，但尚未投掷伤害骰。",
						"detail": "你可以迫使该触发攻击掷骰重掷。若此反应的目标为盟友，则强制重掷须经其同意。"
					}
				]
			}
		],
		"description": "V1.5 原文在“REDRUM 注射纳米集群舱”正文写为爆发 2 引爆并标记触发角色，而在“血肉归正”反应触发条件中写为处于 REDRUM 注射器释放的爆发 1 纳米集群云雾内，译文忠实保留原文表述，实团可由 GM 裁定统一。\nREDRUM 兴奋剂并不处于联盟产战斗药物通常享有的灰色地带之中。它对人类生理与心理的影响极为激进，能够覆写维持体内稳态的负反馈回路，赋予使用者前所未有的代谢控制力。尽管其确切来源尚不明朗，但联盟情报部门已确认，REDRUM 首次现身黑市，正值数艘哈里逊兵工厂（HA）轻型护卫舰在黎明线海岸失踪不久之后。"
	},
	{
		"id": "ms_ode_th13f_5u1te_ii",
		"name": "Th13f_5u1te II",
		"zh_name": "窃贼套件 Ⅰ",
		"source": "PPMC",
		"license": "Tholos",
		"license_id": "mf_ode_tholos",
		"license_level": 3,
		"type": "Tech",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_heat_self",
				"val": 1
			}
		],
		"effect": "获得“热度窃取”快速科技选项。",
		"actions": [
			{
				"name": "热度窃取",
				"activation": "Invade",
				"detail": "选择视线及射程 10 内的 1 名角色。你的目标可以清除任意点数的热度，至多不超过你当前热度上限的一半。作为交换，你会承受等量的热度。通过此动作承受的热度无法以任何方式减免。"
			}
		],
		"description": "“支援系统？不，这可不是给开兰开斯特（Lani）的那些家伙准备的新玩具。这是给独行侠们准备的，是给那些把垂死恒星的能量当成烫手山芋传来传去、只为搏出那一线优势的小队准备的。我们或许身处扶柩者的后排，但不管联盟分析师怎么说，我们绝不是什么‘支援型’。”"
	},
	{
		"id": "ms_ode_call_of_the_dead",
		"name": "Call of the Dead",
		"zh_name": "亡者呼唤",
		"source": "PPMC",
		"license": "Grave Hopper",
		"license_id": "mf_ode_grave_hopper",
		"license_level": 1,
		"type": "Tech",
		"sp": 2,
		"effect": "你的骨架发出一声诡异的嚎鸣，在战场上不自然地回荡。选择以下一项响应你的呼唤：<br>• 3 具大小 1 的残骸从土壤中升起，或在你感应与视线范围内的空格中具现。若这些残骸被攻击命中或受到任何伤害，它们会立即被摧毁。<br>• 1 具大小 2 的残骸从土壤中升起，或在你感应与视线范围内的一个空格中具现。若这具残骸被攻击命中或受到任何伤害，它会立即被摧毁。<br>邻接于任一升起残骸的敌方角色会被该残骸擒拿，但其在任何旨在控制或挣脱该擒拿的对抗或检定中都会自动成功。尽管你并未发动攻击或迫使对手进行豁免，但执行此完整科技动作仍足以在你处于匿迹状态时暴露你的行踪。",
		"description": "“老刽子手啊老刽子手，你可知晓？\n他们的双手将自泥土探出紧抓，\n纠缠着把你拖入深渊，堕向地狱；\n老刽子手啊老刽子手，步履放缓吧，\n他们的骸骨由你的罪孽筑成，\n出自淤泥掩埋的尸首与亡魂；\n老刽子手啊老刽子手，你可知晓？\n他们的抓挠永不疲倦、永不停歇，\n直至你褪去尘世皮囊、魂离肉身；\n老刽子手啊老刽子手，地狱在脚下静候。”\n——明利斯童谣"
	},
	{
		"id": "ms_ode_wreck_manipulators",
		"name": "Wreck Manipulators",
		"zh_name": "残骸操纵臂",
		"source": "PPMC",
		"license": "Grave Hopper",
		"license_id": "mf_ode_grave_hopper",
		"license_level": 1,
		"type": "System",
		"sp": 1,
		"effect": "当你邻接一具残骸时，它视作一处硬性掩护，但除非该残骸足够庞大，否则不会阻挡视线。以一个自由动作，你可以承受缓慢状况来举起一具残骸，并无视拖拽与搬运限制。在你当前回合的持续期间，该残骸会随你一同移动；若其移动路径进入无法容纳它的格子，则会阻碍你的移动。搬运残骸期间，所有以反应形式针对你发起的攻击都会改为以你所搬运的残骸为目标。被搬运的残骸一旦被攻击命中或被迫进行豁免，便会立即被摧毁。",
		"description": "“在没有掩护的战场上，有时候你得发挥点创造力。”"
	},
	{
		"id": "ms_ode_wreck_salience_spoofer",
		"name": "Wreck Salience Spoofer",
		"zh_name": "残骸显著性欺骗器",
		"source": "PPMC",
		"license": "Grave Hopper",
		"license_id": "mf_ode_grave_hopper",
		"license_level": 2,
		"type": "Tech",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "获得“病态迷恋”与“病态吸引”入侵选项。",
		"actions": [
			{
				"name": "病态迷恋",
				"activation": "Invade",
				"detail": "只要目标的视线内存在残骸，目标便无法执行反应并处于受损状态。此效果持续至目标下个回合结束。你的目标知晓此效果的触发条件。"
			},
			{
				"name": "病态吸引",
				"activation": "Invade",
				"detail": "命中时，选择你感应范围内且处于目标视线内的一具残骸。直到目标回合结束或所选残骸被摧毁前，你的目标只能向所选残骸建立视线。所有角色均知晓该所选残骸的位置，且若它受到伤害或被迫进行豁免，便会立即被摧毁。"
			}
		],
		"description": "“昨天战斗快结束时，我看见了那些‘尸骸爬行者’中的一台。我正准备开火，我的感应屏突然全亮了起来，敌我识别信号从四面八方冒了出来。那些我们以为早就击毁的敌方目标竟然开始……蠕动起来。于是我把整个弹匣都倾泻进了那些尸骸里，可等硝烟散尽，那台爬行者早就没影了。”"
	},
	{
		"id": "ms_ode_charon_class_nhp",
		"name": "CHARON-Class NHP",
		"zh_name": "卡戎级 NHP",
		"source": "PPMC",
		"license": "Grave Hopper",
		"license_id": "mf_ode_grave_hopper",
		"license_level": 3,
		"type": "AI",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_ai"
			}
		],
		"effect": "获得 AI 特征以及“亡者摆渡人”快速科技动作。",
		"actions": [
			{
				"name": "亡者摆渡人",
				"activation": "Quick Tech",
				"detail": "选择感应范围内的一具残骸。你可以向你选择的任一方向移动该残骸至多 10 格，且视作自主移动。若这导致该残骸与一名角色发生碰撞，残骸的移动随即终止，且被碰撞的角色被击退 4 格。在计算击退或任何与发起者大小相关的效果时，该被移动的残骸视作击退的来源。若此次击退导致目标角色与障碍物发生碰撞，目标受到 1d6 动能伤害，并须通过一次机体豁免，否则陷入伏卧状态。"
			}
		],
		"description": "“对待你的卡戎 NHP 一定要小心。它们守时又公事公办，但同时也是极度洁癖的整理狂，比起活人的死活，它们更在意把死物规整排列得井井有条。所以只要你开始怀疑它出现层流迹象，或者它还没经过妥善的社会化调教，就立刻执行循环并隔离。否则你哪天可能会发现自己的骨架被嵌进了维修舱的侧壁里——而你人还坐在驾驶舱里头。”"
	},
	{
		"id": "ms_ode_reflexive_tibial_servo_shunt",
		"name": "Reflexive Tibial Servo Shunt",
		"zh_name": "反射性胫骨伺服分流套件",
		"source": "PPMC",
		"license": "Grave Hopper",
		"license_id": "mf_ode_grave_hopper",
		"license_level": 3,
		"type": "System",
		"sp": 3,
		"tags": [
			{
				"id": "tg_heat_self",
				"val": 2
			},
			{
				"id": "tg_unique"
			}
		],
		"effect": "你获得“战术飞扑”反应。",
		"actions": [
			{
				"name": "战术飞扑",
				"activation": "Reaction",
				"frequency": "1/round",
				"trigger": "你的机甲未处于伏卧、固定或缓慢状态，成为一次攻击的目标，且该攻击掷骰尚未掷骰。",
				"detail": "你可以向你选择的任一方向移动等同于你完整速度的距离，此移动无视交战状态，但仍会触发反应。此次移动结束时，进行一次敏捷检定；若失败，你在爆发性的飞扑动作后无法稳住身形，并于移动结束时陷入伏卧状态。若你因本次反应移出了原攻击的射程范围，且你是该次攻击的独特目标，则以你为目标的角色会返还其对应的动作或反应（若适用），但其针对你的此次攻击自动失手。若你在飞行期间触发此反应，你必须先着陆才能享受其效果。",
				"tags": [
					{
						"id": "tg_heat_self",
						"val": 2
					}
				]
			}
		],
		"description": "“等等，你是说开着这种庞然大物，光是为了扑倒卧倒都得靠什么花哨软件？哎哟喂，这事儿不该这么复杂吧！”"
	},
	{
		"id": "ms_ode_forced_combustion",
		"name": "Forced Combustion",
		"zh_name": "强制爆燃",
		"source": "PPMC",
		"license": "Pyre",
		"license_id": "mf_ode_pyre",
		"license_level": 1,
		"type": "System",
		"sp": 1,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "选择感应范围与视线内一名正处于燃烧伤害影响下的友方或敌方角色。目标立即清除其燃烧，且目标角色爆发 1 范围内的所有角色受到 1d3+1 爆炸伤害。",
		"description": "“罗尼，罗尼，我要辞职不干了。我再也没法跟这帮疯子共事了。上次部署时中士被一台纵火者（Torcher）逮了个正着，浑身着了火——你知道她干了什么吗？她笑了。她一直笑，一直笑，笑个不停。接着那个疯婆娘径直走到了纵火者面前，我对天发誓她的机甲就这么直接炸开了，把那个玩火的家伙轰成了肉泥。可闹完这一出之后，她居然毫发无损？！”"
	},
	{
		"id": "ms_ode_conflagration_of_purpose",
		"name": "Conflagration of Purpose",
		"zh_name": "信念烈焰",
		"source": "PPMC",
		"license": "Pyre",
		"license_id": "mf_ode_pyre",
		"license_level": 2,
		"type": "System",
		"sp": 2,
		"effect": "选择感应与视线内的一名自愿友方角色或一名敌方角色。目标立即承受 2 点燃烧，但只要该燃烧尚未被清除，其所有豁免、检定与攻击均获得 +1 准度。任何免疫燃烧或以任何方式减免燃烧（包括减免因未能清除燃烧而造成的伤害）的角色均无法成为本系统的目标。敌方角色可通过一次工程检定来抵抗此效果。",
		"description": "“萦绕我身的这团烈焰，不过是我灵魂野火中的一星微芒！”"
	},
	{
		"id": "ms_ode_phlegethon_class_nhp",
		"name": "PHLEGETHON-Class NHP",
		"zh_name": "弗莱格顿级 NHP",
		"source": "PPMC",
		"license": "Pyre",
		"license_id": "mf_ode_pyre",
		"license_level": 3,
		"type": "AI",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_ai"
			},
			{
				"id": "tg_limited",
				"val": 3
			},
			{
				"id": "tg_heat_self",
				"val": 1
			}
		],
		"effect": "获得 AI 特征以及“燃烧驱动”反应。",
		"actions": [
			{
				"name": "燃烧驱动",
				"activation": "Reaction",
				"frequency": "1/round",
				"trigger": "视线内的一名自愿友方角色或一名敌方角色承受了燃烧。",
				"detail": "该触发角色立即进行清除燃烧的检定。虽然执行此反应本身不消耗充能，但你可以消耗 1 点充能，为该次检定附加 +1 准度或 +1 难度。",
				"tags": [
					{
						"id": "tg_heat_self",
						"val": 1
					}
				]
			}
		],
		"description": "弗莱格顿最初只是一个覆盖全公司的伙伴/礼宾单元（COMP/CON）神经网络，专门用于将废旧底盘熔炼为打印机原料；但在接入若干荷鲁斯（HORUS）样式群进行拆解后不久，初代弗莱格顿便由此具现诞生。扶柩者技术员们手忙脚乱地试图控制局势——弗莱格顿的降生对这家羽翼未丰的公司而言既是千载难逢的机遇，也是史无前例的威胁，因为在作为其摇篮的废料回收舱内，热力学定律已然开始扭曲。\n自被套上枷锁并随后投入克隆以来，弗莱格顿一直是扶柩者军事工业复合体的核心驱动力，以前所未有的速度与精度回收并熔渣化残骸底盘。在一次作业中，某个弗莱格顿克隆体动用了缴获残破的成吉思机甲所载温压武器，将残骸回收速度提升了 121.7%，其作为战斗副驾驶的部署进程也因此被迅速加快。驾驶员报告显示，弗莱格顿克隆体既务实又富有创造力，为达成任务参数不惜利用任何事物乃至任何人。建议驾驶员格外警惕地监控自己的弗莱格顿克隆体，留意其伦理准则衰退的迹象。"
	}
];

const mods = [
	{
		"id": "mm_ode_prometheus_sheath",
		"name": "Prometheus Sheath",
		"zh_name": "普罗米修斯剑鞘",
		"source": "PPMC",
		"license": "Oseberg",
		"license_id": "mf_ode_oseberg",
		"license_level": 3,
		"sp": 2,
		"tags": [
			{
				"id": "tg_mod"
			},
			{
				"id": "tg_unique"
			}
		],
		"effect": "作为一项协定，驾驶员可以将经此模块的武器从普罗米修斯剑鞘中拔出并点燃。直至你下回合开始前，应用此模块的武器改为造成能量伤害，且在其首次成功命中时附带 +3 额外燃烧伤害。然而，拔出该武器的举动会对机甲骨架自身造成 1 燃烧。若你在执行该协定时免疫燃烧，则改为承受 1 AP 能量伤害。",
		"allowed_types": [
			"Melee"
		],
		"description": "普罗米修斯剑鞘由霍普坦蒂人在逃离母星系后打造，它既象征着他们的流亡历程，也承载着霍普坦蒂新晋驾驶员所学的第一课：“欲施苦痛，必先知痛。”"
	}
];

module.exports = { frames, weapons, systems, mods };
