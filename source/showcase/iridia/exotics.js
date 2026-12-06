"use strict";

// 《伊瑞迪亚实地指南 1.7.1》18 项奇异机甲装备（3 件奇异武器 + 15 项奇异系统）

module.exports = {
	weapons: [
	{
		"id": "moff_exo_refractive_blade",
		"name": "Refractive Blade",
		"zh_name": "折射光刃",
		"kind": "weapon",
		"mount": "Main",
		"type": "Melee",
		"sp": 1,
		"range": [
			{
				"type": "Threat",
				"val": 2
			}
		],
		"damage": [
			{
				"type": "Energy",
				"val": "1d3+1"
			}
		],
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_ap"
			},
			{
				"id": "tg_exotic"
			}
		],
		"on_attack": "每当你以此武器指定一名角色为目标时，你可以额外选择位于前一名目标<b>射程 2</b>内的另一名目标。此连锁选择可无限延续，但每名角色在本次攻击中至多只能被选为目标一次。待全部目标选定完毕后，统一结算本次攻击。",
		"description": "由伊瑞迪亚元宝库中发掘的虹彩晶体雕琢而成的长剑，存世寥寥无几。剑锋挥落之际，所有映入其晶面的目标皆难逃一斩。",
		"pdf_page": 91
	},
	{
		"id": "moff_exo_godslayer_nexus",
		"name": "Godslayer Nexus",
		"zh_name": "弑神巢房",
		"kind": "weapon",
		"mount": "Main",
		"type": "Nexus",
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
				"val": "1d3+3"
			}
		],
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_smart"
			},
			{
				"id": "tg_exotic"
			},
			{
				"id": "tg_limited",
				"val": 2
			}
		],
		"on_attack": "在掷命中骰前，你可以消耗此武器的 <b>1 次使用次数</b>。若如此做，本次攻击获得<b>可靠 6（Reliable 6）</b>，且其伤害无法以任何方式减免。",
		"effect": "<p>此武器常规攻击时<b>不会</b>消耗受限次数，即使剩余 <b>0 次</b>仍可正常开火。在<b>休息（Rest）</b>期间，你每消耗 <b>1 点维修（Repair）</b>便可为此武器回复 <b>1 次使用次数</b>。</p>",
		"description": "知晓赫斯提亚陨落真相之人相信，这正是当初弑神兵器的残骸。它经元宝库扭曲异化、被伊瑞迪亚远征队回收，这件亵渎之器吞噬眼前一切。",
		"pdf_page": 91
	},
	{
		"id": "moff_exo_aetherlance",
		"name": "Aetherlance",
		"zh_name": "以太长枪",
		"kind": "weapon",
		"mount": "Superheavy",
		"type": "Melee",
		"range": [
			{
				"type": "Threat",
				"val": 10
			}
		],
		"damage": [
			{
				"type": "Energy",
				"val": "2d6+4"
			}
		],
		"tags": [
			{
				"id": "tg_seeking"
			},
			{
				"id": "tg_ordnance"
			},
			{
				"id": "tg_reliable",
				"val": 4
			},
			{
				"id": "tg_exotic"
			}
		],
		"on_attack": "位于你与目标之间路径上的所有角色承受 <b>4 能量伤害</b>。",
		"description": "依托“赫墨拉”的空间扭曲原理锻造而成的原型兵器，因对机甲而言过于笨重而遭弃用。目前工程师们正试图将其放大，改造成地表对轨防卫炮台。",
		"pdf_page": 91
	}
],
	systems: [
	{
		"id": "moff_exo_shimmering_wings",
		"name": "Shimmering Wings",
		"zh_name": "微光羽翼",
		"kind": "system",
		"type": "Shield",
		"sp": 3,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_exotic"
			},
			{
				"id": "tg_shield"
			},
			{
				"id": "tg_overshield"
			},
			{
				"id": "tg_limited",
				"val": 3
			}
		],
		"actions": [
			{
				"name": "微光羽翼",
				"activation": "Quick",
				"detail": "<p>消耗 1 次使用次数，将<b>射程 5</b>内的一名盟友裹入微光与璀璨羽翼之中。目标获得等同于你 <b>毅力+4</b> 的<b>护盾（Overshield）</b>。只要目标仍保有此护盾，其因任何原因移动时均可<b>悬浮（Hover）</b>。若目标在半空中失去此护盾且无其他飞行手段，其立刻坠落，但不会因此承受坠落伤害。</p>"
			}
		],
		"description": "赫斯提亚赐予最信赖之人的恩物，如今尚能运转的已屈指可数。它仿佛召来女神的一缕化身守望你珍视之人，庇护其安危并携其翱翔天际。",
		"pdf_page": 92
	},
	{
		"id": "moff_exo_lunar_eclipse",
		"name": "Lunar Eclipse",
		"zh_name": "月蚀",
		"kind": "system",
		"type": "System",
		"sp": 1,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_exotic"
			},
			{
				"id": "tg_limited",
				"val": 3
			}
		],
		"actions": [
			{
				"name": "月蚀",
				"activation": "Quick Tech",
				"detail": "<p>对你<b>感应</b>与视线范围内的一名角色发动一次<b>科技攻击</b>。命中时，目标承受 <b>2 热度</b>，且直到其下个回合结束前仅拥有对相邻空间的视线。</p>"
			}
		],
		"description": "敬奉银之女士之人常被世人仅仅与月光联系在一起；但其中智者皆知，光明的缺席同样是月亮不可分割的一面，且能亲手唤来那片幽暗。",
		"pdf_page": 92
	},
	{
		"id": "moff_exo_heart_of_the_reckoning",
		"name": "Heart of the Reckoning",
		"zh_name": "清算之心",
		"kind": "system",
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_exotic"
			}
		],
		"effect": "<p>每当你承受<b>结构伤害</b>时（即使你因此被摧毁），创造一片持续至场景结束的<b>爆发 1</b>灰蛊纳米云区域。敌对角色每轮首次进入该区域或在其中开始其回合时，必须通过一次<b>工程豁免</b>，否则承受 <b>4 燃烧</b>；豁免成功则减半。</p>",
		"description": "从一台清算军指挥机甲上生生扯下并改写的模块，其中的纳米机器人被重新编程以在遭受重创时护卫宿主。被驯服的虫群猛扑向指定敌军，却始终小心避开操控者珍视的一切。",
		"pdf_page": 92
	},
	{
		"id": "moff_exo_hestias_wrath",
		"name": "Hestia's Wrath",
		"zh_name": "赫斯提亚之怒",
		"kind": "system",
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_exotic"
			},
			{
				"id": "tg_limited",
				"val": 1
			}
		],
		"actions": [
			{
				"name": "赫斯提亚之怒",
				"activation": "Full",
				"detail": "<p>消耗 1 次使用次数，选择<b>射程 10</b>内的一个目标（即使不在视线内）。目标必须通过一次<b>敏捷豁免</b>，否则承受 <b>4d6 能量伤害</b>并陷入<b>受损（Impaired）</b>；豁免成功则伤害减半且免于受损。无论豁免成败，正在飞行的目标立刻坠落。来自此系统的伤害无法以任何方式减免。</p>"
			}
		],
		"description": "亲历辉光城保卫战的幸存者至今仍记得山腹中迸射向苍穹的霹雳雷霆——赫斯提亚降罚恶魔之时，天地皆为之焦灼。那终究未能挽狂澜于既倒，但她的威能仍留存世间，等待虔诚者再度引动。",
		"pdf_page": 92
	},
	{
		"id": "moff_exo_argent_cloak",
		"name": "Argent Cloak",
		"zh_name": "银辉斗篷",
		"kind": "system",
		"type": "System",
		"sp": 1,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_exotic"
			}
		],
		"effect": "<p>每当你执行<b>脱离（Disengage）</b>时，你可以进入<b>无形（Intangible）</b>状态，持续至本回合结束。</p>",
		"description": "门徒“银纱”的罕见机甲尺寸版本。披覆于身时，机甲仿佛彻底遁出一切探测，甚至能滑入常理绝不允许踏足的缝隙之中。",
		"pdf_page": 92
	},
	{
		"id": "moff_exo_knights_honour",
		"name": "Knight's Honour",
		"zh_name": "骑士荣耀",
		"kind": "system",
		"type": "Shield",
		"sp": 1,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_shield"
			},
			{
				"id": "tg_exotic"
			}
		],
		"effect": "<p>每当你执行<b>受身（Brace）</b>时，你可以选择视线内的一名盟友，使其获得对所有伤害与<b>热度</b>的<b>抗性（Resistance）</b>，持续至你的下个回合开始。</p><p>当视线内的一名盟友因一次攻击承受伤害时，你可以作为<b>反应</b>立刻执行<b>受身</b>，但必须选择该盟友作为此系统的目标，且上述抗性对该次触发攻击即时生效。</p>",
		"description": "赐予在骑士团中立下赫赫功勋之人的嘉奖，内部铭刻着护佑佩戴者盟友的防护结界。",
		"pdf_page": 92
	},
	{
		"id": "moff_exo_silver_statuette",
		"name": "Silver Statuette",
		"zh_name": "白银小像",
		"kind": "system",
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_overshield"
			},
			{
				"id": "tg_limited",
				"val": 2
			},
			{
				"id": "tg_exotic"
			}
		],
		"deployables": [
			{
				"name": "白银小像",
				"type": "Deployable",
				"detail": "<p>消耗 1 次使用次数，在相邻空间部署一尊<b>大小 1/2</b> 的白银小像。小像自带等同于你 <b>毅力+4</b> 的<b>护盾（Overshield）</b>；部署时使用者还可消耗<b>维修点数（Repairs）</b>，每消耗 1 点维修便为其额外增加 <b>+10 护盾</b>（至多 <b>+20 护盾</b>）。</p><p>作为<b>反应</b>，每当位于小像<b>射程 3</b>内由你选择的任意角色或物体承受伤害时，你可以允许其如同消耗自身护盾般消耗白银小像的<b>护盾</b>。</p>",
				"en": "Statuette",
				"activation": "Quick",
				"size": 0.5,
				"hp": "5",
				"evasion": "10"
			}
		],
		"description": "一尊动物造型的精致小雕像。门徒们深信，每经历一位主人，小像的庇护之力便会随之增长……有时真叫人分不清那是确有灵验，还是纯粹信念使然。",
		"pdf_page": 92
	},
	{
		"id": "moff_exo_noble_prowess",
		"name": "Noble Prowess",
		"zh_name": "贵族风范",
		"kind": "system",
		"type": "System",
		"sp": 3,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_limited",
				"val": 2
			},
			{
				"id": "tg_exotic"
			}
		],
		"actions": [
			{
				"name": "贵族风范",
				"activation": "Protocol",
				"detail": "<p>当你激活此<b>协定（Protocol）</b>时，你可以消耗 1 次使用次数，清除自身一项并非由你自身武器、系统或天赋造成的<b>固定（Immobilized）</b>、<b>受损（Impaired）</b>、<b>受扰（Jammed）</b>、<b>锁定（Lock On）</b>或<b>缓慢（Slowed）</b>状态。</p>"
			}
		],
		"description": "贵族家族授予展露潜质或曾施以援手者的徽记。单是知晓自己蒙受青睐，便足以激励驾驶员建功立业。",
		"pdf_page": 92
	},
	{
		"id": "moff_exo_archaeological_adaptation",
		"name": "Archaeological Adaptation",
		"zh_name": "考古环境适配",
		"kind": "system",
		"type": "System",
		"sp": 1,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_exotic"
			}
		],
		"effect": "<p>你获得对地形或环境效果造成的伤害与<b>热度</b>的<b>抗性（Resistance）</b>，且在对抗其引发的任何豁免或检定时获得 <b>+1 准度</b>。此外，你在零重力或水下环境中行动如常。</p>",
		"description": "收复者（Reclaimers）时常必须在险恶环境中长期作业，他们摸索出运用盾幕与结界确保装备在极端工况下照常运转的诀窍。",
		"pdf_page": 92
	},
	{
		"id": "moff_exo_crippling_strike",
		"name": "Crippling Strike",
		"zh_name": "致残打击",
		"kind": "system",
		"type": "System",
		"sp": 3,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_limited",
				"val": 2
			},
			{
				"id": "tg_exotic"
			}
		],
		"actions": [
			{
				"name": "致残打击",
				"activation": "Quick",
				"detail": "<p>消耗 1 次使用次数，选择一名与你相邻、且正与你处于<b>擒拿（Grapple）</b>中或陷入<b>伏卧（Prone）</b>状态的角色。目标必须立刻在<b>结构伤害表（Structure Damage Table）</b>上掷骰，掷骰数量等于其当前已记录的<b>结构伤害 + 1</b>。</p>"
			}
		],
		"description": "CPT 精通无数瘫痪敌手的招数——从声东击西、缴械到彻底失能。即便换乘庞大机甲，其中不少绝招依然屡试不爽。",
		"pdf_page": 92
	},
	{
		"id": "moff_exo_nanofrequency_override",
		"name": "Nanofrequency Override",
		"zh_name": "纳米频率超控",
		"kind": "system",
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_exotic"
			},
			{
				"id": "tg_limited",
				"val": 3
			}
		],
		"actions": [
			{
				"name": "纳米频率超控",
				"activation": "Quick Tech",
				"detail": "<p>选择你<b>感应</b>与视线范围内的一名敌对角色。直到其下个回合结束前，目标无法执行<b>反应</b>、不会引发交战，且无法争夺或控制目标点与控制区。</p>"
			}
		],
		"description": "清算军降临时常伴随着一阵刺耳失谐信号，令一切机械迟滞失灵。虽极难复刻，但勉强尚可拷贝——只是每次发射拷贝体都会进一步损毁存储介质。",
		"pdf_page": 92
	},
	{
		"id": "moff_exo_concussion_charges",
		"name": "Concussion Charges",
		"zh_name": "震荡装药",
		"kind": "system",
		"type": "Deployable",
		"sp": 2,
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
				"id": "tg_exotic"
			}
		],
		"actions": [
			{
				"name": "震荡榴弹",
				"activation": "Quick",
				"range": [
					{ "type": "Range", "val": 5 },
					{ "type": "Blast", "val": 2 }
				],
				"detail": "<p>在<b>射程 5</b>内投掷一枚震荡榴弹。<b>溅射 2</b>区域内的所有角色必须通过一次<b>机体豁免</b>，否则被推离爆心 <b>5 格</b>；豁免成功则仅被推动 <b>2 格</b>。</p>",
				"en": "Concussion Grenade"
			}
		],
		"deployables": [
			{
				"name": "震荡地雷",
				"type": "Mine",
				"detail": "<p>当角色移动至与其相邻或经过其上方时，此地雷引爆。<b>爆发 2</b>区域内的所有角色必须通过一次<b>机体豁免</b>，否则被推离爆心 <b>5 格</b>；豁免成功则仅被推动 <b>2 格</b>。无论豁免成败，受影响角色均被击倒陷入<b>伏卧（Prone）</b>。</p>",
				"en": "Concussion Mine"
			}
		],
		"description": "几乎专供 CPT 机甲列装的震荡装药，前身源自双脉冲弹药的冲击波战斗部。改造此类弹头精细万分，但实战效果无可挑剔。",
		"pdf_page": 92
	},
	{
		"id": "moff_exo_lockdown_drone",
		"name": "LOCKDOWN Drone",
		"zh_name": "封锁无人机",
		"kind": "system",
		"type": "Drone",
		"sp": 2,
		"tags": [
			{
				"id": "tg_exotic"
			},
			{
				"id": "tg_unique"
			}
		],
		"effect": "<p>将<b>封锁无人机</b>部署至你<b>感应</b>与视线范围内的任意空闲空间。敌对角色无法从增援（Reinforcements）中进入该无人机<b>爆发 3</b>范围内的战场空间。此外，此无人机可以争夺与控制任务目标与控制区。</p><p>你可以作为<b>快速动作</b>将该无人机重新部署至<b>感应</b>范围内的另一处空间，或将其召回。</p>",
		"deployables": [
			{
				"name": "封锁无人机",
				"type": "Drone",
				"detail": "<p>敌对角色无法从增援中进入此无人机<b>爆发 3</b>范围内；此无人机可争夺与控制任务目标与控制区。可作为<b>快速动作</b>重新部署或召回。</p>",
				"en": "Lockdown Drone",
				"activation": "Quick",
				"size": 0.5,
				"hp": "5",
				"evasion": "10",
				"edef": "10"
			}
		],
		"description": "封锁无人机常见于收复者领地，用来驱离好奇野生动物与教会密探。它们胜在大多具备非致命性，颇能宽慰典型伊瑞迪亚人的良心。",
		"pdf_page": 92
	},
	{
		"id": "moff_exo_solar_aegis",
		"name": "Solar Aegis",
		"zh_name": "烈阳圣盾",
		"kind": "system",
		"type": "System",
		"sp": 2,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_exotic"
			},
			{
				"id": "tg_limited",
				"val": 3
			}
		],
		"actions": [
			{
				"name": "烈阳圣盾",
				"activation": "Quick Tech",
				"detail": "<p>选择你<b>感应</b>与视线范围内的一名盟友角色。其陷入<b>隐形（Invisible）</b>，持续至其下个回合结束。</p>"
			}
		],
		"description": "光线是种奇妙之物：恰到好处时能照亮世间真相，一旦过盛，反倒能掩尽一切——只留下一团永不可窥见的迷雾。",
		"pdf_page": 92
	},
	{
		"id": "moff_exo_crystalline_mantle",
		"name": "Crystalline Mantle",
		"zh_name": "晶蝶披肩",
		"kind": "system",
		"type": "System",
		"sp": 1,
		"tags": [
			{
				"id": "tg_unique"
			},
			{
				"id": "tg_exotic"
			},
			{
				"id": "tg_indestructible"
			}
		],
		"effect": "<p><b>1/任务</b>，当你在<b>结构伤害表</b>或<b>过热表</b>上掷骰时，你可以选择少掷 1 枚骰子；若此举令掷骰数降至 <b>0 枚</b>，则你无需在该表上掷骰。</p><p>此系统不可被选为系统摧毁的目标。</p>",
		"description": "每位在伊瑞迪亚受训毕业的驾驶员都会获颁一对小小的水晶蝶翼胸针，而展现出过人胆魄与毅力者，还能为自己的机甲赢得一枚同等殊荣。尽管看似纯属装饰，它却宣告着这位驾驶员绝非易与之辈。",
		"pdf_page": 92
	}
],
	mods: [],
};
