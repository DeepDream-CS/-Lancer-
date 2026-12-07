"use strict";

// 从本地已收录的 19 本含官方插图的规则书 PDF 批量提取正式机甲的官方立绘，
// 同时保留经 LANCER Wiki / Comp/Con CDN / 官方 LCP 校验补全的 33 张高质量透明 PNG（含萨迦玛塔、珠穆朗玛、午夜伊菲革涅亚 4 机与核心/尘墓/苏丹/卡斯特与帕勒克全去背升级），
// 输出至 assets/img/compendium/<book_id>/<frame_id>.(png|jpg)，并自动生成运行时清单 assets/js/compendium-art.js。
// 纯 Node.js + Windows 内置 .NET System.Drawing（零外部 npm 依赖）。

const fs = require("fs");
const path = require("path");
const zlib = require("zlib");
const os = require("os");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const REC = process.argv[2] || "D:\\Unreal Project\\255 Project\\Lancer模组汉化\\已收录";
const OUT_IMG_ROOT = path.join(ROOT, "assets", "img", "compendium");
const OUT_MANIFEST = path.join(ROOT, "assets", "js", "compendium-art.js");
const VERIFY_DIR = process.argv[3] || "";

// ---------- 已通过 LANCER Wiki / Comp/Con CDN / 官方第三方 LCP 校验入库的 33 张高清透明 PNG ----------
// 若目标 .png 已存在于 assets/img/compendium/<bookId>/<id>.png，则重跑提取时自动保留该高清去背版本，不以旧 PDF 灰底/误提取图覆盖。
const CURATED_LOCAL_PNGS = [
	// 官方新增与修正（壁花不容：萨迦玛塔；至日雨：珠穆朗玛真机原画）
	{ id: "mf_ext_sagarmatha", bookId: "wallflower" },
	{ id: "mf_ext_chomolungma", bookId: "osr" },
	// 官方核心 / 长环 / 尘墓透明去背升级
	{ id: "mf_lancaster", bookId: "core" },
	{ id: "mf_nelson", bookId: "core" },
	{ id: "mf_monarch", bookId: "core" },
	{ id: "mf_balor", bookId: "core" },
	{ id: "mf_goblin", bookId: "core" },
	{ id: "mf_saladin", bookId: "core" },
	{ id: "mf_ext_zheng", bookId: "long_rim" },
	{ id: "mf_ext_stortebeker", bookId: "dustgrave" },
	{ id: "mf_ext_viceroy", bookId: "dustgrave" },
	// 第三方《午夜伊菲革涅亚》作者官方 LCP 全部 4 机
	{ id: "mf_ext_mitchell", bookId: "iphigenia" },
	{ id: "mf_ext_stetchkin", bookId: "iphigenia" },
	{ id: "mf_ext_spectre", bookId: "iphigenia" },
	{ id: "mf_ext_hubble", bookId: "iphigenia" },
	// 第三方《卡斯特与帕勒克》作者官方 LCP 透明去背升级（5 机）
	{ id: "mf_ext_pharos", bookId: "castor_pollux" },
	{ id: "mf_ext_sicklewing", bookId: "castor_pollux" },
	{ id: "mf_ext_feathered_serpent", bookId: "castor_pollux" },
	{ id: "mf_ext_tametomo", bookId: "castor_pollux" },
	{ id: "mf_piof_lemongrass", bookId: "castor_pollux" },
	// 第三方《域指南：苏丹》作者官方 LCP 透明去背升级 + 纳尔逊飞翼型（14 机）
	{ id: "mf_ch_charioteer", bookId: "suldan" },
	{ id: "mf_ch_callista", bookId: "suldan" },
	{ id: "mf_ch_kalalani", bookId: "suldan" },
	{ id: "mf_ch_matador", bookId: "suldan" },
	{ id: "mf_ch_pesilat", bookId: "suldan" },
	{ id: "mf_ch_retiarius", bookId: "suldan" },
	{ id: "mf_ch_pemada", bookId: "suldan" },
	{ id: "mf_ch_sagittarius", bookId: "suldan" },
	{ id: "mf_ext_wodeng", bookId: "suldan" },
	{ id: "mf_ext_comet_moth", bookId: "suldan" },
	{ id: "mf_ext_night_cutter", bookId: "suldan" },
	{ id: "mf_ext_ifrit", bookId: "suldan" },
	{ id: "mf_ext_agrippa", bookId: "suldan" },
	{ id: "mf_ext_nelson_wing", bookId: "suldan" },
	// 第三方《阈限空间实地指南》全部 33 机精修去白底透明 PNG（DFG 11 / MOI 11 / MO&S 11）
	{ id: "mf_ls_acedia", bookId: "liminal_space" },
	{ id: "mf_ls_avarice", bookId: "liminal_space" },
	{ id: "mf_ls_temperance", bookId: "liminal_space" },
	{ id: "mf_ls_envy", bookId: "liminal_space" },
	{ id: "mf_ls_gluttony", bookId: "liminal_space" },
	{ id: "mf_ls_lust", bookId: "liminal_space" },
	{ id: "mf_ls_charity", bookId: "liminal_space" },
	{ id: "mf_ls_pride", bookId: "liminal_space" },
	{ id: "mf_ls_sloth", bookId: "liminal_space" },
	{ id: "mf_ls_wrath", bookId: "liminal_space" },
	{ id: "mf_ls_justice", bookId: "liminal_space" },
	{ id: "mf_ls_houdini", bookId: "liminal_space" },
	{ id: "mf_ls_mk1_houdini", bookId: "liminal_space" },
	{ id: "mf_ls_solomon", bookId: "liminal_space" },
	{ id: "mf_ls_flamel", bookId: "liminal_space" },
	{ id: "mf_ls_zou_yan", bookId: "liminal_space" },
	{ id: "mf_ls_amakusa", bookId: "liminal_space" },
	{ id: "mf_ls_medea", bookId: "liminal_space" },
	{ id: "mf_ls_nimue", bookId: "liminal_space" },
	{ id: "mf_ls_ptolemy", bookId: "liminal_space" },
	{ id: "mf_ls_morgana", bookId: "liminal_space" },
	{ id: "mf_ls_ozymandias", bookId: "liminal_space" },
	{ id: "mf_ls_carmilla", bookId: "liminal_space" },
	{ id: "mf_ls_tepes", bookId: "liminal_space" },
	{ id: "mf_ls_celeste", bookId: "liminal_space" },
	{ id: "mf_ls_donner", bookId: "liminal_space" },
	{ id: "mf_ls_frankenstein", bookId: "liminal_space" },
	{ id: "mf_ls_jack", bookId: "liminal_space" },
	{ id: "mf_ls_holiday", bookId: "liminal_space" },
	{ id: "mf_ls_kelly", bookId: "liminal_space" },
	{ id: "mf_ls_phoenix", bookId: "liminal_space" },
	{ id: "mf_ls_rasputin", bookId: "liminal_space" },
	{ id: "mf_ls_zahhak", bookId: "liminal_space" },
	// 第三方《奥德翁实地指南》作者官方 LCP 全部 18 张透明 PNG（斯泰廷德无图）
	{ id: "mf_ode_oseberg", bookId: "odeon" },
	{ id: "mf_ode_kurgan", bookId: "odeon" },
	{ id: "mf_ode_ossuary", bookId: "odeon" },
	{ id: "mf_ode_dakhma", bookId: "odeon" },
	{ id: "mf_ode_tholos", bookId: "odeon" },
	{ id: "mf_ode_grave_hopper", bookId: "odeon" },
	{ id: "mf_ode_pyre", bookId: "odeon" },
	{ id: "mf_ode_calliope", bookId: "odeon" },
	{ id: "mf_ode_clio", bookId: "odeon" },
	{ id: "mf_ode_erato", bookId: "odeon" },
	{ id: "mf_ode_melpomene", bookId: "odeon" },
	{ id: "mf_ode_terpsichore", bookId: "odeon" },
	{ id: "mf_ode_thalia", bookId: "odeon" },
	{ id: "mf_ode_urania", bookId: "odeon" },
	{ id: "mf_ode_calais", bookId: "odeon" },
	{ id: "mf_ode_adonis", bookId: "odeon" },
	{ id: "mf_ode_dungeonmaster", bookId: "odeon" },
	{ id: "mf_ode_mendel", bookId: "odeon" },
	// 第三方《新狂野西部》作者官方 LCP 全部 9 张透明 PNG（洛兰、左拉无图）
	{ id: "mf_nww_cloud", bookId: "new_wild_west" },
	{ id: "mf_nww_details", bookId: "new_wild_west" },
	{ id: "mf_nww_dime", bookId: "new_wild_west" },
	{ id: "mf_nww_flies", bookId: "new_wild_west" },
	{ id: "mf_nww_poe", bookId: "new_wild_west" },
	{ id: "mf_nww_midnight", bookId: "new_wild_west" },
	{ id: "mf_nww_nickel", bookId: "new_wild_west" },
	{ id: "mf_nww_onion", bookId: "new_wild_west" },
	{ id: "mf_nww_spill", bookId: "new_wild_west" },
	// 第三方《第六之声》作者官方 LCP 全部 16 张透明 PNG（GMS 二型无实图）
	{ id: "mf_sv_fitzgerald", bookId: "sixth_voice" },
	{ id: "mf_sv_hazard", bookId: "sixth_voice" },
	{ id: "mf_sv_naga", bookId: "sixth_voice" },
	{ id: "mf_sv_sluagh", bookId: "sixth_voice" },
	{ id: "mf_sv_primrose", bookId: "sixth_voice" },
	{ id: "mf_sv_purple_thorn", bookId: "sixth_voice" },
	{ id: "mf_sv_koremasa", bookId: "sixth_voice" },
	{ id: "mf_sv_leoleth", bookId: "sixth_voice" },
	{ id: "mf_sv_grutte_pier", bookId: "sixth_voice" },
	{ id: "mf_sv_gloire", bookId: "sixth_voice" },
	{ id: "mf_sv_maidens_blush", bookId: "sixth_voice" },
	{ id: "mf_sv_black_mountain", bookId: "sixth_voice" },
	{ id: "mf_sv_rakshasa", bookId: "sixth_voice" },
	{ id: "mf_sv_myconid", bookId: "sixth_voice" },
	{ id: "mf_sv_subutai", bookId: "sixth_voice" },
	{ id: "mf_sv_vauban", bookId: "sixth_voice" },
];
const CURATED_BY_ID = new Map(CURATED_LOCAL_PNGS.map(c => [c.id, c]));

// ---------- 精确核对过的书目 PDF 对象映射 ----------
// 每条支持：{ id, obj, crop?: [top, right, bottom, left] }（或按页自动拾取唯一非模板大图：{ id, page }）
const BOOKS = [
	{
		bookId: "core",
		pdf: path.join(REC, "官方核心规则&扩展", "《枪骑兵》核心规则书v3.5.pdf"),
		items: [
			{ id: "mf_standard_pattern_i_everest", obj: 427 },
			{ id: "mf_blackbeard", obj: 499 },
			{ id: "mf_drake", obj: 514 },
			{ id: "mf_lancaster", obj: 527 },
			{ id: "mf_nelson", obj: 538 },
			{ id: "mf_raleigh", obj: 553 },
			{ id: "mf_tortuga", obj: 564 },
			{ id: "mf_vlad", obj: 579 },
			{ id: "mf_black_witch", obj: 608 },
			{ id: "mf_deaths_head", obj: 625 },
			{ id: "mf_dusk_wing", obj: 638 },
			{ id: "mf_metalmark", obj: 653 },
			{ id: "mf_monarch", obj: 664, crop: [14, 16, 28, 10] },
			{ id: "mf_mourning_cloak", obj: 680 },
			{ id: "mf_swallowtail", obj: 693 },
			{ id: "mf_balor", obj: 718, crop: [26, 24, 28, 10] },
			{ id: "mf_goblin", obj: 728, crop: [14, 18, 28, 10] },
			{ id: "mf_gorgon", obj: 744 },
			{ id: "mf_hydra", obj: 755 },
			{ id: "mf_manticore", obj: 770 },
			{ id: "mf_minotaur", obj: 783 },
			{ id: "mf_pegasus", obj: 794 },
			{ id: "mf_barbarossa", obj: 820 },
			{ id: "mf_genghis", obj: 833 },
			{ id: "mf_iskander", obj: 844 },
			{ id: "mf_napoleon", obj: 855 },
			{ id: "mf_saladin", obj: 866, crop: [16, 24, 24, 10] },
			{ id: "mf_sherman", obj: 876 },
			{ id: "mf_tokugawa", obj: 889 },
		],
	},
	{
		bookId: "long_rim",
		pdf: path.join(REC, "官方核心规则&扩展", "《枪骑兵》长环世界v2.2.pdf"),
		items: [
			{ id: "mf_ext_atlas", obj: 169 },
			{ id: "mf_ext_caliban", obj: 182 },
			{ id: "mf_ext_kobold", obj: 195 },
			{ id: "mf_ext_lich", obj: 210 },
			{ id: "mf_ext_sunzi", obj: 223 },
			{ id: "mf_ext_zheng", obj: 234 },
		],
	},
	{
		bookId: "ktb",
		pdf: path.join(REC, "官方核心规则&扩展", "《枪骑兵》域指南：卡拉金贸易男爵国【正式版V2.1】.pdf"),
		items: [
			{ id: "mf_ext_white_witch", obj: 471 },
			{ id: "mf_ext_emperor", obj: 488 },
			{ id: "mf_ext_orchis", obj: 506 },
			{ id: "mf_ext_calendula", obj: 513 },
		],
	},
	{
		bookId: "wallflower",
		pdf: path.join(REC, "官方模组", "《枪骑兵》模组：壁花不容【正式版V1.6】.pdf"),
		items: [
			{ id: "mf_ext_kidd", obj: 576 },
			{ id: "mf_ext_enkidu", obj: 593 },
			{ id: "mf_ext_worldkiller", obj: 600 },
			{ id: "mf_ext_swallowtail_ranger", obj: 609 },
		],
	},
	{
		bookId: "osr",
		pdf: path.join(REC, "官方模组", "《枪骑兵》模组：至日雨【正式版V1.3】.pdf"),
		items: [
			// 注：珠穆朗玛（mf_ext_chomolungma）原画取自 LANCER Wiki（CURATED_LOCAL_PNGS），PDF obj #149 为 VSAF 敌方 NPC
		],
	},
	{
		bookId: "dustgrave",
		pdf: path.join(REC, "官方模组", "《枪骑兵》模组：尘墓【正式版V1.1】.pdf"),
		items: [
			{ id: "mf_ext_stortebeker", obj: 257 },
			{ id: "mf_ext_viceroy", obj: 271 },
		],
	},
	{
		bookId: "ssmr",
		pdf: path.join(REC, "官方模组", "《枪骑兵》模组：塞壬之歌【正式版V1.0】.pdf"),
		items: [
			{ id: "mf_ext_empakaai", obj: 336 },
		],
	},
	{
		bookId: "ows",
		pdf: path.join(REC, "官方模组", "《枪骑兵》模组：冬痕行动v1.0.pdf"),
		items: [
			{ id: "mf_ext_gilgamesh", obj: 213 },
			{ id: "mf_ext_amber_phantom", obj: 225 },
			{ id: "mf_ext_lycan", obj: 236 },
			{ id: "mf_ext_kutuzov", obj: 247 },
		],
	},
	{
		bookId: "sotw",
		pdf: path.join(REC, "官方模组", "《枪骑兵》模组：狼之影.pdf"),
		items: [
			{ id: "mf_ext_taraxacum", obj: 434 },
			{ id: "mf_ext_hecatoncheires", obj: 422 },
			{ id: "mf_ext_tagetes", obj: 450 },
		],
	},
	{
		bookId: "suldan",
		pdf: path.join(REC, "第三方扩展&模组", "《枪骑兵》第三方域指南：苏丹【正式版v1.7】.pdf"),
		items: [
			{ id: "mf_ch_charioteer", obj: 264 },
			{ id: "mf_ch_callista", obj: 280 },
			{ id: "mf_ch_kalalani", obj: 298 },
			{ id: "mf_ch_matador", obj: 308 },
			{ id: "mf_ch_pesilat", obj: 320 },
			{ id: "mf_ch_retiarius", obj: 331 },
			{ id: "mf_ch_pemada", obj: 342 },
			{ id: "mf_ch_sagittarius", obj: 356 },
			{ id: "mf_ext_wodeng", obj: 377 },
			{ id: "mf_ext_comet_moth", obj: 392 },
			{ id: "mf_ext_night_cutter", obj: 403 },
			{ id: "mf_ext_ifrit", obj: 412 },
			{ id: "mf_ext_agrippa", obj: 433 },
		],
	},
	{
		bookId: "castor_pollux",
		pdf: path.join(REC, "第三方扩展&模组", "《枪骑兵》第三方域指南：卡斯特与帕勒克2.45【正式版v1.0】.pdf"),
		items: [
			{ id: "mf_ext_pharos", obj: 112 },
			{ id: "mf_ext_sicklewing", obj: 122 },
			{ id: "mf_ext_feathered_serpent", obj: 134 },
			{ id: "mf_ext_tametomo", obj: 148 },
			{ id: "mf_piof_lemongrass", obj: 188 },
		],
	},
	{
		bookId: "enhanced_combat",
		pdf: path.join(REC, "第三方扩展&模组", "《枪骑兵》第三方扩展：强化战斗【正式版v1.0】.pdf"),
		items: [
			{ id: "mf_ext_bligh", obj: 309 },
			{ id: "mf_ext_oleander", obj: 316 },
			{ id: "mf_ext_habsburg", obj: 323 },
			{ id: "mf_ext_salamander", obj: 330 },
		],
	},
	{
		bookId: "intercorp",
		pdf: path.join(REC, "Intercorp 3.2.pdf"),
		items: [
			{ id: "mf_ic_acastus", obj: 30 },
			{ id: "mf_ic_argus", obj: 47 },
			{ id: "mf_ic_atalanta", obj: 65 },
			{ id: "mf_ic_coronus", obj: 81 },
			{ id: "mf_ic_heracles", obj: 95 },
			{ id: "mf_ic_nestor", obj: 111 },
			{ id: "mf_ic_orpheus", obj: 129 },
			{ id: "mf_ic_pollux", obj: 141 },
			{ id: "mf_ic_theseus", obj: 161 },
		],
	},
	{
		bookId: "tmt",
		pdf: path.join(REC, "枪骑兵：特尔克机甲与科技（Terk Mech & Tech 中文版）.pdf"),
		items: [
			{ id: "bnf_dulius", obj: 53 },
			{ id: "bnf_gorshkov", obj: 103 },
			{ id: "bnf_kishka", obj: 142 },
			{ id: "bnf_morgan", obj: 190 },
			{ id: "bnf_togo", obj: 234 },
			{ id: "bnf_yermak", obj: 264 },
			{ id: "bnf_dragontail", obj: 306 },
			{ id: "bnf_painted_lady", obj: 349 },
			{ id: "bnf_phasma", obj: 389 },
			{ id: "bnf_dagon", obj: 425 },
			{ id: "bnf_geryon", obj: 468 },
			{ id: "bnf_heruka", obj: 518 },
			{ id: "bnf_rat_king", obj: 563 },
			{ id: "bnf_arthur", obj: 610 },
			{ id: "bnf_mordred", obj: 627 },
			{ id: "bnf_brudenell", obj: 663 },
			{ id: "bnf_frundsberg", obj: 696 },
			{ id: "bnf_subutai", obj: 734 },
			{ id: "bnf_suleiman", obj: 780 },
			{ id: "bnf_tukhachevsky", obj: 825 },
		],
	},
	{
		bookId: "liminal_space",
		pdf: path.join(REC, "阈限空间实地指南：玩家资料（Field Guide Liminal Space 中文版）.pdf"),
		items: [
			// DFG (11)
			{ id: "mf_ls_acedia", obj: 60 },
			{ id: "mf_ls_avarice", obj: 101 },
			{ id: "mf_ls_temperance", obj: 139 },
			{ id: "mf_ls_envy", obj: 151 },
			{ id: "mf_ls_gluttony", obj: 189 },
			{ id: "mf_ls_lust", obj: 225 },
			{ id: "mf_ls_charity", obj: 259 },
			{ id: "mf_ls_pride", obj: 270 },
			{ id: "mf_ls_sloth", obj: 303 },
			{ id: "mf_ls_wrath", obj: 339 },
			{ id: "mf_ls_justice", obj: 375 },
			// MOI (11)
			{ id: "mf_ls_houdini", obj: 408 },
			{ id: "mf_ls_mk1_houdini", obj: 445 },
			{ id: "mf_ls_solomon", obj: 458 },
			{ id: "mf_ls_flamel", obj: 495 },
			{ id: "mf_ls_zou_yan", obj: 507 },
			{ id: "mf_ls_amakusa", obj: 547 },
			{ id: "mf_ls_medea", obj: 587 },
			{ id: "mf_ls_nimue", obj: 625 },
			{ id: "mf_ls_ptolemy", obj: 667 },
			{ id: "mf_ls_morgana", obj: 706 },
			{ id: "mf_ls_ozymandias", obj: 746 },
			// MO&S (11)
			{ id: "mf_ls_carmilla", obj: 773 },
			{ id: "mf_ls_tepes", obj: 810 },
			{ id: "mf_ls_celeste", obj: 822 },
			{ id: "mf_ls_donner", obj: 856 },
			{ id: "mf_ls_frankenstein", obj: 893 },
			{ id: "mf_ls_jack", obj: 927 },
			{ id: "mf_ls_holiday", obj: 939 },
			{ id: "mf_ls_kelly", obj: 974 },
			{ id: "mf_ls_phoenix", obj: 987 },
			{ id: "mf_ls_rasputin", obj: 1021 },
			{ id: "mf_ls_zahhak", obj: 1055 },
		],
	},
	{
		bookId: "mfecane",
		pdf: path.join(REC, "枪骑兵：姆费卡内实地指南（玩家选项中文版）.pdf"),
		items: [
			{ id: "mf_mfc_ibutho", obj: 128 },
			{ id: "mf_mfc_amadlozi", obj: 162 },
			{ id: "mf_mfc_cetshwayo", obj: 197 },
			{ id: "mf_mfc_grootslang", obj: 226 },
		],
	},
	{
		bookId: "dead_rings",
		pdf: path.join(REC, "枪骑兵：死环实地指南（Field Guide to the Dead Rings 中文版）.pdf"),
		items: [
			{ id: "mf_dr_anckarstrom", obj: 299 },
			{ id: "mf_dr_oswald", obj: 396 },
		],
	},
	{
		bookId: "grimm_sons",
		pdf: path.join(REC, "枪骑兵：格林父子公司（Grimm & Sons 中文版）.pdf"),
		items: [
			{ id: "mf_gs_john_henry", obj: 66 },
			{ id: "mf_gs_volk", obj: 105 },
			{ id: "mf_gs_bunyan", obj: 135 },
			{ id: "mf_gs_jack", obj: 166 },
			{ id: "mf_gs_dorothy", obj: 194 },
			{ id: "mf_gs_noel", obj: 223 },
			{ id: "mf_gs_anansi", obj: 251 },
			{ id: "mf_gs_orlando", obj: 285 },
			{ id: "mf_gs_max", obj: 312 },
			{ id: "mf_gs_scheherazade", obj: 341 },
		],
	},
	{
		bookId: "waffenfabrik_zalewski",
		pdf: path.join(REC, "枪骑兵：扎莱夫斯基兵工厂（Waffenfabrik Zalewski 中文版）.pdf"),
		items: [
			{ id: "mf_wfz_brown_goose", obj: 87 },
			{ id: "mf_wfz_grey_goose", obj: 104 },
			{ id: "mf_wfz_pink_disk", obj: 140 },
			{ id: "mf_wfz_purple_flytrap", obj: 173 },
			{ id: "mf_wfz_violet_courage", obj: 204 },
			{ id: "mf_wfz_blue_lake", obj: 236 },
			{ id: "mf_wfz_red_yoke", obj: 267 },
			{ id: "mf_wfz_basalt_tower", obj: 281 },
			{ id: "mf_wfz_orange_worm", obj: 315 },
			{ id: "mf_wfz_black_ambassador", obj: 347 },
			{ id: "mf_wfz_black_sun", obj: 361 },
			{ id: "mf_wfz_green_praise", obj: 392 },
			{ id: "mf_wfz_indigo_dream", obj: 428 },
			{ id: "mf_wfz_navy_projection", obj: 443 },
			{ id: "mf_wfz_jade_clipper", obj: 473 },
			{ id: "mf_wfz_yellow_hypothesis", obj: 500 },
			{ id: "mf_wfz_seafoam_printer", obj: 512 },
		],
	},
];

function parsePdfObjects(buf) {
	const str = buf.toString("latin1");
	const re = /(?:^|[\r\n])(\d+)\s+0\s+obj\b/g;
	const starts = [];
	let m;
	while ((m = re.exec(str))) {
		starts.push({ id: m[1], offset: m.index + (m[0][0] === "\r" || m[0][0] === "\n" ? 1 : 0) });
	}
	const objs = new Map();
	for (let i = 0; i < starts.length; i++) {
		const s = starts[i].offset;
		const e = i + 1 < starts.length ? starts[i + 1].offset : buf.length;
		objs.set(starts[i].id, { id: starts[i].id, start: s, end: e, text: str.slice(s, Math.min(e, s + 4000)) });
	}
	return objs;
}

function getStream(buf, objs, obj) {
	const slice = buf.subarray(obj.start, obj.end);
	const sIdx = slice.indexOf("stream");
	if (sIdx < 0) return null;
	let dStart = sIdx + 6;
	if (slice[dStart] === 13 && slice[dStart + 1] === 10) dStart += 2;
	else if (slice[dStart] === 10 || slice[dStart] === 13) dStart += 1;
	const lm = obj.text.match(/\/Length\s+(\d+)(?!\s+\d+\s+R)/);
	if (lm) {
		const len = +lm[1];
		if (dStart + len <= slice.length) return slice.subarray(dStart, dStart + len);
	}
	const lref = obj.text.match(/\/Length\s+(\d+)\s+0\s+R/);
	if (lref && objs.has(lref[1])) {
		const num = +(objs.get(lref[1]).text.match(/obj\s+(\d+)/) || [0, 0])[1];
		if (num > 0 && dStart + num <= slice.length) return slice.subarray(dStart, dStart + num);
	}
	const eIdx = slice.indexOf("endstream", dStart);
	if (eIdx < 0) return null;
	let end = eIdx;
	if (end > dStart && slice[end - 1] === 10) end--;
	if (end > dStart && slice[end - 1] === 13) end--;
	return slice.subarray(dStart, end);
}

function inflateStream(buf, objs, obj) {
	const raw = getStream(buf, objs, obj);
	if (!raw) throw new Error("Missing stream for obj " + obj.id);
	if (/\/FlateDecode\b/.test(obj.text)) return zlib.inflateSync(raw);
	return raw;
}

function main() {
	const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), "lancer-compendium-art-"));
	const jobs = [];

	for (const bk of BOOKS) {
		if (!fs.existsSync(bk.pdf)) throw new Error(`Missing PDF for ${bk.bookId}: ${bk.pdf}`);
		const outDir = path.join(OUT_IMG_ROOT, bk.bookId);
		fs.mkdirSync(outDir, { recursive: true });
		const buf = fs.readFileSync(bk.pdf);
		const objs = parsePdfObjects(buf);

		for (const it of bk.items) {
			const curated = CURATED_BY_ID.get(it.id);
			if (curated) {
				const curatedPng = path.join(OUT_IMG_ROOT, curated.bookId, `${curated.id}.png`);
				if (fs.existsSync(curatedPng)) {
					jobs.push({
						mode: "preserve_existing",
						bookId: curated.bookId,
						id: curated.id,
						outPath: curatedPng,
						relPath: `assets/img/compendium/${curated.bookId}/${curated.id}.png`,
					});
					continue;
				}
			}
			const obj = objs.get(String(it.obj));
			if (!obj) throw new Error(`Missing obj #${it.obj} in ${bk.bookId} (${it.id})`);
			const w = +(obj.text.match(/\/Width\s+(\d+)/) || [0, 0])[1];
			const h = +(obj.text.match(/\/Height\s+(\d+)/) || [0, 0])[1];
			const smMatch = obj.text.match(/\/SMask\s+(\d+)\s+0\s+R/);
			const smObj = smMatch ? objs.get(smMatch[1]) : null;
			const isDct = /\/DCTDecode\b/.test(obj.text);
			const crop = it.crop || [0, 0, 0, 0];

			if (isDct) {
				const rawJpg = getStream(buf, objs, obj);
				const jpgTmp = path.join(tmpDir, `${it.id}.jpg`);
				fs.writeFileSync(jpgTmp, rawJpg);
				if (smObj) {
					const smW = +(smObj.text.match(/\/Width\s+(\d+)/) || [0, w])[1];
					const smH = +(smObj.text.match(/\/Height\s+(\d+)/) || [0, h])[1];
					const alpTmp = path.join(tmpDir, `${it.id}.alp`);
					fs.writeFileSync(alpTmp, inflateStream(buf, objs, smObj));
					const outPath = path.join(outDir, `${it.id}.png`);
					jobs.push({
						mode: "dct_smask",
						bookId: bk.bookId,
						id: it.id,
						srcPath: jpgTmp,
						alpPath: alpTmp,
						outPath,
						relPath: `assets/img/compendium/${bk.bookId}/${it.id}.png`,
						w, h, smW, smH, crop,
					});
				} else {
					const outPath = path.join(outDir, `${it.id}.jpg`);
					jobs.push({
						mode: "dct_opaque",
						bookId: bk.bookId,
						id: it.id,
						srcPath: jpgTmp,
						outPath,
						relPath: `assets/img/compendium/${bk.bookId}/${it.id}.jpg`,
						w, h, smW: 0, smH: 0, crop,
					});
				}
			} else {
				const rgb = inflateStream(buf, objs, obj);
				const rgbTmp = path.join(tmpDir, `${it.id}.rgb`);
				fs.writeFileSync(rgbTmp, rgb);
				let alpTmp = "", smW = 0, smH = 0;
				if (smObj) {
					smW = +(smObj.text.match(/\/Width\s+(\d+)/) || [0, w])[1];
					smH = +(smObj.text.match(/\/Height\s+(\d+)/) || [0, h])[1];
					alpTmp = path.join(tmpDir, `${it.id}.alp`);
					fs.writeFileSync(alpTmp, inflateStream(buf, objs, smObj));
				}
				const outPath = path.join(outDir, `${it.id}.png`);
				jobs.push({
					mode: "raw_rgb",
					bookId: bk.bookId,
					id: it.id,
					srcPath: rgbTmp,
					alpPath: alpTmp,
					outPath,
					relPath: `assets/img/compendium/${bk.bookId}/${it.id}.png`,
					w, h, smW, smH, crop,
				});
			}
		}
		console.log(`Prepared ${bk.bookId}: ${bk.items.length} frames`);
	}
	const queuedIds = new Set(jobs.map(j => j.id));
	for (const c of CURATED_LOCAL_PNGS) {
		if (queuedIds.has(c.id)) continue;
		const curatedPng = path.join(OUT_IMG_ROOT, c.bookId, `${c.id}.png`);
		if (!fs.existsSync(curatedPng)) throw new Error(`Missing curated local PNG for ${c.id}: ${curatedPng}`);
		jobs.push({
			mode: "preserve_existing",
			bookId: c.bookId,
			id: c.id,
			outPath: curatedPng,
			relPath: `assets/img/compendium/${c.bookId}/${c.id}.png`,
		});
	}

	const jobFile = path.join(tmpDir, "jobs.json");
	const resultFile = path.join(tmpDir, "results.json");
	fs.writeFileSync(jobFile, JSON.stringify({ jobs, verifyDir: VERIFY_DIR, maxDim: 960 }, null, 2));

	const psCode = `
Add-Type -AssemblyName System.Drawing
$cs = @"
using System;
using System.IO;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public static class CompendiumArtProcessor {
    private static ImageCodecInfo GetJpegCodec() {
        foreach (var c in ImageCodecInfo.GetImageEncoders()) {
            if (c.FormatID == ImageFormat.Jpeg.Guid) return c;
        }
        return null;
    }

    private static Bitmap ResizeIfNeeded(Bitmap bmp, int maxDim, PixelFormat fmt) {
        int w = bmp.Width, h = bmp.Height;
        if (w <= maxDim && h <= maxDim) return (Bitmap)bmp.Clone();
        double sc = Math.Min((double)maxDim / w, (double)maxDim / h);
        int nw = Math.Max(1, (int)Math.Round(w * sc));
        int nh = Math.Max(1, (int)Math.Round(h * sc));
        var res = new Bitmap(nw, nh, fmt);
        using (var g = Graphics.FromImage(res)) {
            g.CompositingQuality = CompositingQuality.HighQuality;
            g.InterpolationMode = InterpolationMode.HighQualityBicubic;
            g.SmoothingMode = SmoothingMode.HighQuality;
            g.PixelOffsetMode = PixelOffsetMode.HighQuality;
            g.DrawImage(bmp, 0, 0, nw, nh);
        }
        return res;
    }

    public static int[] ProcessRawRgb(string rgbPath, string alpPath, string outPng, int w, int h, int smW, int smH, int maxDim) {
        byte[] rgb = File.ReadAllBytes(rgbPath);
        byte[] alp = (!string.IsNullOrEmpty(alpPath) && File.Exists(alpPath)) ? File.ReadAllBytes(alpPath) : null;
        int bpp = (rgb.Length >= w * h * 3) ? 3 : 1;
        using (var bmp = new Bitmap(w, h, PixelFormat.Format32bppArgb)) {
            var bd = bmp.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.WriteOnly, PixelFormat.Format32bppArgb);
            int stride = bd.Stride;
            byte[] px = new byte[Math.Abs(stride) * h];
            int minX = w, minY = h, maxX = -1, maxY = -1;
            long transCnt = 0;
            for (int y = 0; y < h; y++) {
                int rowOff = y * stride;
                int sy = (alp != null && smH > 0) ? ((smH == h) ? y : Math.Min(smH - 1, (y * smH) / h)) : 0;
                int aRowOff = sy * smW;
                for (int x = 0; x < w; x++) {
                    byte r, g, b;
                    if (bpp == 3) {
                        int i3 = (y * w + x) * 3;
                        r = rgb[i3]; g = rgb[i3 + 1]; b = rgb[i3 + 2];
                    } else {
                        byte v = rgb[y * w + x];
                        r = v; g = v; b = v;
                    }
                    byte a = 255;
                    if (alp != null) {
                        int sx = (smW == w) ? x : Math.Min(smW - 1, (x * smW) / w);
                        int aIdx = aRowOff + sx;
                        a = (aIdx < alp.Length) ? alp[aIdx] : (byte)255;
                    }
                    int o = rowOff + x * 4;
                    px[o] = b; px[o + 1] = g; px[o + 2] = r; px[o + 3] = a;
                    if (a < 240) transCnt++;
                    if (a > 10) {
                        if (x < minX) minX = x;
                        if (x > maxX) maxX = x;
                        if (y < minY) minY = y;
                        if (y > maxY) maxY = y;
                    }
                }
            }
            Marshal.Copy(px, 0, bd.Scan0, px.Length);
            bmp.UnlockBits(bd);
            bool hasAlpha = (alp != null) && ((double)transCnt / (w * (double)h) >= 0.025);
            Bitmap work = bmp;
            bool ownsWork = false;
            if (hasAlpha && maxX >= minX && maxY >= minY) {
                int pad = 12;
                int x0 = Math.Max(0, minX - pad), y0 = Math.Max(0, minY - pad);
                int x1 = Math.Min(w - 1, maxX + pad), y1 = Math.Min(h - 1, maxY + pad);
                work = bmp.Clone(new Rectangle(x0, y0, x1 - x0 + 1, y1 - y0 + 1), PixelFormat.Format32bppArgb);
                ownsWork = true;
            }
            try {
                using (var fin = ResizeIfNeeded(work, maxDim, PixelFormat.Format32bppArgb)) {
                    fin.Save(outPng, ImageFormat.Png);
                    return new int[] { fin.Width, fin.Height, hasAlpha ? 1 : 0 };
                }
            } finally {
                if (ownsWork) work.Dispose();
            }
        }
    }

    public static int[] ProcessDctSmask(string jpgPath, string alpPath, string outPng, int smW, int smH, int maxDim) {
        using (var src = new Bitmap(jpgPath)) {
            int w = src.Width, h = src.Height;
            using (var dst = new Bitmap(w, h, PixelFormat.Format32bppArgb)) {
                using (var g = Graphics.FromImage(dst)) { g.DrawImage(src, 0, 0, w, h); }
                byte[] alp = File.ReadAllBytes(alpPath);
                var bd = dst.LockBits(new Rectangle(0, 0, w, h), ImageLockMode.ReadWrite, PixelFormat.Format32bppArgb);
                int stride = bd.Stride;
                byte[] px = new byte[Math.Abs(stride) * h];
                Marshal.Copy(bd.Scan0, px, 0, px.Length);
                int minX = w, minY = h, maxX = -1, maxY = -1;
                long transCnt = 0;
                for (int y = 0; y < h; y++) {
                    int rowOff = y * stride;
                    int sy = (smH == h) ? y : Math.Min(smH - 1, (y * smH) / h);
                    int aRowOff = sy * smW;
                    for (int x = 0; x < w; x++) {
                        int sx = (smW == w) ? x : Math.Min(smW - 1, (x * smW) / w);
                        int aIdx = aRowOff + sx;
                        byte a = (aIdx < alp.Length) ? alp[aIdx] : (byte)255;
                        px[rowOff + x * 4 + 3] = a;
                        if (a < 240) transCnt++;
                        if (a > 10) {
                            if (x < minX) minX = x;
                            if (x > maxX) maxX = x;
                            if (y < minY) minY = y;
                            if (y > maxY) maxY = y;
                        }
                    }
                }
                Marshal.Copy(px, 0, bd.Scan0, px.Length);
                dst.UnlockBits(bd);
                bool hasAlpha = ((double)transCnt / (w * (double)h) >= 0.025);
                Bitmap work = dst;
                bool ownsWork = false;
                if (hasAlpha && maxX >= minX && maxY >= minY) {
                    int pad = 12;
                    int x0 = Math.Max(0, minX - pad), y0 = Math.Max(0, minY - pad);
                    int x1 = Math.Min(w - 1, maxX + pad), y1 = Math.Min(h - 1, maxY + pad);
                    work = dst.Clone(new Rectangle(x0, y0, x1 - x0 + 1, y1 - y0 + 1), PixelFormat.Format32bppArgb);
                    ownsWork = true;
                }
                try {
                    using (var fin = ResizeIfNeeded(work, maxDim, PixelFormat.Format32bppArgb)) {
                        fin.Save(outPng, ImageFormat.Png);
                        return new int[] { fin.Width, fin.Height, hasAlpha ? 1 : 0 };
                    }
                } finally {
                    if (ownsWork) work.Dispose();
                }
            }
        }
    }

    public static int[] ProcessDctOpaque(string jpgPath, string outJpg, int ct, int cr, int cb, int cl, int maxDim) {
        using (var src = new Bitmap(jpgPath)) {
            int w = src.Width, h = src.Height;
            int x0 = Math.Min(w - 1, Math.Max(0, cl));
            int y0 = Math.Min(h - 1, Math.Max(0, ct));
            int cw = Math.Max(1, w - cl - cr);
            int ch = Math.Max(1, h - ct - cb);
            Bitmap work = src;
            bool ownsWork = false;
            if (ct > 0 || cr > 0 || cb > 0 || cl > 0) {
                work = src.Clone(new Rectangle(x0, y0, cw, ch), PixelFormat.Format24bppRgb);
                ownsWork = true;
            }
            try {
                using (var fin = ResizeIfNeeded(work, maxDim, PixelFormat.Format24bppRgb)) {
                    var codec = GetJpegCodec();
                    var ep = new EncoderParameters(1);
                    ep.Param[0] = new EncoderParameter(System.Drawing.Imaging.Encoder.Quality, 90L);
                    fin.Save(outJpg, codec, ep);
                    return new int[] { fin.Width, fin.Height, 0 };
                }
            } finally {
                if (ownsWork) work.Dispose();
            }
        }
    }
}
"@
Add-Type -TypeDefinition $cs -ReferencedAssemblies System.Drawing

$cfg = Get-Content -Raw -Encoding UTF8 '${jobFile.replace(/'/g, "''")}' | ConvertFrom-Json
$maxDim = [int]$cfg.maxDim
$outMap = @{}
foreach ($j in $cfg.jobs) {
    if ($j.mode -eq "preserve_existing") {
        $im = New-Object System.Drawing.Bitmap($j.outPath)
        $res = @($im.Width, $im.Height, 1)
        $im.Dispose()
    } elseif ($j.mode -eq "raw_rgb") {
        $res = [CompendiumArtProcessor]::ProcessRawRgb($j.srcPath, $j.alpPath, $j.outPath, [int]$j.w, [int]$j.h, [int]$j.smW, [int]$j.smH, $maxDim)
    } elseif ($j.mode -eq "dct_smask") {
        $res = [CompendiumArtProcessor]::ProcessDctSmask($j.srcPath, $j.alpPath, $j.outPath, [int]$j.smW, [int]$j.smH, $maxDim)
    } else {
        $c = $j.crop
        $res = [CompendiumArtProcessor]::ProcessDctOpaque($j.srcPath, $j.outPath, [int]$c[0], [int]$c[1], [int]$c[2], [int]$c[3], $maxDim)
    }
    $outMap[$j.id] = @{
        path = $j.relPath
        w = $res[0]
        h = $res[1]
        hasAlpha = ($res[2] -eq 1)
    }
}
$outMap | ConvertTo-Json -Depth 4 | Set-Content -Encoding UTF8 '${resultFile.replace(/'/g, "''")}'

if ($cfg.verifyDir -and $cfg.verifyDir.Length -gt 0) {
    New-Item -ItemType Directory -Force -Path $cfg.verifyDir | Out-Null
    $font = New-Object System.Drawing.Font("Consolas", 9.5, [System.Drawing.FontStyle]::Bold)
    $cell = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(40,46,58))
    $bg = New-Object System.Drawing.SolidBrush([System.Drawing.Color]::FromArgb(20,24,31))
    $pen = New-Object System.Drawing.Pen([System.Drawing.Color]::FromArgb(80,100,130), 1)
    $perSheet = 36
    $total = $cfg.jobs.Count
    for ($s = 0; $s -lt $total; $s += $perSheet) {
        $slice = $cfg.jobs[$s..([Math]::Min($total - 1, $s + $perSheet - 1))]
        $cols = 6; $rows = [int][Math]::Ceiling($slice.Count / $cols)
        $cw = 200; $ch = 220
        $bmp = New-Object System.Drawing.Bitmap(($cols*$cw),($rows*$ch))
        $g = [System.Drawing.Graphics]::FromImage($bmp)
        $g.Clear([System.Drawing.Color]::FromArgb(14,18,24))
        $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        for ($i = 0; $i -lt $slice.Count; $i++) {
            $it = $slice[$i]
            $cx = ($i % $cols)*$cw; $cy = [int][Math]::Floor($i / $cols)*$ch
            $g.FillRectangle($cell, $cx+3, $cy+3, $cw-6, $ch-6)
            $g.DrawRectangle($pen, $cx+3, $cy+3, $cw-6, $ch-6)
            $im = New-Object System.Drawing.Bitmap($it.outPath)
            $sc = [Math]::Min(($cw-16)/$im.Width, ($ch-34)/$im.Height)
            $dw = [int]($im.Width*$sc); $dh = [int]($im.Height*$sc)
            $g.DrawImage($im, $cx+[int](($cw-$dw)/2), $cy+6+[int](($ch-34-$dh)/2), $dw, $dh)
            $im.Dispose()
            $g.FillRectangle($bg, $cx+4, $cy+$ch-24, $cw-8, 20)
            $tag = ($it.bookId.Substring(0, [Math]::Min(4, $it.bookId.Length)) + ":" + ($it.id -replace '^(mf_ext_|mf_ls_|mf_wfz_|mf_gs_|mf_ic_|mf_mfc_|mf_dr_|mf_ch_|mf_piof_|mf_|bnf_)',''))
            $g.DrawString($tag, $font, [System.Drawing.Brushes]::White, $cx+7, $cy+$ch-22)
        }
        $g.Dispose()
        $idx = [int]($s / $perSheet) + 1
        $bmp.Save((Join-Path $cfg.verifyDir ("verify_" + $idx + ".png")), [System.Drawing.Imaging.ImageFormat]::Png)
        $bmp.Dispose()
    }
}
Write-Output ("PROCESSED " + $cfg.jobs.Count)
`;
	const psPath = path.join(tmpDir, "process.ps1");
	fs.writeFileSync(psPath, psCode, "utf8");
	const out = execFileSync("powershell", ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File", psPath], { encoding: "utf8" });
	console.log(out.trim());

	const rawRes = JSON.parse(fs.readFileSync(resultFile, "utf8").replace(/^\uFEFF/, ""));
	// Sort deterministically by JOBS order
	const ordered = {};
	let alphaCnt = 0, opaqueCnt = 0;
	for (const j of jobs) {
		const r = rawRes[j.id];
		if (!r) throw new Error("Missing processed result for " + j.id);
		ordered[j.id] = r;
		if (r.hasAlpha) alphaCnt++; else opaqueCnt++;
	}

	const banner =
		"\"use strict\";\n" +
		"// 机甲图鉴（Compendium）本地官方立绘清单（由 tools/extract-compendium-art.js 自已收录 PDF 自动提取，零外链依赖）\n" +
		"// 覆盖 19 册正式书目共 " + jobs.length + " 部官方机甲立绘（透明去背 " + alphaCnt + " 张 + 精装画板 " + opaqueCnt + " 张）。\n";
	fs.writeFileSync(OUT_MANIFEST, `${banner}window.LANCER_COMPENDIUM_ART = ${JSON.stringify(ordered, null, "\t")};\n`, "utf8");

	// Clean up temp directory
	fs.rmSync(tmpDir, { recursive: true, force: true });
	console.log(`Wrote ${OUT_MANIFEST} (${jobs.length} entries: ${alphaCnt} transparent PNG, ${opaqueCnt} framed plates)`);
}

main();
