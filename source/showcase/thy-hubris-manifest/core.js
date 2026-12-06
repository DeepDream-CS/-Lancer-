"use strict";

// 《荷鲁斯：傲慢显圣 2.0》（HORUS: Thy Hubris Manifest 2.0 · Porter “Cornylius” Botterud 著 / @SinfullSaint 绘）展示库源数据：
// 书籍元信息、卷首语、导言与设计意图、附加规则（感染 & 跨厂商变体规则）、制作人员与版权声明、自定义规则标签。

const meta = {
	id: "thy_hubris_manifest",
	name: "荷鲁斯：傲慢显圣 2.0",
	en: "HORUS: Thy Hubris Manifest 2.0",
	version: "2.0",
	author: "Porter “Cornylius” Botterud",
	badge: "第三方扩充 · 仅阅览分享",
	accent: "#18a66a",
	cover_image: "assets/img/showcase/thy-hubris-manifest/cover.png",
	subtitle: "5 台 HORUS 非因果律骨架（1 套全新 I–III 级牌照「尸鬼」+ 4 台跨厂商变体）· 附加规则「感染」· 全部官方原画",
	summary:
		"由 Porter “Cornylius” Botterud 创作、@SinfullSaint 绘制原画的第三方荷鲁斯主题扩展《HORUS: Thy Hubris Manifest 2.0》完整中文典藏版：收录全新近战骇入与感染牌照「尸鬼（Draugr）」（含 I–III 级 6 项独立武器/系统/AI）以及 4 台跨厂商荷鲁斯变体骨架「报丧女妖」「厄里倪厄斯」「克拉肯」「纳克拉维」（配原牌照 I–III 级装备与跨厂商荷鲁斯等级换算规则），完整保留附加规则「感染（INFECTION）」、卷首语、设计意图、制作人员与全部 6 张官方原画。",
	epigraph: {
		lines: [
			"恶魔：“没有你，我们根本进不来。这一切都是你的错，不是吗？”",
			"主教：“她是个女巫！”",
			"恶魔：“撒谎？在你侍奉上帝的殿堂里？难怪祂已经抛弃了你。”",
		],
		attribution: "——《恶魔城》（Castlevania），2017",
	},
	intro_paragraphs: [
		"随着人类的足迹遍布猎户座旋臂广袤无垠的万千世界，它的阴影亦如影随形。在无数星球的幽暗角落里，早已被遗忘的残暴往事正在溃烂发酵，化作扭曲的倒影。从辉煌壮丽的卡拉金男爵国到恪尽职守的哈里逊兵工厂，从崇尚公义的联盟到神圣庄严的奥恩飞升国——旧日亡魂正自历史深处伸出利爪，携具象化的累累罪孽索取报偿。",
		"【所需资源】本扩展需要搭配《枪骑兵：核心规则书》使用，并引用了《卡拉金贸易男爵国实地指南》（第 138 页）中的无形（INTANGIBLE）状态与高效（Efficient）标签。本扩展收录的武器均兼容《枪骑兵：近战进阶》。",
		"【内容与主题】本扩展收录的骨架推荐由熟悉《枪骑兵》规则系统的资深玩家使用。本扩展涉及躯体恐怖、非现实异变、死亡与宇宙恐怖要素，亦涉及奴役、环境污染、经济与宗教压迫以及战争题材。",
		"【新牌照】尸鬼（DRAUGR）是一套全新的机甲牌照，专为近战距离骇入与热度施加而设计，核心机制高度围绕感染展开。",
		"【设计意图】《荷鲁斯：傲慢显圣》旨在为玩家与 GM 提供一批可作为叙事线索或剧情奖励使用的特殊骨架。尽管出于游戏规则归类需要，这些骨架均被划入荷鲁斯名下，但它们全都是人类尚难以理解的非因果律造物——除却正面遭遇的亲历者外，外界对其几乎一无所知。无论是被遗弃在废墟中、在激战中途被扫描捕获，还是在梦境中受神启赐予——从来不是驾驶员选择了这些骨架，而是它们找上了驾驶员。",
	],
	extra_rules: [
		{
			id: "thm_rule_infection",
			title: "伤害：感染（INFECTION）",
			badge: "附加规则 · 原书 P.3",
			accent: "#18a66a",
			html:
				"<p><b>感染</b>的运作机制类似于<b>燃烧</b>，但施加的是<b>热度</b>而非伤害。</p>" +
				"<p>当角色承受感染时，他们会立即承受等量的热度，并记录所承受的感染数值。若该角色已经带有感染，新增的感染会累加在原有数值之上。在其自身回合结束时，受感染的角色必须进行一次<b>系统检定</b>：成功则清除全部感染；否则承受等同于当前感染标记数值的热度。</p>" +
				"<p>若某项动作会清除燃烧（例如<b>稳住阵脚</b>），它也会一并清除感染。</p>",
		},
		{
			id: "thm_rule_variants",
			title: "跨厂商变体骨架与牌照等级规则",
			badge: "变体规则 · 原书 P.3",
			accent: "#e8b85b",
			html:
				"<p>这些骨架既可以在战役过程中作为<b>奇异装备</b>授予玩家，也可以公开允许驾驶员在对应机甲牌照达到 <b>II 级</b>时作为原版骨架的替代型号选用。选用变体骨架与该牌照的标准骨架互斥（例如选择报丧女妖即意味着不能同时使用标准版鬼面蛾）。该牌照下的所有其他装备均保持不变。</p>" +
				"<p>尽管本扩展提供的五台骨架均属于<b>荷鲁斯（HORUS）</b>骨架，但其中四台是其他制造商骨架的变体。当你在牌照 II 级选择其中一台变体骨架时，在计算<b>核心奖励解锁资格</b>时，将该牌照的所有等级均视作<b>荷鲁斯牌照等级</b>。例如，若你在萨拉丁牌照 2 级（LL2）时选择了克拉肯骨架，你在萨拉丁上投入的牌照等级即视为荷鲁斯等级。</p>" +
				"<ul>" +
				"<li><b>荷鲁斯 报丧女妖</b>（SSC 鬼面蛾变体）</li>" +
				"<li><b>荷鲁斯 厄里倪厄斯</b>（SSC 珠弄蝶变体）</li>" +
				"<li><b>荷鲁斯 克拉肯</b>（HA 萨拉丁变体）</li>" +
				"<li><b>荷鲁斯 纳克拉维</b>（IPS-N 纳尔逊变体）</li>" +
				"</ul>",
		},
	],
	credits: {
		rows: [
			{ label: "作者", value: "Porter “Cornylius” Botterud" },
			{ label: "编辑", value: "Malcolm Cooke" },
			{ label: "美术", value: "@SinfullSaint" },
			{ label: "LCP 制作", value: "Cracking Catherine" },
			{ label: "使用模板", value: "Michael Prijatelj 制作的 Lancer RPG 模板，基于 CC BY 4.0 许可协议使用" },
			{ label: "游戏测试", value: "BigMacH、Cow Alchemist、Kaya、Kinda Bug、PrendarTheThief" },
		],
		acknowledgements:
			"感谢 Harry 与 Spenser 协助润色风味文本，感谢我的伴侣编辑封面，也感谢每一位特地联系我、告诉我他们期待我下一部作品的朋友。想到屏幕彼端的人们不仅喜欢我的作品，还期待看到更多，这份支持重若千钧，言语难表。",
		legal:
			"《荷鲁斯：傲慢显圣 2.0》（HORUS: Thy Hubris Manifest 2.0）并非《枪骑兵》（Lancer）官方产品；本作属于第三方作品，与 Massif Press 无隶属关系。《荷鲁斯：傲慢显圣 2.0》依据《枪骑兵》第三方许可协议（Lancer Third Party License）发布。HORUS: Thy Hubris Manifest 2.0 © 2025 Porter Botterud 版权所有。Lancer 版权归 Massif Press 所有。",
	},
	manufacturers: [],
	factions: [],
};

const tags = [
	{
		id: "tg_thm_infection",
		name: "感染",
		en: "INFECTION",
		description:
			"感染的运作机制类似于燃烧，但施加的是热度而非伤害。承受感染时立即承受等量热度并累加记录感染值；回合结束时须通过系统检定清除全部感染，失败则承受等同于当前感染值的热度。可清除燃烧的动作（如稳住阵脚）也会一并清除感染。",
	},
	{
		id: "tg_thm_intangible",
		name: "无形",
		en: "INTANGIBLE",
		description:
			"引自《卡拉金贸易男爵国实地指南》（第 138 页）：处于无形状态的角色在相位层面与现实分离，仅能影响其他无形角色或被其影响，且不能占有区域或阻挡视线与移动。",
	},
	{
		id: "tg_thm_efficient",
		name: "高效",
		en: "EFFICIENT",
		description:
			"引自《卡拉金贸易男爵国实地指南》（第 138 页）：带有高效标签的核心能力在使用它的任意场景结束时返还 1 点核心能量（CP）。",
	},
];

module.exports = { meta, tags };
