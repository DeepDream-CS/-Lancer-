"use strict";

// 《新狂野西部》（V1.1.10 中文版）后半部：午夜、五美分、洋葱、倾卸、洛兰、左拉（6 部骨架与 36 件牌照装备 + 2 件内建装备）。

const frames = [
	{
		"id": "mf_nww_midnight",
		"name": "Midnight",
		"zh_name": "午夜",
		"source": "SCRAPPER",
		"mechtype": [
			"Striker"
		],
		"pdf_page": 23,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 2,
			"hp": 8,
			"evasion": 7,
			"edef": 6,
			"heatcap": 8,
			"repcap": 5,
			"sensor_range": 10,
			"tech_attack": 0,
			"save": 10,
			"speed": 3,
			"sp": 5
		},
		"mounts": [
			"Aux/Aux",
			"Flex",
			"Heavy"
		],
		"traits": [
			{
				"name": "雷声大",
				"description": "每当“午夜”需要修复压力时，它可以按 1 次维修值抵消 1 点压力伤害的比例进行修复，而非通常消耗。",
				"bonuses": [
					{
						"id": "cheap_stress",
						"val": 1
					}
				]
			},
			{
				"name": "雨点小",
				"description": "当“午夜”受到压力伤害时，它对所有“溢出”热度获得免疫，并将当前热度直接归零。"
			},
			{
				"name": "不是头一回了",
				"description": "“午夜”装备有一套老式瞄准套件。在发射武器前，“午夜”可以为其额外附加热度 2（自身）标签，以令该武器的攻击掷骰获得 +1 准度。"
			}
		],
		"core_system": {
			"name": "“赴汤蹈火”",
			"description": "ZF4 实心核炮在几乎所有能想到的方面都比 ZF3 更为先进。最大射程更短、毫无穿透力、散热表现惨不忍睹——ZF3 勉强只能算是一门穷人版实心核炮。它唯一的亮点在于谢尔曼 Mk I 的模块化特征：通过拆除部分紧急断电开关，换装手工设计的新型热控机构，这些经过深度魔改的谢尔曼 Mk I 能够在紧急泄热程序中从 ZF3 身上压榨出额外的效能。",
			"active_name": "向大海进军",
			"activation": "Reaction",
			"active_effect": "<b>应激激发（反应 · 1/场景 · 高效）：</b><b>触发：</b>“午夜”受到压力伤害时。 ZF3 实心核炮将多余热度喷涌排出。一条线形 10 区域内的所有角色受到 8 点燃烧伤害，且必须进行一次工程豁免，失败则陷入离散状态，直至其下个回合结束。此反应具有“高效”特征，在任何使用过该反应的场景结束时返还 1 点核心能力（CP）。",
			"efficient": true,
			"integrated": [
				"mw_nww_zf3_solidcore"
			],
			"active_actions": [
				{
					"name": "应激激发",
					"activation": "Reaction",
					"frequency": "1/encounter",
					"trigger": "“午夜”受到压力伤害时。",
					"detail": "ZF3 实心核炮将多余热度喷涌排出。一条线形 10 区域内的所有角色受到 8 点燃烧伤害，且必须进行一次工程豁免，失败则陷入离散状态，直至其下个回合结束。此反应具有“高效”特征，在任何使用过该反应的场景结束时返还 1 点核心能力（CP）。"
				},
				{
					"name": "ZF3 实心核炮",
					"activation": "Quick",
					"detail": "- **武器数据**：`线形 10 · 1d6 能量 + 1 燃烧`"
				}
			]
		},
		"description": "<p>作为全银河系仅次于埃弗勒斯的最受欢迎骨架，谢尔曼 Mk I 配备了众多安全防护功能，且拥有高得近乎令人忧心的最高耐温上限。然而近来，一些敢想敢干的驾驶员开始四处流传所谓的“午夜”改装方案——这套未经战地认证的土法魔改拆除了多达数十项安全措施，让机甲几乎沦为一颗随时可能炉心熔毁的定时炸弹。作为驾驭这台生人勿近的行走炸弹的回报，驾驶员们摸索出了将多余热量分流导入底盘内建的区域聚焦三型实心核（ZF3 SOLIDCORE）激光大炮的方法。</p><p>实现这种改装的破解手段目前无法应用于谢尔曼 Mk II，因为后者的安全机制已硬编码进其本质构造之中。尽管谢尔曼 Mk II 无疑是一台制造更为精良的机器，却时常被铁杆 Mk I 驾驶员嘲讽为锁得太死、太过安全。Mk I 的驾驶员们心知肚明，自己每次坐上那张廉价合成座椅都是在拿命豪赌——既然如此，至少该把场面搞得刺激点吧？为此他们无所不用其极：黑市魔改冷却棒、实心核炮专用高密度透镜，还有只要给钱就二话不说拆掉手动安全阀的野路子技师——只要价钱合适，什么改装都能搞定。</p><p>虽然任何头脑正常的驾驶员都绝不会考虑踏入一台经此改装的骨架，但少数胆大包天的枪骑兵却将它改造成了某种既令人胆寒、又真正出类拔萃的杰作。你该不会恰好就是其中之一吧？</p>"
	},
	{
		"id": "mf_nww_nickel",
		"name": "Nickel",
		"zh_name": "五美分",
		"source": "SCRAPPER",
		"mechtype": [
			"Striker"
		],
		"pdf_page": 26,
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 10,
			"evasion": 8,
			"edef": 7,
			"heatcap": 5,
			"repcap": 4,
			"sensor_range": 8,
			"tech_attack": 0,
			"save": 10,
			"speed": 4,
			"sp": 6
		},
		"mounts": [
			"Main/Aux",
			"Main/Aux"
		],
		"traits": [
			{
				"name": "子弹上膛",
				"description": "当“五美分”消耗 1 次维修值来修复一把被摧毁的武器时，它改为修复所有被摧毁的武器。"
			},
			{
				"name": "快速拔枪",
				"description": "获得「快速拔枪」协定（1/轮）：以一个协定，“五美分”可以使用任意一把已挂载的副武器发动攻击。<br>- **四十步（40 Paces）**：“五美分”可以在发射各件武器之间执行其标准移动，即使这些武器位于同一武器挂载点上，或是作为同一个动作（如交火或弹幕）的一部分发射亦然。",
				"use": "Round",
				"actions": [
					{
						"name": "快速拔枪",
						"activation": "Quick",
						"frequency": "1/round",
						"detail": "以一个协定，“五美分”可以使用任意一把已挂载的副武器发动攻击。<br>- **四十步（40 Paces）**：“五美分”可以在发射各件武器之间执行其标准移动，即使这些武器位于同一武器挂载点上，或是作为同一个动作（如交火或弹幕）的一部分发射亦然。"
					}
				]
			}
		],
		"core_system": {
			"name": "落日对峙",
			"description": "“五美分”几乎就是一只塞满枪械的铁箱子，一台行走的军火库。里里外外的一切多余部件都被拆了个精光，只为腾出更多空间来塞枪。这台骨架的优化重心根本不在于维修自身，而在于维修它的武装。",
			"active_name": "丧钟鸣响",
			"activation": "Protocol",
			"active_effect": "在本场景剩余时间内，获得“枪战对决（Shootout）”反应。",
			"passive_name": "滚烫枪铁",
			"passive_effect": "“五美分”已挂载的武器会依据其类型获得如下加成。每项加成每轮可应用一次：<br>• 大炮 — 攻击时：获得抛射标签。<br>• 发射器 — 攻击时：获得智慧标签。<br>• 巢房 — 攻击时：获得可靠 1（或使已有稳定值 +1）。<br>• CQB — 命中时：获得击退 1。<br>• 步枪 — 会心一击时：该次攻击获得 AP 标签。",
			"passive_actions": [
				{
					"name": "枪战对决",
					"activation": "Reaction",
					"frequency": "1/round",
					"trigger": "一次针对你的武器攻击已投出攻击掷骰，但尚未投掷伤害骰。",
					"detail": "选择你的一把已挂载武器，与该次攻击掷骰进行一次攻击对抗。若你胜出，触发此反应的角色的攻击掷骰落空，且你立即使用所选武器对其执行一次交火，并以本次对抗的投骰结果直接作为该次交火的攻击掷骰结果。"
				}
			]
		},
		"description": "<p>“智火公司那帮家伙老是跟我五分十分地斤斤计较，你懂吧？”玛雅·奇丘亚（Maya Chicyuia）在公鹿前哨站里往椅背上一靠。这间前哨站弥漫着汗臭、廉价啤酒和黑霉的味道，正是奇丘亚最适合出风头的地方。她的骨架大摇大摆地停在正门外，占了足足一打电动气垫摩托的车位。她朝桌对面的痰盂吐了一口嚼烟，一如既往地正中靶心。“我就只想要几个骨架用的下机匣，枪身其余部分我都自己造，懂吧？结果呢，就算我把机匣拆出来，他们非得按整把枪的全价收我钱！拜托，枪剩下那堆玩意儿不还在你们手里嘛，别把那破烂算我账上，老娘又不想要！按我算的，我只用了整把枪三成的料，那就只该付三成的钱！妈的，哪怕付一半的钱我都乐意，可全款？去他娘的，他们倒闭了我真他妈开心，全都滚蛋吧！”</p>"
	},
	{
		"id": "mf_nww_onion",
		"name": "Onion",
		"zh_name": "洋葱",
		"source": "SCRAPPER",
		"mechtype": [
			"Support"
		],
		"pdf_page": 29,
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 12,
			"evasion": 6,
			"edef": 10,
			"heatcap": 5,
			"repcap": 4,
			"sensor_range": 15,
			"tech_attack": 0,
			"save": 11,
			"speed": 3,
			"sp": 10
		},
		"mounts": [
			"Flex"
		],
		"traits": [
			{
				"name": "魔鬼的朋友",
				"description": "“洋葱”执行的锁定与扫描从不被视为敌对动作。此外，当它扫描一名目标时，可以选择全部三项扫描选项，而非仅选一项。",
				"use": "Free"
			},
			{
				"name": "我的朋友",
				"description": "每轮一次，当“洋葱”以一名友方机甲角色为目标执行科技动作时，它可以对其瞄准系统进行超频增压。直到该友方下个回合结束前，其所有攻击掷骰均获得 +1 加值。",
				"use": "Round"
			}
		],
		"core_system": {
			"name": "要和平，不要战争",
			"description": "“拜托伙计，咱们也不想跟你们打呀，我们就是想把这座工厂里的战利品平分一下。铁皮人帮和钢骨帮都得吃饭嘛，懂不懂？听着，咱们求同存异，放下武器，各走各的，当从来没见过彼此。要是你们老大不介意，待会儿我还可以带些多余的口粮去你们营地串个门。我跟大伙儿一样讨厌打印口粮砖，不过听说‘嘎嘣脆’炖的湿蜥蜴汤那叫一个绝！那玩意儿滑溜溜的，让我老想起我妈以前常做的秋葵——我们以前总爱炖一大锅秋葵配沃特菇抓饭，简直人间美味……哎呀，抱歉扯远了。我这就搬箱东西走人，祝你们在这儿比我手气好。今晚见啦，大块头！”",
			"active_name": "喘息空间",
			"activation": "Reaction",
			"active_effect": "以一个反应，当一名结构不超过 1 点的敌方角色即将作为新单位投入战场时，你可以劝说其三思而后行。该名 NPC 直到下一轮才能部署入场。此能力具有“高效”特征，在任何使用过该能力的场景结束时返还 1 点核心能力（CP）。",
			"efficient": true,
			"passive_name": "一见如故",
			"passive_effect": "每轮一次，当“洋葱”扫描一名目标时，它可以迫使目标进行一次系统豁免。失败时，该角色获得一颗初始点数为 1 的 d3 友谊骰，并在其每个回合结束时令点数递增 1。在其回合开始时，该角色依据友谊骰的当前点数承受以下效果，且高点数效果会与此前所有低点数效果叠加：<br>• 1 — 在其每个回合结束时受到 2 点热度。<br>• 2 — 其任何攻击均无法从准度中受益。<br>• 3 — 陷入晕眩状态直至其下个回合开始，随后失去友谊骰并结束该效果。每名角色每场景只能以此方式陷入晕眩一次。<br>除此之外，该友谊骰与相关效果将一直持续，直至“洋葱”再次使用“一见如故”、以敌对动作指定该目标，或目标以一个快速动作通过一次系统豁免来移除该效果。若有任意角色的友谊骰达到 3 点，你可以在场景结束时选择其中一名此类角色并与之进行非暴力互动；无论你是否选择互动，你都将从 GM 处获得一条与任务相关的关键情报。"
		},
		"description": "<p>作为外交官的首选骨架，“洋葱”是一块货真价实的璞玉——这台骨架专注于促成停战、架起沟通的桥梁，堪称混乱的（新）狂野西部中极具潜力的和平担保人。尽管战场上的休战很少能长久维持，但“洋葱”的驾驶员深谙如何将这份短暂的停火压榨出最大价值，为整支小队转化为实打实的战术优势。在一群主打高额输出的热血悍将中间，“洋葱”从不显得格格不入；它们往往是整支队伍的基石，而其驾驶员虽鲜少担任队长或领袖，却常常是团队背后真正的灵魂与主心骨。因浑圆的外形以及躯干正中那座醒目冷却塔飘散出的气味而得名，“洋葱”最初是作为一台废料处理机被攒出来的，起步于清理各种垃圾填埋场与废品回收站——而无数后世型号正是在那些同样的废品堆里拼装诞生的。人们后来观察到，“洋葱”废料处理系统收集的能量在完全转化为蒸汽后，竟会产生一种安抚平息的奇异效果。这一过程的运作机理至今仍缺乏研究、大体成谜；目前最接近真相的工作假说认为，在循环再造无数闲置机甲零件的过程中，“洋葱”无意间将数不清的半残 AI 卷进了自身系统，由此阴差阳错地产出了超因果蒸汽，并将其层层覆满自身与周遭环境。这一假说或许确有几分道理，因为此后建造的每一台“洋葱”，即便从未正式将哪怕一微米的废料转化为蒸汽，也照样能产生同样令人息兵罢战的迟滞安抚效应——这或许意味着，只要有哪怕一台“洋葱”成为某次超因果事件的奇点，同一事件终将波及所有现存乃至尚未诞生的“洋葱”。尽管围绕其运作原理仍迷雾重重，但在这个比以往任何时候都更需要和平的时代，无人怀疑“洋葱”作为调停者的卓绝成效。当法外之乱在星系边缘不断扩散蔓延，“洋葱”悄然盛开——宛如毒泽之中绽放的矮牵牛。</p>"
	},
	{
		"id": "mf_nww_spill",
		"name": "Spill",
		"zh_name": "倾卸",
		"source": "SCRAPPER",
		"mechtype": [
			"Defender"
		],
		"pdf_page": 32,
		"stats": {
			"size": 2,
			"structure": 4,
			"stress": 4,
			"armor": 3,
			"hp": 6,
			"evasion": 6,
			"edef": 8,
			"heatcap": 4,
			"repcap": 5,
			"sensor_range": 5,
			"tech_attack": -2,
			"save": 10,
			"speed": 5,
			"sp": 5
		},
		"mounts": [
			"Main",
			"Main",
			"Heavy"
		],
		"traits": [
			{
				"name": "祝你断腿",
				"description": "与倾卸邻接的敌对角色在攻击倾卸的盟友时获得 +2 难度。"
			},
			{
				"name": "混战摔打",
				"description": "倾卸的擒拿拥有威胁 3，且倾卸可以使用擒拿进行守望。如果倾卸成功对一名非邻接角色发起擒拿，该角色会被拉至与倾卸邻接的位置。"
			}
		],
		"core_system": {
			"name": "两全其美",
			"description": "“你会成为这个世界的巨人的，小子。一头真正势不可挡的蛮牛，狠狠撞碎那些精致得要命的瓷器。你会推平一整片街区，把这破地方彻底碾成碎渣。无人能挡。可一旦踏上这条路，你就再也下不来了。听我一句劝，一旦坐进那里面，等那股势头冲起来，你以为自己还能刹住几十吨重的废铁吗？你刹不住的。你会成为一颗耀眼的明星，小子——就像恒星爆发一样，把过去的一切全都烧成飞灰。亮得让人不敢相信。那片尘埃里有你，但也有其他所有人。如果可以的话，就拿这点安慰自己吧，这样活一场也不算太糟。”",
			"active_name": "谈魔魔至",
			"activation": "Protocol",
			"active_effect": "直到你的下个回合结束前，倾卸获得对所有伤害、热度与燃烧的抗性。在同一持续时间内，视线内所有敌对角色在针对倾卸盟友的攻击掷骰中获得 +3 难度。",
			"passive_name": "玻璃下巴",
			"passive_effect": "当视线内的一名盟友角色受到攻击时，在攻击者与目标之间拉一条连线。如果该连线与倾卸重叠，倾卸可以强制该攻击改为以自身为目标。"
		},
		"description": "<p>“‘倾卸’是一种粗制滥造的现场拼装怪胎，原本只为赶工期的强拆与爆破工程临时凑合而成。可它却在不该火的地方爆红了——如今你在雇佣兵行当里见到它的次数，比在那些拿着微薄薪水的普通施工队里还要多。论造价，‘倾卸’的平均生产成本大约只有最廉价的 IPS-N 铁皮罐头的二十分之一。其他骨架，哪怕是其他所谓的‘拾荒者’拼装机，好歹都是照着共享的、大体标准化的设计图复刻出来的。可‘倾卸’呢？世上没有哪两台‘倾卸’是一模一样的。无论何时、手头有什么破烂就能拼成什么样，‘倾卸’从头到尾只需要干好一件事——把周围的一切夷为平地——哪怕它是午饭前从垃圾堆里现攒出来的也无所谓，只要能把该推倒的东西全砸趴下，在驾驶员和承包商眼里，它就是再妥帖不过的好家伙。现在的问题是，‘倾卸’已经泛滥开来了，照这架势看，接下来要塌的东西可多着呢。反正覆水难收，哭也没用。”——拉多万·特雷尔-拉基，55 岁，三十年工龄老工头（原载于《斯卡斯顶层论坛报》）</p>"
	},
	{
		"id": "mf_nww_lorrain",
		"name": "Lorrain",
		"zh_name": "洛兰",
		"source": "SCRAPPER",
		"mechtype": [
			"Striker",
			"Controller"
		],
		"pdf_page": 35,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 1,
			"hp": 8,
			"evasion": 9,
			"edef": 6,
			"heatcap": 5,
			"repcap": 3,
			"sensor_range": 10,
			"tech_attack": 0,
			"save": 11,
			"speed": 5,
			"sp": 7
		},
		"mounts": [
			"Heavy"
		],
		"traits": [
			{
				"name": "远距长投",
				"description": "洛兰可将所有榴弹视为拥有射程 10。"
			},
			{
				"name": "蝴蝶球",
				"description": "每轮一次，当一名角色在由洛兰强制触发的豁免中失败时，其将陷入离散状态，持续至其下个回合结束。",
				"use": "Round"
			},
			{
				"name": "尘卷风",
				"description": "洛兰在自己的回合内享有软性掩护。",
				"use": "Turn"
			}
		],
		"core_system": {
			"name": "蓝图爆破",
			"description": "",
			"active_name": "哈迪斯装药",
			"activation": "Quick",
			"active_effect": "以射程 10 内的一个格子为目标。目标格爆发 2 范围内的所有敌对角色均必须进行一次系统豁免，失败则陷入晕眩状态直至其下个回合结束；同时还必须进行一次机体豁免，失败则受到 2d6 燃烧伤害（成功则伤害减半）。任何占据目标格的角色在这两项豁免中均自动失败。",
			"passive_name": "蓝图装药",
			"passive_effect": "（受限 2）洛兰可以消耗此系统的一次充能来投掷一枚蓝图装药，并从以下选项中选择一项：<br>• 震荡装药（榴弹，射程 10）：目标必须通过一次敏捷豁免，否则受到 1d6 爆炸伤害，并将所有角色视为隐形，持续至其下个回合结束。<br>• 高压装药（榴弹，射程 10）：目标必须通过一次工程豁免，否则受到 4 能量伤害并陷入固定状态，持续至其下个回合结束。<br>每当洛兰休息时，此系统恢复所有已消耗的受限充能。",
			"integrated": [
				"ms_nww_schematic_charges"
			],
			"passive_actions": [
				{
					"name": "蓝图装药",
					"activation": "Quick",
					"detail": "洛兰可以消耗此系统的一次充能来投掷一枚蓝图装药，并从以下选项中选择一项。每当洛兰休息时，此系统恢复所有已消耗的受限充能。"
				}
			]
		},
		"description": ""
	},
	{
		"id": "mf_nww_zola",
		"name": "Zola",
		"zh_name": "左拉",
		"source": "SCRAPPER",
		"mechtype": [],
		"pdf_page": 37,
		"stats": {
			"size": 1,
			"structure": 4,
			"stress": 4,
			"armor": 0,
			"hp": 10,
			"evasion": 9,
			"edef": 7,
			"heatcap": 5,
			"repcap": 3,
			"sensor_range": 12,
			"tech_attack": 0,
			"save": 10,
			"speed": 3,
			"sp": 7
		},
		"mounts": [
			"Flex",
			"Heavy"
		],
		"traits": [
			{
				"name": "趁虚冷枪",
				"description": "当视线内一名敌对角色的锁定被消耗时，左拉（原文作 Gambit）可对该目标造成 1 AP 动能伤害。"
			},
			{
				"name": "孤注一掷",
				"description": "每轮一次，当左拉打出会心一击时，其可对目标射程 5 且视线内的一名敌对角色施加锁定，无视感应范围。",
				"use": "Round"
			},
			{
				"name": "行军令",
				"description": "左拉及其感应范围内的盟友在每个场景的第一次攻击中获得 +1 准度。",
				"use": "Encounter"
			}
		],
		"core_system": {
			"name": "胜人一筹",
			"description": "",
			"active_name": "造王者",
			"activation": "Protocol",
			"active_effect": "在当前场景剩余时间内，每轮一次，当你或一名盟友打出会心一击时，你可以令该次攻击额外将目标击倒伏卧并使其陷入离散状态，持续至其下个回合结束。"
		},
		"description": "<p>你应该用另一台才对！</p>"
	}
];

const weapons = [
	{
		"id": "mw_nww_hunting_rifles",
		"name": "Hunting Rifles",
		"zh_name": "联装猎枪",
		"mount": "Auxiliary",
		"type": "Rifle",
		"source": "SCRAPPER",
		"license": "Nickel",
		"license_id": "mf_nww_nickel",
		"license_level": 1,
		"tags": [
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
				"type": "Kinetic",
				"val": "2"
			}
		],
		"description": "一组智火品牌的单兵猎枪，单凭其中任意一把都几乎无法对装甲骨架造成任何威胁。然而，鉴于其价格低廉且货源充足，神枪手与工程师们设计出了一种特殊的挂点模块，可将一大排猎枪并列固定，并通过机械联动将它们瞄准完全相同的落点。第一枪砸出凹痕，第二枪打弯板材，第三枪洞穿装甲——剩下的子弹则负责稳稳收割战果。"
	},
	{
		"id": "mw_nww_safety_shotgun",
		"name": "Safety Shotgun",
		"zh_name": "安全霰弹枪",
		"mount": "Main",
		"type": "CQB",
		"source": "SCRAPPER",
		"license": "Nickel",
		"license_id": "mf_nww_nickel",
		"license_level": 3,
		"sp": 1,
		"tags": [
			{
				"id": "tg_heat_self",
				"val": 2
			}
		],
		"range": [
			{
				"type": "Cone",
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
				"val": "4"
			}
		],
		"effect": "即使友方位于其影响区域内，此武器也不会以友方为目标。",
		"description": "智火公司好不容易造出一把好霰弹枪，结果还是给搞砸了。“便士法寻”（Penny Farthing）的理念看似简单，但技术门槛高到需要自带一整组处理器和硬盘；它对智慧弹药做出了全新诠释——弹壳内填充的专利“智慧霰弹”并非用于追踪特定敌人，而是逐瞬演算每一颗弹丸的弹道，并在出膛时于弹幕中自动聚拢避让，以免波及带有友方识别信号的角色。打出来的画面活像卡通片：一片铺天盖地的弹云当中，偏偏在你队友站着的地方留出一个机甲形状的窟窿。即便如此，这产品的营销还是一败涂地，公司过量囤积了大批注定卖不出去的耗材。"
	},
	{
		"id": "mw_nww_jackpot_pile_bunker",
		"name": "\"Jackpot\" Pile Bunker",
		"zh_name": "“头奖”打桩机",
		"mount": "Heavy",
		"type": "Melee",
		"source": "SCRAPPER",
		"license": "Spill",
		"license_id": "mf_nww_spill",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_overkill"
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
				"val": "1d6+3"
			}
		],
		"on_hit": "如果目标正被你擒拿，此武器获得 AP 标签，并额外增加 +1d6 爆炸基础伤害。",
		"description": "有时你志在必得却偏偏摸到一手好牌，有时万事顺心如意；有时你拼了老命也撞不上半点好运；而有时，眼前这一击实在痛快得让人无法放过。"
	},
	{
		"id": "mw_nww_bucket_arm",
		"name": "Bucket Arm",
		"zh_name": "铲斗臂",
		"mount": "Main",
		"type": "Melee",
		"source": "SCRAPPER",
		"license": "Spill",
		"license_id": "mf_nww_spill",
		"license_level": 1,
		"range": [
			{
				"type": "Threat",
				"val": 3
			}
		],
		"damage": [
			{
				"type": "Kinetic",
				"val": "1d3+2"
			}
		],
		"actions": [
			{
				"name": "掘起掩护",
				"activation": "Quick",
				"detail": "在射程 3 内掘出一块大小 1 的掩护。该掩护拥有 10 HP、1 装甲与 5 回避。如果射程内已有大小 1 的物件或掩护，你也可以改用此动作将其移动；否则，该掩护将直接从地面或周围环境中扯出。如果附近无可抓取之物，或你并未身处地面，则无法执行此动作。"
			}
		],
		"description": "许多驾驶员早已明白，当战场上遍布寻常残骸时，它们便大有可为。通过在战斗中与战后收集瓦砾，并徒手撕扯废墟碎块，你便能在残垣断壁的战场上硬生生开出一条道路。"
	},
	{
		"id": "mw_nww_zf3_solidcore",
		"name": "ZF3 Solidcore",
		"zh_name": "ZF3 实心核炮",
		"mount": "Main",
		"type": "Cannon",
		"tags": [
			{
				"id": "tg_heat_self",
				"val": 2
			}
		],
		"range": [
			{
				"type": "Line",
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
				"val": "1"
			}
		]
	},
	{
		"id": "mw_nww_fireball_cannon",
		"name": "\"FIREBALL\" Cannon",
		"zh_name": "“火球”大炮",
		"mount": "Auxiliary",
		"type": "Cannon",
		"source": "SCRAPPER",
		"license": "Midnight",
		"license_id": "mf_nww_midnight",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_heat_self",
				"val": 1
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
				"type": "Energy",
				"val": "1d3+1"
			}
		],
		"description": "作为一把等离子小口径手炮，智火等离子手枪的运行温度远高于大多数同口径武器。作为交换，它拥有显著更高的穿透力，至少能够稍微凿穿大多数装甲外壳。"
	},
	{
		"id": "mw_nww_impulse_cannon",
		"name": "Impulse Cannon",
		"zh_name": "脉冲大炮",
		"mount": "Heavy",
		"type": "Rifle",
		"source": "SCRAPPER",
		"license": "Midnight",
		"license_id": "mf_nww_midnight",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_heat_self",
				"val": 4
			},
			{
				"id": "tg_ap"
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
				"type": "Energy",
				"val": "1d6+4"
			}
		],
		"on_hit": "你的目标以及所有与其邻接的角色受到 1d6 AP 爆炸伤害。",
		"description": "直击骨架心脏的一枪：这门武器发射一枚带电弹丸，嵌入机甲承重架内部，使其短路并诱发反应堆产生一次小型爆炸性喷射。使用这门炮造成的附带毁伤极高——本来就该如此。"
	},
	{
		"id": "mw_nww_modular_gun",
		"name": "Modular Gun",
		"zh_name": "模块化枪械",
		"mount": "Main",
		"type": "Rifle",
		"source": "SCRAPPER",
		"license": "Nickel",
		"license_id": "mf_nww_nickel",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_reliable",
				"val": 1
			}
		],
		"range": [
			{
				"type": "Range",
				"val": 8
			},
			{
				"type": "Threat",
				"val": 3
			}
		],
		"damage": [
			{
				"type": "Kinetic",
				"val": "1d3+2"
			}
		],
		"effect": "此武器无法安装模块。",
		"on_attack": "决定此武器在本次攻击中属于哪一种远程武器类型（大炮、近战枪械［CQB］、发射器、巢房［Nexus］或步枪）。"
	},
	{
		"id": "mw_nww_slugger",
		"name": "SLUGGER",
		"zh_name": "强击棒",
		"mount": "Heavy",
		"type": "Melee",
		"source": "SCRAPPER",
		"license": "Lorrain",
		"license_id": "mf_nww_lorrain",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_knockback",
				"val": 3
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
		]
	},
	{
		"id": "mw_nww_losat",
		"name": "LOSAT",
		"zh_name": "LOSAT 反坦克导弹",
		"mount": "Main",
		"type": "Launcher",
		"source": "SCRAPPER",
		"license": "Zola",
		"license_id": "mf_nww_zola",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_ordnance"
			}
		],
		"range": [
			{
				"type": "Range",
				"val": 12
			}
		],
		"damage": [
			{
				"type": "Kinetic",
				"val": "1d6+1"
			}
		],
		"effect": "对抗位于射程 8 或更远处的目标时，此武器获得 +3 额外伤害。",
		"description": "视线直瞄反坦克武器（Line of Sight Anti-Tank）。"
	},
	{
		"id": "mw_nww_starstream_lod",
		"name": "Starstream LOD",
		"zh_name": "星流 LOD",
		"mount": "Superheavy",
		"type": "Nexus",
		"source": "SCRAPPER",
		"license": "Zola",
		"license_id": "mf_nww_zola",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_seeking"
			},
			{
				"id": "tg_ap"
			}
		],
		"range": [
			{
				"type": "Range",
				"val": 20
			}
		],
		"damage": [
			{
				"type": "Kinetic",
				"val": "4d6"
			}
		],
		"effect": "此武器只能以处于伏卧状态的角色为目标，或在消耗目标的锁定时对其进行攻击。",
		"description": "星流低轨道无人机（LOD）会从轨道上向敌人投下汽水罐大小的钨芯炮弹，但它需要清晰的目标或高级遥测数据才能准确命中。"
	},
	{
		"id": "mw_nww_crane_arm",
		"name": "Crane Arm",
		"zh_name": "起重机臂",
		"mount": "Superheavy",
		"type": "Melee",
		"source": "SCRAPPER",
		"license": "Spill",
		"license_id": "mf_nww_spill",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_loading"
			},
			{
				"id": "tg_reliable",
				"val": 4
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
				"val": "2d6+4"
			}
		],
		"effect": "在进行攻击前，你可以宣布卸空此武器。若你如此做，此次攻击改为以爆发 3 范围内的所有角色为目标。否则，此武器不会进入未装填状态。",
		"on_hit": "如果目标是物件或地形，它改为受到 30 AP 动能伤害，而非通常伤害。",
		"description": "这根从废弃工地买来或偷来的吊车大臂，勉强才算得上一件武器。末端拴着的拆迁铁球实在太过笨重，根本没法连续挥舞，但一旦甩开膀子砸出去，便能对人员与建筑造成难以估量的破坏。不知怎地，这件临时凑合的武装竟然发挥出了远超部件总和的威力。"
	}
];

const systems = [
	{
		"id": "ms_nww_rigged_fuel_injection",
		"name": "Rigged Fuel Injection",
		"zh_name": "私改燃料喷注",
		"type": "System",
		"sp": 3,
		"source": "SCRAPPER",
		"license": "Midnight",
		"license_id": "mf_nww_midnight",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_limited",
				"val": 2
			},
			{
				"id": "tg_unique"
			}
		],
		"actions": [
			{
				"name": "私改燃料喷注",
				"activation": "Protocol",
				"detail": "以一个协定，你可以消耗 1 次充能，获得对热度的抗性，直至本回合结束。"
			}
		],
		"description": "一剂土法勾兑的秘方，只要不至于让你的座驾像超新星一样原地升天，什么化学药剂都能往里头掺；经过实战检验，它以前管用过，也给过你足以死里逃生的筹码——在好戏散场前，何必非要刨根问底呢？反正总有人该打烊收场了。"
	},
	{
		"id": "ms_nww_snaptrap",
		"name": "Snaptrap",
		"zh_name": "捕兽夹",
		"type": "System",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Spill",
		"license_id": "mf_nww_spill",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_shield"
			},
			{
				"id": "tg_unique"
			}
		],
		"actions": [
			{
				"name": "布设捕兽夹",
				"activation": "Quick",
				"detail": "你可以消耗一个快速动作布设此陷阱。布设后，下一次当你成为近战攻击目标，或被你擒拿的角色试图夺取擒拿控制权或挣脱擒拿时，该角色会先受到 2 AP 动能伤害，并且必须通过一次机体豁免，否则将陷入固定状态且无法执行反应，持续至其下个回合结束。"
			}
		],
		"description": "你在机甲周身装满了机甲尺寸的捕兽夹；锯齿状的钢牙沿着你的四肢与主机身一路排布，随时准备咬住任何胆敢靠得太近的目标。"
	},
	{
		"id": "ms_nww_manual_failsafes",
		"name": "Manual Failsafes",
		"zh_name": "手动失效保护",
		"type": "System",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Spill",
		"license_id": "mf_nww_spill",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_shield"
			},
			{
				"id": "tg_unique"
			}
		],
		"effect": "当你受到结构伤害时，在该伤害效果结算完成后，你可以清除暴露状态并装填一件武器。",
		"description": "废料场里的工程奇迹——一整套令人眼花缭乱的机械联动装置，专为在遭受重创时抢救机能而设计。结构损伤响应程序与手动触发机关直接相连，让老练的驾驶员能够顺势重置散热口并自动完成武器再装填。"
	},
	{
		"id": "ms_nww_skeleton_crew_subalterns",
		"name": "\"Skeleton Crew\" Subalterns",
		"zh_name": "“骷髅班底”次级体",
		"type": "Deployable",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Spill",
		"license_id": "mf_nww_spill",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_deployable"
			}
		],
		"effect": "在射程 3 内的有效空格上放置两台“骷髅班底”次级体。它们会持续存在，直到被摧毁或你再次使用此系统。",
		"deployables": [
			{
				"name": "“骷髅班底”次级体",
				"type": "Deployable",
				"activation": "Quick",
				"size": 1,
				"hp": 5,
				"evasion": 10,
				"edef": 10,
				"detail": "这些次级体作为大小 1 的角色对敌对角色触发交战；如果两台人偶彼此邻接，则视为大小 2 的角色触发交战。此外，无论大小如何，敌对角色均无法穿过它们移动。"
			}
		],
		"description": "这套系统由六台联动速印机加班加点运转，以离散星域随处可见的废料为原料；智火公司的次级体套件采用了获授权的 GMS 分段小刀技术，用以拼装脆弱的次级体与其他机器人。“骷髅班底”足以胜任基本的家务与民用杂活，但在实战中却完全力不从心，只能勉强用来替敌对识别信号堵堵路。过于简陋的结构也让它们极其容易被摧毁，但这丝毫没能劝退那些急需找个伴的驾驶员。"
	},
	{
		"id": "ms_nww_ranger_links",
		"name": "Ranger Links",
		"zh_name": "游骑兵链路",
		"type": "Tech",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Onion",
		"license_id": "mf_nww_onion",
		"license_level": 1,
		"actions": [
			{
				"name": "游骑兵链路",
				"activation": "Quick Tech",
				"detail": "选择一名友方角色。你的目标可以以一个反应执行一次快速动作，只要该动作不属于敌对动作即可。",
				"tech_attack": true
			}
		],
		"description": "“智火公司的游骑兵系列装备最初面向远疆小队及其他民用领域研发，后来成了公司倒闭前清仓甩卖的主力。从侦察测距工具到能让打印口粮砖勉强下咽的调味粉包，游骑兵系列几乎无所不包。当然，不少用户打起了主意，试图把价格低廉的游骑兵系列改装成近似顶级的军规装备，因此智火公司很快在硬件中写死了若干校验限制来阻止这种行为。”"
	},
	{
		"id": "ms_nww_friendship_core",
		"name": "Friendship Core",
		"zh_name": "友谊核心",
		"type": "Tech",
		"sp": 1,
		"source": "SCRAPPER",
		"license": "Onion",
		"license_id": "mf_nww_onion",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"actions": [
			{
				"name": "友谊核心",
				"activation": "Quick Tech",
				"detail": "选择视线与感应范围内的一名友方角色。直到你的下个回合结束前，该角色无法以任何方式受到来自其友方的伤害，也无法对其友方造成伤害。",
				"tech_attack": true
			}
		],
		"description": "射界清晰，却担心误伤身旁的战友？今后不必再犯愁了——全赖全新推出的智火铁磁响应成像电磁纳米微粒判定器（F.R.I.E.N.D）瞄准中继！它采用与“便士法寻”霰弹枪同源的技术，能够以数字化手段接管瞄准套件，引导弹丸、炮弹与粒子束巧妙绕开你的同袍。你再也不用费神思考；把一切交给智火处理器代劳吧！"
	},
	{
		"id": "ms_nww_ten_ton_systems",
		"name": "Ten Ton Systems",
		"zh_name": "十吨级系统",
		"type": "System",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Onion",
		"license_id": "mf_nww_onion",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "当你执行“扫描”快速科技选项时，你会与目标的系统建立深层链路，使其自动失败下一次检定或豁免。此效果对每名角色每场景只能触发一次。",
		"description": "通过对自家系统动一番颇为阴险的手脚，你可以超频处理器，在读取局部驾驶舱数据流的同时反向写入指令。部分驾驶员因这套系统表面上酷似非法的认知控制技术而对其嗤之以鼻，但只要你克制住别对另一名驾驶员乱说话，大概就不会惹上麻烦。"
	},
	{
		"id": "ms_nww_sharpshooter_links",
		"name": "Sharpshooter Links",
		"zh_name": "神枪手链路",
		"type": "Tech",
		"sp": 3,
		"source": "SCRAPPER",
		"license": "Onion",
		"license_id": "mf_nww_onion",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"actions": [
			{
				"name": "稳健瞄准",
				"activation": "Quick Tech",
				"detail": "选择视线与感应范围内的一名角色。其下一次攻击不受掩护影响。此外，该次攻击可以无需视线直接指定目标角色，但若如此做，目标视为处于隐形状态。",
				"tech_attack": true
			},
			{
				"name": "大口径",
				"activation": "Quick Tech",
				"detail": "选择视线与感应范围内的一名角色；其下一次远程或近战攻击在命中时造成 +1d6 额外伤害。",
				"tech_attack": true
			}
		],
		"description": "如果你是一名急需帮手的观测员，智火神枪手作战套件就是满足你一切报点需求的一站式解决方案！为你的指定射手递上最趁手的子弹，为他们的瞄准套件超频增压！拥有我们这套专利一体化系统，你将再无所求！改变你的运气。改变你的枪法。改变你的人生。"
	},
	{
		"id": "ms_nww_upcycle",
		"name": "Upcycle",
		"zh_name": "循环再造",
		"type": "Tech",
		"sp": 3,
		"source": "SCRAPPER",
		"license": "Onion",
		"license_id": "mf_nww_onion",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"actions": [
			{
				"name": "快速循环再造",
				"activation": "Quick Tech",
				"detail": "选择视线与感应范围内的一名角色。该角色清除所有并非由其自身武器、系统等引起的受损、受扰、缓慢与固定异常。",
				"tech_attack": true
			},
			{
				"name": "完整循环再造",
				"activation": "Full Tech",
				"detail": "选择视线与感应范围内的一名角色。该角色清除暴露状态，以及你选择的全部并非由其自身武器、系统等引起的异常。",
				"tech_attack": true
			}
		],
		"description": "“散热口被强行开启，蒸汽从底盘后方喷涌而出，烈焰中弹开的核心锁铿然合拢。系统恢复正常，禅定般的宁静随之降临——你排清了体内的剧毒并活了下来，但枪声仍在耳畔回响。这是生死边缘的片刻喘息。”"
	},
	{
		"id": "ms_nww_hypertextual_linkages",
		"name": "Hypertextual Linkages",
		"zh_name": "超文本链接",
		"type": "Tech",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Onion",
		"license_id": "mf_nww_onion",
		"license_level": 3,
		"actions": [
			{
				"name": "超文本",
				"activation": "Quick Tech",
				"frequency": "1/round",
				"detail": "每轮一次，选择感应与视线范围内的一名友方角色；该角色陷入无形状态，直至其下个回合结束，或直至其以一个快速动作主动结束此效果。",
				"tech_attack": true
			}
		],
		"description": "这是一座向所有联网机甲投射广告软件的灵柩，就其表面功能而言，这套系统显得完全过度设计了。在所有受影响者的认知里，除了他们浏览的全联网页面开始充斥智火公司的链接与广告之外，什么也没发生。然而自从智火公司倒闭以来，这些广告█████ ██████，并且在页面加载期间频频出现怪异现象。或许这些问题向来存在，只是在网页████████之后变得更加显著。使用者不会感受到任何主观时间的流逝，但对所有外界观察者而言，在页面加载持续期间，██████ █████ █████。初步调查令我们相信，这座灵柩███████ █████████ █████████，以免任何其他事物分散他们的注意力。"
	},
	{
		"id": "ms_nww_juliette_missiles",
		"name": "Juliette Missiles",
		"zh_name": "朱丽叶导弹",
		"type": "System",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Nickel",
		"license_id": "mf_nww_nickel",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_limited",
				"val": 2
			},
			{
				"id": "tg_unique"
			}
		],
		"actions": [
			{
				"name": "激活朱丽叶导弹",
				"activation": "Protocol",
				"detail": "以一个协定，消耗 1 次充能来装填微型导弹发射器。直到你的下个回合结束前，每当你用一次攻击命中目标时，你都可以为目标打上一枚瞄准准星标记。角色可以以一个快速动作进行一次系统豁免来移除一枚准星标记。在你的下个回合结束时，每一名身上仍带有任意数量瞄准准星标记的角色受到 2 点 AP 爆炸伤害，并向你选择的方向被击退 2 格。"
			}
		],
		"description": "这类原本主要用于货运飞船舰载防卫的微型导弹，曾在航道海盗频发期间被疯狂过量生产——结果大批积压的剩余导弹流落民间，最终装进了各式自制土改骨架之中。"
	},
	{
		"id": "ms_nww_overtures",
		"name": "Overtures",
		"zh_name": "序曲",
		"type": "System",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Nickel",
		"license_id": "mf_nww_nickel",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"actions": [
			{
				"name": "蓄能极轻扳机",
				"activation": "Quick",
				"detail": "以一个快速动作对此系统进行充能，调校反射神经。在已充能期间，你获得“极轻扳机（Hair Trigger）”反应。该系统同时最多只能保存 1 次充能，但充能会一直持续至本场景结束或被消耗为止。"
			},
			{
				"name": "极轻扳机",
				"activation": "Reaction",
				"trigger": "当“序曲”处于已充能状态，且射程 3 内的一名敌方角色以一名友方角色为目标发动攻击时。",
				"detail": "立即对触发此反应的角色执行一次交火。此次交火会打断触发攻击，并在其之前结算。"
			}
		],
		"description": "西蒙迈出那四十步，全力狂奔，却浑然不知自己正一头栽进捕虎陷阱。他最后一支舞已经落幕，他再也不会向前迈步了——他再也迈不动了。"
	},
	{
		"id": "ms_nww_ready_for_anything",
		"name": "Ready For Anything",
		"zh_name": "万全准备",
		"type": "System",
		"sp": 1,
		"source": "SCRAPPER",
		"license": "Midnight",
		"license_id": "mf_nww_midnight",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_indestructible"
			}
		],
		"effect": "当你受到压力伤害时，你可以投掷一颗 d6。每次任务一次，若骰出 6，你免于受到此次压力伤害，保持在热度上限，随后清除 3 点热度。此系统不能作为系统创伤的有效目标。",
		"description": "这套应急分流装置廉价、一次性，且很难再做改进。尽管如此，它确实能救你一命——它会从反应堆向高空喷射出一道锥形热流，省得再开启其他散热口。不过它并不靠谱，只有在完美条件下才能起效，而战场上很难复现这种条件。"
	},
	{
		"id": "ms_nww_rapid_reboot",
		"name": "Rapid Reboot",
		"zh_name": "快速开机",
		"type": "System",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Midnight",
		"license_id": "mf_nww_midnight",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"actions": [
			{
				"name": "闪速开机",
				"activation": "Free",
				"frequency": "1/scene",
				"detail": "每场景一次，你可以以一个自由动作执行开机。"
			}
		],
		"description": "你打印了一根存有轻量级开源操作系统的闪存盘，可在主系统重新上线期间短时间接管并运行你的机甲。"
	},
	{
		"id": "ms_nww_cerberus_reactor",
		"name": "CERBERUS Reactor",
		"zh_name": "刻耳柏洛斯反应堆",
		"type": "System",
		"sp": 3,
		"source": "SCRAPPER",
		"license": "Midnight",
		"license_id": "mf_nww_midnight",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_limited",
				"val": 3
			},
			{
				"id": "tg_unique"
			}
		],
		"effect": "即使充能耗尽，此系统也始终是系统创伤的有效目标。每当你将要陷入受损状态时，你可以改为选择陷入暴露状态，直至你的下个回合结束。此外，当你在处于暴露状态时被一次攻击命中，你可以以一个反应消耗此系统的 1 次充能，以获得对该次攻击伤害的抗性。",
		"description": "刻耳柏洛斯反应堆是一把双刃剑：它能手动打开骨架上的散热口，以主动暴露弱点为代价避免瞄准启发式算法受到干扰。与此同时，该反应堆经过高度加固，承受打击的能力远胜同类竞品。但即便如此，这层厚重装甲板在猛烈、持续且精准的火力下也撑不了太久。"
	},
	{
		"id": "ms_nww_schematic_charges",
		"name": "SCHEMATIC CHARGES",
		"zh_name": "蓝图装药",
		"type": "System",
		"sp": 0,
		"tags": [
			{
				"id": "tg_grenade"
			},
			{
				"id": "tg_limited",
				"val": 2
			}
		],
		"effect": "洛兰可以消耗此系统的一次充能来投掷一枚蓝图装药，并从以下选项中选择一项。每当洛兰休息时，此系统恢复所有已消耗的受限充能。",
		"actions": [
			{
				"name": "震荡装药",
				"activation": "Quick",
				"detail": "（榴弹，射程 10）目标必须通过一次敏捷豁免，否则受到 1d6 爆炸伤害，并将所有角色视为隐形，持续至其下个回合结束。"
			},
			{
				"name": "高压装药",
				"activation": "Quick",
				"detail": "（榴弹，射程 10）目标必须通过一次工程豁免，否则受到 4 能量伤害并陷入固定状态，持续至其下个回合结束。"
			}
		]
	},
	{
		"id": "ms_nww_safety_threshold",
		"name": "SAFETY THRESHOLD",
		"zh_name": "安全阈值",
		"type": "System",
		"sp": 1,
		"source": "SCRAPPER",
		"license": "Lorrain",
		"license_id": "mf_nww_lorrain",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "你自动通过每个场景中进行的第一次检定或豁免。"
	},
	{
		"id": "ms_nww_base_charges",
		"name": "BASE CHARGES",
		"zh_name": "基础装药",
		"type": "System",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Lorrain",
		"license_id": "mf_nww_lorrain",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_grenade"
			},
			{
				"id": "tg_unique"
			}
		],
		"effect": "获得以下选项，每项每场景限用一次。",
		"actions": [
			{
				"name": "EMP 装药",
				"activation": "Quick",
				"frequency": "1/scene",
				"detail": "（榴弹，射程 5）目标必须通过一次系统豁免，否则陷入受扰状态直至其下个回合结束。无论豁免成功与否，目标在同一持续时间内均无法使用科技动作，也无法从科技动作中受益。"
			},
			{
				"name": "真空装药",
				"activation": "Quick",
				"frequency": "1/scene",
				"detail": "（榴弹，射程 5，溅射 1）目标必须通过一次机体豁免，否则受到 2 爆炸伤害并被击倒伏卧。豁免成功时伤害减半且不会被击倒伏卧。"
			}
		]
	},
	{
		"id": "ms_nww_explosive_printers",
		"name": "EXPLOSIVE PRINTERS",
		"zh_name": "炸药打印机",
		"type": "System",
		"sp": 1,
		"source": "SCRAPPER",
		"license": "Lorrain",
		"license_id": "mf_nww_lorrain",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_unique"
			}
		],
		"effect": "每次休息期间，你的受限地雷与榴弹系统各恢复 1 次充能。此系统永远不会成为系统创伤的有效目标。"
	},
	{
		"id": "ms_nww_gravity_latch",
		"name": "GRAVITY LATCH",
		"zh_name": "引力栓锁",
		"type": "System",
		"sp": 3,
		"source": "SCRAPPER",
		"license": "Lorrain",
		"license_id": "mf_nww_lorrain",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_grenade"
			},
			{
				"id": "tg_limited",
				"val": 2
			},
			{
				"id": "tg_unique"
			}
		],
		"actions": [
			{
				"name": "质量反应器",
				"activation": "Quick",
				"detail": "（榴弹，射程 5）目标必须通过一次工程豁免，否则该反应器将附着并启动。受影响的角色在每个自己的回合结束时都会受到 4 AP 能量伤害与 2 热度，除非其正与一名自身盟友角色邻接。此效果持续至该角色在与一名盟友角色邻接的状态下结束其回合为止。"
			}
		],
		"deployables": [
			{
				"name": "引力井",
				"type": "Mine",
				"activation": "Quick",
				"detail": "（地雷，爆发 3）爆发范围内的所有敌对角色均会被尽可能拉近至爆心，并必须通过一次机体豁免，否则受到 1d6+3 动能伤害，豁免成功则伤害减半。"
			}
		]
	},
	{
		"id": "ms_nww_flak_bombs",
		"name": "Flak Bombs",
		"zh_name": "破片炸弹",
		"type": "System",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Lorrain",
		"license_id": "mf_nww_lorrain",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_limited",
				"val": 2
			},
			{
				"id": "tg_grenade"
			},
			{
				"id": "tg_unique"
			}
		],
		"actions": [
			{
				"name": "投掷破片炸弹",
				"activation": "Free",
				"detail": "在你的回合中，当射程 10 内的一名敌对角色豁免失败时，你可以消耗此系统的一次充能，以自由动作投掷一枚破片炸弹。若如此做，直到其下个回合结束前，目标每次发动攻击时都会在攻击掷骰前受到 2 AP 爆炸伤害。"
			}
		]
	},
	{
		"id": "ms_nww_pep_talk",
		"name": "Pep Talk",
		"zh_name": "鼓劲打气",
		"type": "System",
		"sp": 1,
		"source": "SCRAPPER",
		"license": "Zola",
		"license_id": "mf_nww_zola",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_indestructible"
			}
		],
		"effect": "当射程 10 内的一名盟友被施加了一项并非由其自身系统、天赋等造成的异常时，你可以立即清除该异常，同时摧毁此系统。此系统无法以任何其他方式被摧毁。"
	},
	{
		"id": "ms_nww_angular_facing_support",
		"name": "Angular Facing Support",
		"zh_name": "倾角朝向支援",
		"type": "Tech",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Zola",
		"license_id": "mf_nww_zola",
		"license_level": 1,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_heat_self",
				"val": 1
			}
		],
		"actions": [
			{
				"name": "向后转",
				"activation": "Quick Tech",
				"detail": "选择视线与感应范围内的一名盟友角色。直到其下个回合结束前，目标获得对距离其最近的敌对角色所造成的所有伤害、热度与燃烧的抗性。",
				"tech_attack": true
			}
		]
	},
	{
		"id": "ms_nww_sonar_charges",
		"name": "SONAR Charges",
		"zh_name": "声呐装药",
		"type": "System",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Zola",
		"license_id": "mf_nww_zola",
		"license_level": 2,
		"tags": [
			{
				"id": "tg_grenade"
			},
			{
				"id": "tg_limited",
				"val": 3
			},
			{
				"id": "tg_unique"
			}
		],
		"effect": "在你的每个回合结束时，所有邻接的敌对角色获得锁定。",
		"actions": [
			{
				"name": "脉冲探测榴弹",
				"activation": "Quick",
				"detail": "（榴弹，射程 10，溅射 2）直到你的下个回合结束前，溅射范围内的所有物件与地形不再提供掩护，也不再阻挡视线。"
			}
		],
		"deployables": [
			{
				"name": "回波地雷",
				"type": "Mine",
				"activation": "Quick",
				"detail": "（地雷，线形 5）此地雷引爆时会朝向触发角色的方向射出一条线形 5 的主动应答器路径。受影响的敌对角色不再能从掩护中受益，且对你与你的盟友而言始终视为处于视线之内。受影响的角色可以消耗一个完整动作并通过一次系统豁免来结束此效果。"
			}
		]
	},
	{
		"id": "ms_nww_targeted_fire",
		"name": "Targeted Fire",
		"zh_name": "集火打击",
		"type": "Tech",
		"sp": 2,
		"source": "SCRAPPER",
		"license": "Zola",
		"license_id": "mf_nww_zola",
		"license_level": 3,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_limited",
				"val": 1
			}
		],
		"actions": [
			{
				"name": "标亮集火",
				"activation": "Quick Tech",
				"detail": "以快速科技将感应范围内的一名敌对角色指定为高价值目标（HVT）。情报显示该高价值目标的机甲存在一处隐蔽而致命的缺陷。每轮一次，每名盟友角色均可为自己的某一次攻击附加“命中时：此次攻击的伤害无法以任何方式减免”效果。此效果持续至当前场景结束，或直到该高价值目标消耗一个快速动作并通过一次机体豁免修复该弱点为止。当场上已存在你指定的高价值目标时，无法再次使用此系统。",
				"tech_attack": true
			}
		]
	}
];

const mods = [
	{
		"id": "mm_nww_reliability_refit",
		"name": "Reliability Refit",
		"zh_name": "可靠化改装",
		"source": "SCRAPPER",
		"license": "Nickel",
		"license_id": "mf_nww_nickel",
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
		"effect": "选择一件武器，使其获得以下两项效果中的一项或全部：<br>• 热度 2（自身）与可靠 2<br>• 重火器与精准"
	}
];

module.exports = { frames, weapons, systems, mods };
