"use strict";
// 全部 266 部机甲骨架的规则书细分归属（依据用户《枪骑兵》规则库及第三方汉化扩展逐书逐页核对）。
// 在 assets/js/data.js、intercorp-data.js、tmt-data.js、liminal-space-data.js、gms-crisis-core-data.js、mfecane-data.js、dead-rings-data.js、grimm-sons-data.js、wfz-data.js、odeon-data.js、new-wild-west-data.js、sixth-voice-data.js、short-rim-data.js 之后加载，自动为每部骨架注入 book_id / book_group / official / pack / book_short / book_file / pdf_page，
// 不改动 assets/js/data.js 原始核心结构。
(function () {
	const groups = [
		{ id: "core", label: "官方核心规则", short: "核心", prefix: "" },
		{ id: "official_ext", label: "官方扩展", short: "官方扩展", prefix: "官方" },
		{ id: "official_mod", label: "官方模组", short: "官方模组", prefix: "官模" },
		{ id: "thirdparty", label: "第三方扩展与模组", short: "第三方", prefix: "第三方" },
	];

	const books = [
		// 官方核心规则
		{ id: "core", name: "核心规则书 v3.5", short: "核心规则书", group: "core", official: true, file: "《枪骑兵》核心规则书v3.5.pdf" },

		// 官方扩展
		{ id: "long_rim", name: "长环世界 v2.2", short: "长环世界", group: "official_ext", official: true, file: "《枪骑兵》长环世界v2.2.pdf" },
		{ id: "ktb", name: "域指南：卡拉金贸易男爵国", short: "卡拉金男爵国", group: "official_ext", official: true, file: "《枪骑兵》域指南：卡拉金贸易男爵国【正式版V2.1】.pdf" },

		// 官方模组
		{ id: "wallflower", name: "壁花不容", short: "壁花不容", group: "official_mod", official: true, file: "《枪骑兵》模组：壁花不容【正式版V1.6】.pdf" },
		{ id: "osr", name: "至日雨", short: "至日雨", group: "official_mod", official: true, file: "《枪骑兵》模组：至日雨【正式版V1.3】.pdf" },
		{ id: "dustgrave", name: "尘墓", short: "尘墓", group: "official_mod", official: true, file: "《枪骑兵》模组：尘墓【正式版V1.1】.pdf" },
		{ id: "ssmr", name: "塞壬之歌", short: "塞壬之歌", group: "official_mod", official: true, file: "《枪骑兵》模组：塞壬之歌【正式版V1.0】.pdf" },
		{ id: "ows", name: "冬痕行动", short: "冬痕行动", group: "official_mod", official: true, file: "《枪骑兵》模组：冬痕行动v1.0.pdf" },
		{ id: "sotw", name: "狼之影", short: "狼之影", group: "official_mod", official: true, file: "《枪骑兵》模组：狼之影.pdf" },

		// 第三方扩展与模组
		{ id: "suldan", name: "域指南：苏丹", short: "苏丹", group: "thirdparty", official: false, file: "《枪骑兵》第三方域指南：苏丹【正式版v1.7】.pdf" },
		{ id: "castor_pollux", name: "卡斯特与帕勒克", short: "卡斯特与帕勒克", group: "thirdparty", official: false, file: "《枪骑兵》第三方域指南：卡斯特与帕勒克2.45【正式版v1.0】.pdf" },
		{ id: "coldcore", name: "冷核圆形竞技场", short: "冷核竞技场", group: "thirdparty", official: false, file: "《枪骑兵》第三方扩展：冷核圆形竞技场【正式版v1.0】.pdf" },
		{ id: "iphigenia", name: "午夜伊菲革涅亚", short: "午夜伊菲革涅亚", group: "thirdparty", official: false, file: "《枪骑兵》第三方模组：午夜伊菲革涅亚.pdf" },
		{ id: "enhanced_combat", name: "强化战斗", short: "强化战斗", group: "thirdparty", official: false, file: "《枪骑兵》第三方扩展：强化战斗【正式版v1.0】.pdf" },
		{ id: "lrbt", name: "域指南：LRBT", short: "LRBT", group: "thirdparty", official: false, file: "域指南LRBT.pdf" },
		{ id: "intercorp", name: "星际公司 3.2", short: "星际公司", group: "thirdparty", official: false, file: "星际公司 3.2（Intercorp 3.2 中文版）.md" },
		{ id: "tmt", name: "特尔克机甲与科技", short: "特尔克机甲", group: "thirdparty", official: false, file: "枪骑兵：特尔克机甲与科技（Terk Mech & Tech 中文版）.pdf" },
		{ id: "liminal_space", name: "阈限空间实地指南", short: "阈限空间", group: "thirdparty", official: false, file: "阈限空间实地指南：玩家资料（Field Guide Liminal Space 中文版）.md" },
		{ id: "gms_crisis_core", name: "GMS 危机核心扩展目录", short: "GMS 危机核心", group: "thirdparty", official: false, file: "枪骑兵：GMS 危机核心扩展目录（玩家选项中文版）.pdf" },
		{ id: "mfecane", name: "姆费卡内实地指南", short: "姆费卡内", group: "thirdparty", official: false, file: "枪骑兵：姆费卡内实地指南（玩家选项中文版）.pdf" },
		{ id: "dead_rings", name: "死环实地指南", short: "死环", group: "thirdparty", official: false, file: "死环实地指南（Field Guide to the Dead Rings 中文版）.pdf" },
		{ id: "grimm_sons", name: "格林父子公司", short: "格林父子", group: "thirdparty", official: false, file: "枪骑兵：格林父子公司（Grimm & Sons 中文版）.pdf" },
		{ id: "waffenfabrik_zalewski", name: "扎莱夫斯基兵工厂", short: "扎莱夫斯基", group: "thirdparty", official: false, file: "枪骑兵：扎莱夫斯基兵工厂（Waffenfabrik Zalewski 中文版）.pdf" },
		{ id: "odeon", name: "奥德翁实地指南", short: "奥德翁", group: "thirdparty", official: false, file: "枪骑兵：奥德翁实地指南（The Field Guide to Odeon 玩家资料 中文版）.pdf" },
		{ id: "new_wild_west", name: "新狂野西部", short: "新狂野西部", group: "thirdparty", official: false, file: "枪骑兵：新狂野西部（New Wild West V1.1.10 玩家资料 中文版）.pdf" },
		{ id: "sixth_voice", name: "第六之声", short: "第六之声", group: "thirdparty", official: false, file: "枪骑兵：第六之声（The Sixth Voice 中文版）.pdf" },
		{ id: "short_rim", name: "短环带实地指南", short: "短环带", group: "thirdparty", official: false, file: "枪骑兵：短环带实地指南（Field Guide The Short Rim V2.1.1 玩家资料 中文版）.pdf" },
	];

	const frameMap = {
		// 核心规则书 v3.5（29 部）
		mf_standard_pattern_i_everest: { book: "core", page: 115 },
		mf_blackbeard: { book: "core", page: 120 },
		mf_drake: { book: "core", page: 124 },
		mf_lancaster: { book: "core", page: 128 },
		mf_nelson: { book: "core", page: 132 },
		mf_raleigh: { book: "core", page: 136 },
		mf_tortuga: { book: "core", page: 140 },
		mf_vlad: { book: "core", page: 144 },
		mf_black_witch: { book: "core", page: 152 },
		mf_deaths_head: { book: "core", page: 156 },
		mf_dusk_wing: { book: "core", page: 160 },
		mf_metalmark: { book: "core", page: 164 },
		mf_monarch: { book: "core", page: 168 },
		mf_mourning_cloak: { book: "core", page: 172 },
		mf_swallowtail: { book: "core", page: 176 },
		mf_balor: { book: "core", page: 184 },
		mf_goblin: { book: "core", page: 188 },
		mf_gorgon: { book: "core", page: 194 },
		mf_hydra: { book: "core", page: 198 },
		mf_manticore: { book: "core", page: 202 },
		mf_minotaur: { book: "core", page: 206 },
		mf_pegasus: { book: "core", page: 210 },
		mf_barbarossa: { book: "core", page: 218 },
		mf_genghis: { book: "core", page: 222 },
		mf_iskander: { book: "core", page: 226 },
		mf_napoleon: { book: "core", page: 230 },
		mf_saladin: { book: "core", page: 234 },
		mf_sherman: { book: "core", page: 238 },
		mf_tokugawa: { book: "core", page: 242 },

		// 长环世界 v2.2（6 部）
		mf_ext_atlas: { book: "long_rim", page: 36 },
		mf_ext_caliban: { book: "long_rim", page: 42 },
		mf_ext_kobold: { book: "long_rim", page: 45 },
		mf_ext_lich: { book: "long_rim", page: 51 },
		mf_ext_sunzi: { book: "long_rim", page: 54 },
		mf_ext_zheng: { book: "long_rim", page: 58 },

		// 域指南：卡拉金贸易男爵国（4 部）
		mf_ext_white_witch: { book: "ktb", page: 130 },
		mf_ext_emperor: { book: "ktb", page: 134 },
		mf_ext_orchis: { book: "ktb", page: 139 },
		mf_ext_calendula: { book: "ktb", page: 141 },

		// 壁花不容（5 部）
		mf_ext_kidd: { book: "wallflower", page: 166 },
		mf_ext_sagarmatha: { book: "wallflower", page: 171 },
		mf_ext_enkidu: { book: "wallflower", page: 172 },
		mf_ext_worldkiller: { book: "wallflower", page: 174 },
		mf_ext_swallowtail_ranger: { book: "wallflower", page: 176 },

		// 至日雨（1 部）
		mf_ext_chomolungma: { book: "osr", page: 42 },

		// 尘墓（2 部）
		mf_ext_stortebeker: { book: "dustgrave", page: 75 },
		mf_ext_viceroy: { book: "dustgrave", page: 76 },

		// 塞壬之歌（1 部）
		mf_ext_empakaai: { book: "ssmr", page: 79 },

		// 冬痕行动（4 部）
		mf_ext_gilgamesh: { book: "ows", page: 48 },
		mf_ext_amber_phantom: { book: "ows", page: 52 },
		mf_ext_lycan: { book: "ows", page: 54 },
		mf_ext_kutuzov: { book: "ows", page: 56 },

		// 狼之影（3 部）
		mf_ext_taraxacum: { book: "sotw", page: 96 },
		mf_ext_hecatoncheires: { book: "sotw", page: 98 },
		mf_ext_tagetes: { book: "sotw", page: 100 },

		// 第三方域指南：苏丹（18 部）
		mf_ch_charioteer: { book: "suldan", page: 68 },
		mf_ch_callista: { book: "suldan", page: 72 },
		mf_ch_gajeshura: { book: "suldan", page: 76 },
		mf_ch_kalalani: { book: "suldan", page: 78 },
		mf_ch_matador: { book: "suldan", page: 82 },
		mf_ch_pesilat: { book: "suldan", page: 86 },
		mf_ch_retiarius: { book: "suldan", page: 90 },
		mf_ch_pemada: { book: "suldan", page: 94 },
		mf_ch_sagittarius: { book: "suldan", page: 98 },
		mf_ext_kanggeduo: { book: "suldan", page: 105 },
		mf_ext_wodeng: { book: "suldan", page: 106 },
		mf_ext_nelson_wing: { book: "suldan", page: 110 },
		mf_ext_comet_moth: { book: "suldan", page: 111 },
		mf_ext_night_cutter: { book: "suldan", page: 115 },
		mf_ext_ifrit: { book: "suldan", page: 118 },
		mf_ext_chimera: { book: "suldan", page: 122 },
		mf_ext_agrippa: { book: "suldan", page: 125 },
		mf_ext_saladin_dread: { book: "suldan", page: 130 },

		// 第三方域指南：卡斯特与帕勒克（12 部）
		mf_ext_pharos: { book: "castor_pollux", page: 32 },
		mf_ext_sicklewing: { book: "castor_pollux", page: 37 },
		mf_ext_feathered_serpent: { book: "castor_pollux", page: 41 },
		mf_ext_tametomo: { book: "castor_pollux", page: 45 },
		mf_piof_basil: { book: "castor_pollux", page: 50 },
		mf_piof_coriander: { book: "castor_pollux", page: 53 },
		mf_piof_fennel: { book: "castor_pollux", page: 56 },
		mf_piof_lemongrass: { book: "castor_pollux", page: 59 },
		mf_piof_pepper: { book: "castor_pollux", page: 63 },
		mf_piof_rosemary: { book: "castor_pollux", page: 66 },
		mf_piof_mint: { book: "castor_pollux", page: 69 },
		mf_piof_star_anise: { book: "castor_pollux", page: 72 },

		// 第三方扩展：冷核圆形竞技场（6 部）
		mf_kkca_emerald_scimitar: { book: "coldcore", page: 24 },
		mf_kkca_wondrous_sword: { book: "coldcore", page: 27 },
		mf_kkca_tizona: { book: "coldcore", page: 30 },
		mf_kkca_rending_sword: { book: "coldcore", page: 33 },
		mf_ext_jouken: { book: "coldcore", page: 37 },
		mf_ext_ornithoptera: { book: "coldcore", page: 39 },

		// 第三方模组：午夜伊菲革涅亚（4 部）
		mf_ext_mitchell: { book: "iphigenia", page: 78 },
		mf_ext_stetchkin: { book: "iphigenia", page: 81 },
		mf_ext_spectre: { book: "iphigenia", page: 86 },
		mf_ext_hubble: { book: "iphigenia", page: 89 },

		// 第三方扩展：强化战斗（4 部）
		mf_ext_bligh: { book: "enhanced_combat", page: 78 },
		mf_ext_oleander: { book: "enhanced_combat", page: 80 },
		mf_ext_habsburg: { book: "enhanced_combat", page: 82 },
		mf_ext_salamander: { book: "enhanced_combat", page: 84 },

		// 域指南：LRBT（4 部）
		mf_ext_nemo: { book: "lrbt", page: 35 },
		mf_ext_red_admiral: { book: "lrbt", page: 37 },
		mf_ext_banshee_vine: { book: "lrbt", page: 38 },
		mf_ext_grant: { book: "lrbt", page: 39 },

		// 第三方制造商扩展：星际公司 3.2（9 部）
		mf_ic_acastus: { book: "intercorp" },
		mf_ic_argus: { book: "intercorp" },
		mf_ic_atalanta: { book: "intercorp" },
		mf_ic_coronus: { book: "intercorp" },
		mf_ic_heracles: { book: "intercorp" },
		mf_ic_nestor: { book: "intercorp" },
		mf_ic_orpheus: { book: "intercorp" },
		mf_ic_pollux: { book: "intercorp" },
		mf_ic_theseus: { book: "intercorp" },

		// 第三方四大制造商扩展：特尔克机甲与科技 v0.19.0.0（20 部）
		bnf_dulius: { book: "tmt", page: 4 },
		bnf_gorshkov: { book: "tmt", page: 7 },
		bnf_kishka: { book: "tmt", page: 11 },
		bnf_morgan: { book: "tmt", page: 15 },
		bnf_togo: { book: "tmt", page: 19 },
		bnf_yermak: { book: "tmt", page: 22 },
		bnf_dragontail: { book: "tmt", page: 26 },
		bnf_painted_lady: { book: "tmt", page: 30 },
		bnf_phasma: { book: "tmt", page: 34 },
		bnf_dagon: { book: "tmt", page: 38 },
		bnf_geryon: { book: "tmt", page: 42 },
		bnf_heruka: { book: "tmt", page: 47 },
		bnf_rat_king: { book: "tmt", page: 51 },
		bnf_arthur: { book: "tmt", page: 55 },
		bnf_mordred: { book: "tmt", page: 57 },
		bnf_brudenell: { book: "tmt", page: 61 },
		bnf_frundsberg: { book: "tmt", page: 65 },
		bnf_subutai: { book: "tmt", page: 69 },
		bnf_suleiman: { book: "tmt", page: 73 },
		bnf_tukhachevsky: { book: "tmt", page: 77 },

		// 第三方制造商扩展：阈限空间实地指南（Field Guide: Liminal Space，33 部：DFG 11 / MOI 11 / MO&S 11）
		mf_ls_acedia: { book: "liminal_space" },
		mf_ls_avarice: { book: "liminal_space" },
		mf_ls_temperance: { book: "liminal_space" },
		mf_ls_envy: { book: "liminal_space" },
		mf_ls_gluttony: { book: "liminal_space" },
		mf_ls_lust: { book: "liminal_space" },
		mf_ls_charity: { book: "liminal_space" },
		mf_ls_pride: { book: "liminal_space" },
		mf_ls_sloth: { book: "liminal_space" },
		mf_ls_wrath: { book: "liminal_space" },
		mf_ls_justice: { book: "liminal_space" },
		mf_ls_houdini: { book: "liminal_space" },
		mf_ls_mk1_houdini: { book: "liminal_space" },
		mf_ls_solomon: { book: "liminal_space" },
		mf_ls_flamel: { book: "liminal_space" },
		mf_ls_zou_yan: { book: "liminal_space" },
		mf_ls_amakusa: { book: "liminal_space" },
		mf_ls_medea: { book: "liminal_space" },
		mf_ls_nimue: { book: "liminal_space" },
		mf_ls_ptolemy: { book: "liminal_space" },
		mf_ls_morgana: { book: "liminal_space" },
		mf_ls_ozymandias: { book: "liminal_space" },
		mf_ls_carmilla: { book: "liminal_space" },
		mf_ls_tepes: { book: "liminal_space" },
		mf_ls_celeste: { book: "liminal_space" },
		mf_ls_donner: { book: "liminal_space" },
		mf_ls_frankenstein: { book: "liminal_space" },
		mf_ls_jack: { book: "liminal_space" },
		mf_ls_holiday: { book: "liminal_space" },
		mf_ls_kelly: { book: "liminal_space" },
		mf_ls_phoenix: { book: "liminal_space" },
		mf_ls_rasputin: { book: "liminal_space" },
		mf_ls_zahhak: { book: "liminal_space" },

		// 第三方扩展：GMS 危机核心扩展目录（1 部）
		mf_gmscc_denali: { book: "gms_crisis_core", page: 4 },

		// 第三方制造商扩展：姆费卡内实地指南（4 部）
		mf_mfc_ibutho: { book: "mfecane", page: 10 },
		mf_mfc_amadlozi: { book: "mfecane", page: 13 },
		mf_mfc_cetshwayo: { book: "mfecane", page: 16 },
		mf_mfc_grootslang: { book: "mfecane", page: 19 },

		// 第三方制造商扩展：死环实地指南 v1.26/1.27（11 部：四大巨头 4 + 阿纳克雷顿制造厂 AF 7）
		mf_dr_minoru: { book: "dead_rings", page: 10 },
		mf_dr_asp: { book: "dead_rings", page: 12 },
		mf_dr_varag: { book: "dead_rings", page: 13 },
		mf_dr_freyberg: { book: "dead_rings", page: 14 },
		mf_dr_absalom: { book: "dead_rings", page: 15 },
		mf_dr_anckarstrom: { book: "dead_rings", page: 17 },
		mf_dr_bresci: { book: "dead_rings", page: 20 },
		mf_dr_czolgosz: { book: "dead_rings", page: 23 },
		mf_dr_oswald: { book: "dead_rings", page: 25 },
		mf_dr_princip: { book: "dead_rings", page: 28 },
		mf_dr_sanson: { book: "dead_rings", page: 30 },

		// 第三方制造商扩展：格林父子公司 Grimm & Sons（10 部：G&S 10）
		mf_gs_john_henry: { book: "grimm_sons", page: 5 },
		mf_gs_volk: { book: "grimm_sons", page: 8 },
		mf_gs_bunyan: { book: "grimm_sons", page: 11 },
		mf_gs_jack: { book: "grimm_sons", page: 14 },
		mf_gs_dorothy: { book: "grimm_sons", page: 17 },
		mf_gs_noel: { book: "grimm_sons", page: 20 },
		mf_gs_anansi: { book: "grimm_sons", page: 23 },
		mf_gs_orlando: { book: "grimm_sons", page: 26 },
		mf_gs_max: { book: "grimm_sons", page: 29 },
		mf_gs_scheherazade: { book: "grimm_sons", page: 32 },

		// 第三方制造商扩展：扎莱夫斯基兵工厂 Waffenfabrik Zalewski v2.2.1（17 部：WA.ZAL 12 标准 + 5 变体）
		mf_wfz_brown_goose: { book: "waffenfabrik_zalewski", page: 5 },
		mf_wfz_grey_goose: { book: "waffenfabrik_zalewski", page: 7 },
		mf_wfz_pink_disk: { book: "waffenfabrik_zalewski", page: 10 },
		mf_wfz_purple_flytrap: { book: "waffenfabrik_zalewski", page: 13 },
		mf_wfz_violet_courage: { book: "waffenfabrik_zalewski", page: 16 },
		mf_wfz_blue_lake: { book: "waffenfabrik_zalewski", page: 19 },
		mf_wfz_red_yoke: { book: "waffenfabrik_zalewski", page: 22 },
		mf_wfz_basalt_tower: { book: "waffenfabrik_zalewski", page: 24 },
		mf_wfz_orange_worm: { book: "waffenfabrik_zalewski", page: 27 },
		mf_wfz_black_ambassador: { book: "waffenfabrik_zalewski", page: 30 },
		mf_wfz_black_sun: { book: "waffenfabrik_zalewski", page: 32 },
		mf_wfz_green_praise: { book: "waffenfabrik_zalewski", page: 35 },
		mf_wfz_indigo_dream: { book: "waffenfabrik_zalewski", page: 38 },
		mf_wfz_navy_projection: { book: "waffenfabrik_zalewski", page: 40 },
		mf_wfz_jade_clipper: { book: "waffenfabrik_zalewski", page: 43 },
		mf_wfz_yellow_hypothesis: { book: "waffenfabrik_zalewski", page: 46 },
		mf_wfz_seafoam_printer: { book: "waffenfabrik_zalewski", page: 48 },

		// 第三方制造商扩展：奥德翁实地指南 V1.5（19 部：PPMC 7 + AZAI 7 + GMS 变体 1 + 四大巨头 4）
		mf_ode_oseberg: { book: "odeon", page: 12 },
		mf_ode_kurgan: { book: "odeon", page: 15 },
		mf_ode_ossuary: { book: "odeon", page: 18 },
		mf_ode_dakhma: { book: "odeon", page: 21 },
		mf_ode_tholos: { book: "odeon", page: 24 },
		mf_ode_grave_hopper: { book: "odeon", page: 28 },
		mf_ode_pyre: { book: "odeon", page: 31 },
		mf_ode_calliope: { book: "odeon", page: 36 },
		mf_ode_clio: { book: "odeon", page: 39 },
		mf_ode_erato: { book: "odeon", page: 42 },
		mf_ode_melpomene: { book: "odeon", page: 45 },
		mf_ode_terpsichore: { book: "odeon", page: 48 },
		mf_ode_thalia: { book: "odeon", page: 51 },
		mf_ode_urania: { book: "odeon", page: 54 },
		mf_ode_stetind: { book: "odeon", page: 58 },
		mf_ode_calais: { book: "odeon", page: 59 },
		mf_ode_adonis: { book: "odeon", page: 63 },
		mf_ode_dungeonmaster: { book: "odeon", page: 66 },
		mf_ode_mendel: { book: "odeon", page: 69 },

		// 第三方制造商扩展：新狂野西部 V1.1.10（11 部：SCRAPPER 11）
		mf_nww_cloud: { book: "new_wild_west", page: 7 },
		mf_nww_details: { book: "new_wild_west", page: 10 },
		mf_nww_dime: { book: "new_wild_west", page: 13 },
		mf_nww_flies: { book: "new_wild_west", page: 17 },
		mf_nww_poe: { book: "new_wild_west", page: 20 },
		mf_nww_midnight: { book: "new_wild_west", page: 23 },
		mf_nww_nickel: { book: "new_wild_west", page: 26 },
		mf_nww_onion: { book: "new_wild_west", page: 29 },
		mf_nww_spill: { book: "new_wild_west", page: 32 },
		mf_nww_lorrain: { book: "new_wild_west", page: 35 },
		mf_nww_zola: { book: "new_wild_west", page: 37 },

		// 第三方扩展：第六之声 The Sixth Voice（17 部：四大巨头 8 标准 + 核心/扩展变体 8 + GMS 变体 1）
		mf_sv_fitzgerald: { book: "sixth_voice", page: 4 },
		mf_sv_hazard: { book: "sixth_voice", page: 7 },
		mf_sv_naga: { book: "sixth_voice", page: 10 },
		mf_sv_sluagh: { book: "sixth_voice", page: 13 },
		mf_sv_primrose: { book: "sixth_voice", page: 16 },
		mf_sv_purple_thorn: { book: "sixth_voice", page: 19 },
		mf_sv_koremasa: { book: "sixth_voice", page: 22 },
		mf_sv_leoleth: { book: "sixth_voice", page: 25 },
		mf_sv_grutte_pier: { book: "sixth_voice", page: 29 },
		mf_sv_gloire: { book: "sixth_voice", page: 31 },
		mf_sv_maidens_blush: { book: "sixth_voice", page: 33 },
		mf_sv_black_mountain: { book: "sixth_voice", page: 35 },
		mf_sv_rakshasa: { book: "sixth_voice", page: 37 },
		mf_sv_myconid: { book: "sixth_voice", page: 39 },
		mf_sv_subutai: { book: "sixth_voice", page: 41 },
		mf_sv_vauban: { book: "sixth_voice", page: 43 },
		mf_sv_mk2: { book: "sixth_voice", page: 45 },

		// 第三方制造商扩展：短环带实地指南 V2.1.1（11 部：四大巨头 4 + 边疆方案 FS 7）
		mf_sr_roberts: { book: "short_rim", page: 5 },
		mf_sr_sulphur: { book: "short_rim", page: 7 },
		mf_sr_rust_monster: { book: "short_rim", page: 9 },
		mf_sr_harunobu: { book: "short_rim", page: 11 },
		mf_sr_hereward: { book: "short_rim", page: 15 },
		mf_sr_hickok: { book: "short_rim", page: 17 },
		mf_sr_hong: { book: "short_rim", page: 19 },
		mf_sr_kelly: { book: "short_rim", page: 21 },
		mf_sr_moreira: { book: "short_rim", page: 23 },
		mf_sr_oakley: { book: "short_rim", page: 25 },
		mf_sr_saradiel: { book: "short_rim", page: 27 },
	};

	const byId = Object.fromEntries(books.map(b => [b.id, b]));
	const groupById = Object.fromEntries(groups.map(g => [g.id, g]));

	function applyFrameBooks(data) {
		if (!data || !Array.isArray(data.frames)) return data;
		data.frame_book_groups = groups;
		data.frame_books = books;
		for (const f of data.frames) {
			const rec = frameMap[f.id] || (!f.ext ? { book: "core" } : null);
			if (!rec || !byId[rec.book]) continue;
			const bk = byId[rec.book];
			f.book_id = bk.id;
			f.book_group = bk.group;
			f.official = !!bk.official;
			f.pack = bk.name;
			f.book_short = bk.short;
			f.book_file = bk.file;
			if (rec.page) f.pdf_page = rec.page;
		}
		return data;
	}

	const api = { groups, groupById, books, byId, frameMap, applyFrameBooks };
	if (typeof window !== "undefined") {
		window.LANCER_FRAME_BOOKS = api;
		if (window.LANCER_DATA) applyFrameBooks(window.LANCER_DATA);
	}
	if (typeof module !== "undefined" && module.exports) module.exports = api;
})();
