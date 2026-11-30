# Foundry LCP 导出核对表：扩展内容

由 `node tools/build-lcp.js` 生成，请勿手改。

内容包：枪骑兵简易车卡器：扩展内容（中文） 1.7.0

| 类别 | 条目数 |
|---|---|
| frames | 74 |
| weapons | 158 |
| systems | 226 |
| mods | 14 |
| core_bonuses | 21 |
| talents | 21 |
| pilot_gear | 38 |
| tags | 2 |
| npc_classes | 52 |
| npc_templates | 13 |
| npc_features | 644 |

其中来自车卡器「NPC 构筑」：职业 52、模板 10、特性 612（数据见 `source/npc/`）。

- 覆盖官方条目：166
- 新增条目：388
- 写入的车卡器说明：197 条
- 补译：342 处

官方数据版本：@massif/dustgrave-data 1.4.0，@massif/ktb-data 1.2.4，@massif/long-rim-data 1.2.2，@massif/osr-data 1.2.0，@massif/ows-data 1.0.1，@massif/sotw-data 1.0.2，@massif/ssmr-data 1.7.0，@massif/wallflower-data 2.1.0

## 数值差异（以车卡器为准）

覆盖官方条目时改用了车卡器的数值。这里列出与官方不同之处，便于确认是有意调整还是转录差异。

| 条目 | 字段 | 官方 | 车卡器 |
|---|---|---|---|
| 冠军之恩典（ms_champions_favor） | tags | [{"id":"tg_exotic"},{"id":"tg_unique"}] | [{"id":"tg_shield"},{"id":"tg_exotic"},{"id":"tg_unique"}] |
| 纠缠共感中控（ms_entangled_co-consciousness_rig） | tags | [{"id":"tg_exotic"},{"id":"tg_ai"},{"id":"tg_unique"}] | [{"id":"tg_exotic"},{"id":"tg_ai"},{"id":"tg_no_cascade"},{"id":"tg_unique"}] |

## 结构不一致

官方与车卡器的动作、部署物等数量不同时保留官方结构，对应文字仍是英文。

- ms_ext_camus_edge → ms_camuss_razor 的 actions：官方 2 项，车卡器 1 项，保留官方结构（英文）

## 覆盖后仍为英文的文字

补译方法：把 `dist/fvtt/zh-overrides.todo.json` 中需要的条目复制到 `source/fvtt/zh-overrides.json`，把英文换成中文后重新运行构建。

无。

## 自动修正

- mf_minotaur_alt_wraith 部署物「Void Husk」evasion「」不是整数，改用 Foundry 默认值
- mf_minotaur_alt_wraith 部署物「Void Husk」edef「」不是整数，改用 Foundry 默认值
- mf_minotaur_alt_wraith 部署物「Void Husk」HP 为空，改用 Foundry 默认值
- mf_ext_sicklewing 部署物「黑猫无人机」evasion「{evasion}」不是整数，改用 Foundry 默认值
- mf_ext_sicklewing 部署物「黑猫无人机」edef「{edef}」不是整数，改用 Foundry 默认值
- mf_piof_fennel 部署物「军刀无人机」evasion「{evasion}」不是整数，改用 Foundry 默认值
- mf_piof_fennel 部署物「军刀无人机」edef「{edef}」不是整数，改用 Foundry 默认值
- mw_legionnaire_battle_rifle 官方数据缺少 license_id，按牌照「Gilgamesh」补为 mf_gilgamesh
- mw_superthermal_blade 官方数据缺少 license_id，按牌照「Gilgamesh」补为 mf_gilgamesh
- mw_legion_nexus 官方数据缺少 license_id，按牌照「Gilgamesh」补为 mf_gilgamesh
- mw_warp_rifle 官方数据缺少 license_id，按牌照「Sunzi」补为 mf_sunzi
- mw_ext_crew_sword 挂载 Drone → Main
- mw_ext_crew_rifle 挂载 Drone → Main
- mw_ext_crew_cannon 挂载 Drone → Main
- ms_emergency_repair_module 官方数据缺少 license_id，按牌照「Gilgamesh」补为 mf_gilgamesh
- ms_utility_drone 官方数据缺少 license_id，按牌照「Gilgamesh」补为 mf_gilgamesh
- ms_spear_charges 官方数据缺少 license_id，按牌照「Gilgamesh」补为 mf_gilgamesh
- ms_jäger_kunst_i 官方数据缺少 license_id，按牌照「Atlas」补为 mf_atlas
- ms_piof_smoke_generator「误导」频率「X/轮」Foundry 无法解析，改写进说明

## 自动生成的动作按钮

说明块直接转换；正文里的动作来自 `source/fvtt/ext-actions.json`（`node tools/draft-ext-actions.js` 生成草稿，人工核对）。

- mf_ext_oleander traits[0]「致命射杀」→ Quick（ext-actions.json）
- mf_ext_banshee_vine traits[1]「电-心推进」→ Free（ext-actions.json）
- mf_ext_chimera core_system「回收魔爪无人机」→ Quick（ext-actions.json）
- mf_ext_chimera core_system「重新部署魔爪无人机」→ Quick（ext-actions.json）
- mf_ext_habsburg core_system「E-R-桥塔」→ Quick（ext-actions.json）
- mf_ext_saladin_dread 核心被动「双向屏障」→ Reaction（说明块）
- mf_ext_bligh core_system「部署船工无人机」→ Free（ext-actions.json）
- mf_ext_bligh core_system「召回船工无人机」→ Quick（ext-actions.json）
- mf_ext_red_admiral traits[1]「截剑流拔刀术」→ Reaction（ext-actions.json）
- mf_ext_ornithoptera traits[0]「丝之舞」→ Reaction（ext-actions.json）
- mf_ext_ornithoptera core_system「消耗丝线标记」→ Reaction（ext-actions.json）
- mf_ext_salamander core_system「矿渣爆爆」→ 部署物 Deployable（ext-deployables.json）
- mf_ext_stetchkin traits[1]「轨迹计算机」→ Quick（ext-actions.json）
- mf_ext_spectre traits[0]「唯你」→ Reaction（ext-actions.json）
- mf_ext_pharos traits[1]「天空之眼」→ Quick（ext-actions.json）
- mf_ext_sicklewing traits[1]「针眼密探」→ Free（ext-actions.json）
- mf_ext_sicklewing core_system「整合黑猫」→ Quick（ext-actions.json）
- mf_ext_sicklewing core_system「重新部署黑猫」→ Quick（ext-actions.json）
- mf_ext_sicklewing core_system「黑猫干涉」→ Quick Tech（ext-actions.json）
- mf_ext_ifrit core_system「给予同位标记」→ Protocol（ext-actions.json）
- mf_ext_ifrit core_system「消耗同位标记」→ Reaction（ext-actions.json）
- mf_ext_agrippa core_system「召回包骡无人机」→ Quick（ext-actions.json）
- mf_ext_agrippa core_system「重新部署包骡无人机」→ Quick（ext-actions.json）
- mf_ext_agrippa core_system「展开 / 收起弹道板」→ Protocol（ext-actions.json）
- mf_kkca_wondrous_sword traits[1]「冲击吸收」→ Reaction（ext-actions.json）
- mf_kkca_tizona traits[1]「战争领主」→ Reaction（ext-actions.json）
- mf_kkca_rending_sword core_system「皇家卫队发电机（1）」→ Protocol（ext-actions.json）
- mf_kkca_rending_sword core_system「皇家卫队发电机（2）」→ Quick（ext-actions.json）
- mf_piof_basil traits[0]「领班覆写」→ Reaction（ext-actions.json）
- mf_piof_coriander core_system「遮蔽筒仓」→ Reaction（ext-actions.json）
- mf_piof_pepper traits[1]「飞车射击」→ Free（ext-actions.json）
- mf_piof_rosemary traits[0]「碎山者」→ Free（ext-actions.json）
- mf_piof_mint core_system「冷却喷雾」→ Quick（ext-actions.json）
- mf_piof_star_anise core_system「部署建筑项目」→ Quick（ext-actions.json）
- mf_piof_star_anise core_system「藤蔓传送」→ Free（ext-actions.json）
- mf_piof_star_anise core_system「拆除项目」→ Quick（ext-actions.json）
- mf_ch_charioteer traits[2]「先锋观测套组」→ Free（ext-actions.json）
- mf_ch_pesilat core_system「接触入侵」→ Free（ext-actions.json）
- mf_ch_retiarius traits[0]「纳米织网发射器」→ Free（ext-actions.json）
- mf_ch_retiarius core_system「锚点装置」→ 部署物 Deployable（ext-deployables.json）
- mf_ch_pemada traits[0]「反应促动剂」→ Reaction（ext-actions.json）
- mw_ext_comet_hound「猎兔犬巢房」→ Free（ext-actions.json）
- mw_kkca_garrison_lance「锁定长矛」→ Quick（ext-actions.json）
- mw_kkca_garrison_lance「解除锁定」→ Quick（ext-actions.json）
- mw_piof_grim_harvest_scythe「部署镰刀无人机」→ Free（ext-actions.json）
- mw_piof_grim_harvest_scythe「召回镰刀无人机」→ Quick（ext-actions.json）
- mw_piof_furnace_hammer「上泵」→ Quick（ext-actions.json）
- mw_piof_furnace_hammer「停止上泵」→ Free（ext-actions.json）
- mw_ch_tether「锚定信标」→ 部署物 Deployable（ext-deployables.json）
- mw_ch_demons_fang「恶魔之牙」→ Free（ext-actions.json）
- mw_ch_typhoon「台风空爆投射器」→ Free（ext-actions.json）
- mw_ch_model96「切换盾炮数据」→ Protocol（ext-actions.json）
- mw_ch_bull_missile「开启增强追踪」→ Quick（ext-actions.json）
- mw_ch_bull_missile「关闭增强追踪」→ Protocol（ext-actions.json）
- mw_ch_explosive_chain「拉回擒拿目标」→ Free（ext-actions.json）
- mw_ch_explosive_chain「引爆锁链地雷」→ Quick（ext-actions.json）
- mw_ch_blackjack「张弓」→ Quick（ext-actions.json）
- mw_pl_modular_rifle「选定打印数据」→ Free（ext-actions.json）
- ms_ext_curtain_aem「谢幕 AEM」→ Quick（动作标签）
- ms_ext_swordfish_lfcm「矛鱼 LFCM」→ Full（动作标签）
- ms_ext_needle_and_thread「针与线」→ Quick（动作标签）
- ms_ext_unsigned_surrender「插旗坚守」→ Quick（ext-actions.json）
- ms_ext_unsigned_surrender「停止坚守」→ Protocol（ext-actions.json）
- ms_ext_cbnrn_sealing「CBNRN 密封技术」→ Protocol（ext-actions.json）
- ms_ext_gas_grenade_dispenser「瓦斯榴弹抛洒器」→ Quick（ext-actions.json）
- ms_ext_local_sterilization_vent「局部灭菌气口」→ Protocol（动作标签）
- ms_ext_thresher_drone「长尾鲨无人机」→ Quick（ext-actions.json）
- ms_ext_boarding_rail「启动导轨」→ Quick（ext-actions.json）
- ms_ext_boarding_rail「停止导轨」→ Quick（ext-actions.json）
- ms_ext_boarding_rail「进入导轨（由盟友执行）」→ Quick（ext-actions.json）
- ms_ext_sonic_explosives「腹语手雷」→ Quick（ext-actions.json）
- ms_ext_sonic_explosives「女妖地雷」→ 部署物 Mine（ext-deployables.json）
- ms_ext_point_jet_cluster「点弹射流形簇」→ Quick（动作标签）
- ms_ext_judas_exploit「犹大漏洞」→ Free（ext-actions.json）
- ms_ext_iridescent_holoscales「虹彩全息鳞」→ Quick（动作标签）
- ms_ext_ionizing_explosives「偏光榴弹」→ Quick（ext-actions.json）
- ms_ext_ionizing_explosives「放电地雷」→ 部署物 Mine（ext-deployables.json）
- ms_ext_em_induction_welder「电磁感应焊机」→ Quick（动作标签）
- ms_ext_evaporative_cooling_plating「蒸发冷却镀层」→ Reaction（ext-actions.json）
- ms_ext_offering_arrow「祭品电箭」→ Quick（动作标签）
- ms_ext_wodeng_turret_mount「安装 / 拆卸炮塔阵地」→ Quick（ext-actions.json）
- ms_ext_wodeng_turret_mount「炮塔射击（由操作手执行）」→ Full（ext-actions.json）
- ms_ext_wodeng_giant_bag「巨质包」→ Quick（动作标签）
- ms_ext_wodeng_counterfire「反火力套组」→ Reaction（ext-actions.json）
- ms_ext_comet_sabr「SABR 引擎」→ Protocol（ext-actions.json）
- ms_ext_comet_white_star「中继协议」→ Invade（说明块）
- ms_ext_comet_white_star「战术网络回声」→ Invade（说明块）
- ms_ext_ifrit_entangler「篡改」→ Invade（说明块）
- ms_ext_ifrit_entangler「莫比乌斯锚定」→ Invade（说明块）
- ms_ext_agrippa_bridge「重启桥梁系统」→ Full（ext-actions.json）
- ms_ext_agrippa_bridge「可展开桥梁」→ 部署物 Deployable（ext-deployables.json）
- ms_ext_agrippa_tower「部署休克桥塔」→ Quick（ext-actions.json）
- ms_ext_agrippa_tower「调整 / 关闭屏障」→ Quick（ext-actions.json）
- ms_ext_agrippa_tower「休克桥塔」→ 部署物 Deployable（ext-deployables.json）
- ms_ext_agrippa_crane「扶起 / 搬运盟友」→ Quick（ext-actions.json）
- ms_ext_agrippa_crane「收起起重装置」→ Protocol（ext-actions.json）
- ms_ext_agrippa_optimizer「系统优化程序」→ Quick Tech（动作标签）
- ms_kkca_cricket_art_1「蟋蟀印尼术一式」→ Free（ext-actions.json）
- ms_kkca_transdomain_plating「展开跨域镀层」→ Quick（ext-actions.json）
- ms_kkca_transdomain_plating「摧毁镀层抵消攻击」→ Reaction（ext-actions.json）
- ms_kkca_suppression_explosives「抑制榴弹」→ Quick（ext-actions.json）
- ms_kkca_suppression_explosives「剪切地雷」→ 部署物 Mine（ext-deployables.json）
- ms_kkca_pankration_gambit「潘克拉辛弃兵法套组」→ Full（动作标签）
- ms_kkca_bulwark_engine「壁垒引擎」→ Quick（动作标签）
- ms_kkca_rps_chariot_guard「RPS：战车卫士」→ Protocol（动作标签）
- ms_kkca_rps_world_guard「RPS：世界卫士」→ Quick（ext-actions.json）
- ms_kkca_emergency_shunt「应急系统分流」→ Protocol（动作标签）
- ms_piof_overgrowth_explosives「荆棘手雷」→ Quick（ext-actions.json）
- ms_piof_overgrowth_explosives「繁茂地雷」→ 部署物 Mine（ext-deployables.json）
- ms_piof_tt7_snowblind「TT.7 雪盲」→ Full（动作标签）
- ms_piof_carbon_steel_autosaw「加速机械锯」→ Quick（ext-actions.json）
- ms_piof_carbon_steel_autosaw「切割」→ Full（ext-actions.json）
- ms_piof_overgrowth_charges「蔓生手雷」→ Quick（ext-actions.json）
- ms_piof_overgrowth_charges「水蛭地雷」→ 部署物 Mine（ext-deployables.json）
- ms_piof_trap_explosives「流星锤榴弹」→ Quick（ext-actions.json）
- ms_piof_trap_explosives「剃刀地雷」→ 部署物 Mine（ext-deployables.json）
- ms_piof_carrier_clamp「载体夹」→ Quick（动作标签）
- ms_piof_cherenkov_manifold「切伦科夫流形簇」→ Protocol（动作标签）
- ms_piof_cicada_chatter「激活蝉鸣叨叨」→ Protocol（ext-actions.json）
- ms_piof_cicada_chatter「集中噪音」→ Quick（ext-actions.json）
- ms_piof_shock_explosives「过载手雷」→ Quick（ext-actions.json）
- ms_piof_shock_explosives「火花地雷」→ 部署物 Mine（ext-deployables.json）
- ms_piof_bmx_platform「B.M.X.自动打印平台」→ Quick（动作标签）
- ms_piof_plasma_tread「等离子胎面」→ Protocol（动作标签）
- ms_piof_grease_explosives「燃油手雷」→ Quick（ext-actions.json）
- ms_piof_grease_explosives「油膜地雷」→ 部署物 Mine（ext-deployables.json）
- ms_piof_spike_driver「钢钉驱动器」→ Quick（动作标签）
- ms_piof_seismic_explosives「震颤手雷」→ Quick（ext-actions.json）
- ms_piof_seismic_explosives「里氏地雷」→ 部署物 Mine（ext-deployables.json）
- ms_piof_frost_explosives「冰川手雷」→ Quick（ext-actions.json）
- ms_piof_frost_explosives「暴雪地雷」→ 部署物 Mine（ext-deployables.json）
- ms_piof_frost_explosives「冰川冰块」→ 部署物 Deployable（ext-deployables.json）
- ms_piof_springlock_seeder「弹簧锁播种机」→ Quick（ext-actions.json）
- ms_piof_avalanche_charge「雪崩冲锋」→ Protocol（动作标签）
- ms_piof_amphora_drone「双耳瓶无人机」→ Quick（ext-actions.json）
- ms_piof_resupply_explosives「白浴手雷」→ Quick（ext-actions.json）
- ms_piof_resupply_explosives「补给地雷」→ 部署物 Mine（ext-deployables.json）
- ms_piof_ceramic_coating「陶制外层涂料」→ Quick Tech（动作标签）
- ms_piof_nano_ceramsite「展开纳米陶粒场」→ Quick（ext-actions.json）
- ms_piof_nano_ceramsite「停止纳米陶粒场」→ Free（ext-actions.json）
- ms_piof_nano_ceramsite「陶粒墙体」→ 部署物 Deployable（ext-deployables.json）
- ms_ext_demolitions_toolkit「引爆远程地雷」→ Quick（ext-actions.json）
- ms_ch_submunitions「子母弹发射器」→ Free（动作标签）
- ms_ch_geometry「可变几何机体」→ Protocol（动作标签）
- ms_ch_reactive_armor「爆破/反应装甲（ERA）分层」→ Full（ext-actions.json）
- ms_ch_spider_bombs「哨兵手雷」→ Quick（ext-actions.json）
- ms_ch_spider_bombs「移动蜘蛛地雷」→ Protocol（ext-actions.json）
- ms_ch_spider_bombs「蜘蛛地雷」→ 部署物 Mine（ext-deployables.json）
- ms_ch_saboteur「部署并骑乘」→ Quick（ext-actions.json）
- ms_ch_saboteur「执行骑乘选项」→ Free（ext-actions.json）
- ms_ch_saboteur「召回 / 更换目标」→ Quick（ext-actions.json）
- ms_ch_saboteur「破坏者无人机」→ 部署物 Drone（ext-deployables.json）
- ms_ch_cascade_collapse「级联雪崩模块」→ Protocol（动作标签）
- ms_ch_shadow_fist「孤立编码」→ Invade（说明块）
- ms_ch_shadow_fist「静滞腔室」→ Invade（说明块）
- ms_ch_falling_star「落星模块」→ Quick（动作标签）
- ms_ch_serpent_fang「不确定性陷阱」→ Invade（说明块）
- ms_ch_serpent_fang「阈限级联」→ Invade（说明块）
- ms_ch_shatter_palm「释放」→ Invade（说明块）
- ms_ch_shatter_palm「内伤」→ Invade（说明块）
- ms_ch_sling_bombs「流星锤手雷」→ Quick（ext-actions.json）
- ms_ch_sling_bombs「跳线地雷」→ 部署物 Mine（ext-deployables.json）
- ms_ch_seismic_pulse「激活脉冲场」→ Protocol（ext-actions.json）
- ms_ch_seismic_pulse「震碎地形」→ Quick（ext-actions.json）
- ms_ch_shield_array「无人机格挡」→ Reaction（说明块）
- ms_ch_shield_array「盾牌阵列无人机」→ 部署物 Drone（ext-deployables.json）
- ms_ch_arcturus「阿尔忒弥斯协定」→ Protocol（说明块）
- ms_ch_holo_bombs「魔影手雷」→ Quick（ext-actions.json）
- ms_ch_holo_bombs「全息诱饵」→ 部署物 Mine（ext-deployables.json）
- ms_ch_nightjar「部署夜莺无人机」→ Quick（ext-actions.json）
- ms_ch_nightjar「移动夜莺无人机」→ Quick（ext-actions.json）
- ms_ch_nightjar「夜莺无人机」→ 部署物 Drone（ext-deployables.json）
- ms_ch_tactical_shifter「部署传送信标」→ Quick（ext-actions.json）
- ms_ch_tactical_shifter「传送至信标」→ Free（ext-actions.json）
- ms_ch_echo_mirage「回声斗篷」→ Protocol（ext-actions.json）
- ms_pl_disgust_reflex「贱民毒株」→ Invade（说明块）
- ms_pl_disgust_reflex「//没中/_乐了」→ Invade（说明块）
- ms_pl_scan_bombs「脉冲手雷」→ Quick（ext-actions.json）
- ms_pl_scan_bombs「回声地雷」→ 部署物 Mine（ext-deployables.json）
- ms_exo_card_counter_omex「算牌_V7.7.7_最终.OMEX」→ Protocol（动作标签）
- wm_ext_seek_devour_canister「发射空爆病毒罐」→ Quick（ext-actions.json）
- cb_ext_enhanced_system_upgrade「增强系统升级」→ Free（ext-actions.json）
- cb_ext_quality_logistics「高品质后勤」→ Quick（ext-actions.json）
- cb_kkca_signature_move「招牌动作」→ Free（ext-actions.json）
- t_ext_blade_dancer ranks[2]「苦行僧步调」→ Free（ext-actions.json）
- t_ext_blade_dancer ranks[2]「连锁反击」→ Free（ext-actions.json）
- t_ext_crusher ranks[2]「全力一击」→ Free（ext-actions.json）
- t_ext_scavenger ranks[1]「使用回收武器攻击」→ Free（ext-actions.json）
- t_ext_bricklayer ranks[2]「步步为营」→ Protocol（ext-actions.json）
- t_ext_razorman ranks[0]「神经连接」→ Free（ext-actions.json）
- t_ext_razorman ranks[2]「全脑同步」→ Free（ext-actions.json）
- wm_pl_underslung → 附带武器「下挂式冲击器（附带武器）」（mw_pl_underslung_data）

## 覆盖的官方条目

| 类别 | 车卡器 id | 官方 id | 补充书 | 中文名 | 官方名 |
|---|---|---|---|---|---|
| frames | mf_ext_chomolungma | mf_chomolungma | osr | 珠穆朗玛 | Chomolungma |
| frames | mf_ext_sagarmatha | mf_sagarmatha | wallflower | 萨加玛塔 | Sagarmatha |
| frames | mf_ext_empakaai | mf_Empakaai_alt_blackbeard | ssmr | 因帕卡伊 | Empakaai |
| frames | mf_ext_taraxacum | mf_lancaster_alt_taraxacum | sotw | 蒲公英 | Taraxacum |
| frames | mf_ext_stortebeker | mf_störtebeker | dustgrave | 施托特贝克 | Störtebeker |
| frames | mf_ext_orchis | mf_black_witch_alt_orchidea | ktb | 红门兰 | Orchis |
| frames | mf_ext_amber_phantom | mf_amber_phantom | ows | 晶眼蝶 | Amber Phantom |
| frames | mf_ext_viceroy | mf_micro_monarch | dustgrave | 总督蝶 | Viceroy |
| frames | mf_ext_swallowtail_ranger | mf_swallowtail_alt_swallowtail_ranger_variant | wallflower | 游骑兵 | Swallowtail (Ranger Variant) |
| frames | mf_ext_hecatoncheires | mf_balor_alt_hecatoncheires | sotw | 百臂巨人 | Hecatoncheires |
| frames | mf_ext_lycan | mf_lycan | ows | 狼人 | Lycan |
| frames | mf_ext_calendula | mf_minotaur_alt_wraith | ktb | 金盏花 | Calendula |
| frames | mf_ext_worldkiller | mf_genghis_alt_worldkiller_genghis_mk_i | wallflower | 成吉思 MK1「行星杀手」 | “Worldkiller” Genghis Mk I |
| frames | mf_ext_kutuzov | mf_kutuzov | ows | 库图佐夫 | Kutuzov |
| frames | mf_ext_tagetes | mf_sherman_alt_tagetes | sotw | 万寿菊 | Tagetes |
| frames | mf_ext_enkidu | mf_tokugawa_alt_enkidu | wallflower | 恩奇都 | Enkidu |
| frames | mf_ext_gilgamesh | mf_gilgamesh | ows | 吉尔伽美什 | Gilgamesh |
| frames | mf_ext_kidd | mf_kidd | wallflower | 基德 | Kidd |
| frames | mf_ext_white_witch | mf_white_witch | ktb | 白巫蛾 | White Witch |
| frames | mf_ext_emperor | mf_emperor | ktb | 帝王蝶 | Emperor |
| frames | mf_ext_atlas | mf_atlas | long-rim | 阿特拉斯蛾 | Atlas |
| frames | mf_ext_caliban | mf_caliban | long-rim | 卡利班 | Caliban |
| frames | mf_ext_kobold | mf_kobold | long-rim | 狗头人 | Kobold |
| frames | mf_ext_lich | mf_lich | long-rim | 巫妖 | Lich |
| frames | mf_ext_sunzi | mf_sunzi | long-rim | 孙子 | Sunzi |
| frames | mf_ext_zheng | mf_zheng | long-rim | 郑 | Zheng |
| weapons | mw_ext_colossus_pyroclaw | mw_empakaai_alt_blackbeard_integrated | ssmr | “巨像”超温爪 | Colossus Termo-Unguis |
| weapons | mw_ext_plasma_talons | mw_tokugawa_alt_enkidu_integrated | wallflower | 等离子爪 | Plasma Talons |
| weapons | mw_ext_shock_claws | mw_integrated_shock_claws | ows | 电震利爪 | Shock Claws |
| weapons | mw_ext_legionnaire_rifle | mw_legionnaire_battle_rifle | ows | “军团战士”战斗步枪 | Legionnaire Battle Rifle |
| weapons | mw_ext_superheated_blade | mw_superthermal_blade | ows | 超热能剑 | Superthermal Blade |
| weapons | mw_ext_legion_hive | mw_legion_nexus | ows | 军团巢房 | Legion Nexus |
| weapons | mw_ext_black_spot | mw_blackspot_targeting_laser | wallflower | “黑券”目标性辐射枪 | Blackspot Targeting Laser |
| weapons | mw_ext_tempest_charged_blade | mw_tempest_charged_blade | dustgrave | “暴风”充能刃 | Tempest Charged Blade |
| weapons | mw_ext_hurricane_cluster_projector | mw_hurricane_cluster_projector | dustgrave | “飓风”集群投射器 | Hurricane Cluster Projector |
| weapons | mw_ext_ferrofluid_lance | mw_ferrofluid_lance | ktb | 铁磁流长枪 | Ferrofluid Lance |
| weapons | mw_ext_reversal_loop | mw_retort_loop | ktb | 骏逆回环 | Retort Loop |
| weapons | mw_ext_marathon_arc_bow | mw_emperor_integrated | ktb | 马拉松弧弓 | Marathon Arc Bow |
| weapons | mw_ext_arrow_nexus | mw_bolt_nexus | ktb | 电箭巢房 | Bolt Nexus |
| weapons | mw_ext_kral_rifle | mw_kraul_rifle | long-rim | 克拉尔步枪 | Kraul Rifle |
| weapons | mw_ext_terashima_blade | mw_terashima_blade | long-rim | 寺岛之刃 | Terashima Blade |
| weapons | mw_ext_hhs075_flayer | mw_caliban_integrated | long-rim | HHS-075「剥皮者」霰弹枪 | HHS-075 “Flayer” Shotgun |
| weapons | mw_ext_hammer_urpl | mw_hammer_u_rpl | long-rim | 锤式 U-RPL | Hammer U-RPL |
| weapons | mw_ext_hhs155_cannibal | mw_hhs_155_cannibal | long-rim | HHS-155「食人族」 | HHS-155 CANNIBAL |
| weapons | mw_ext_fusion_rifle | mw_fusion_rifle | long-rim | 融核步枪 | Fusion Rifle |
| weapons | mw_ext_slag_cannon | mw_slag_cannon | long-rim | 熔渣炮 | Slag Cannon |
| weapons | mw_ext_liberator | mw_unraveler | long-rim | 解脱者 | Unraveler |
| weapons | mw_ext_warp_rifle | mw_warp_rifle | long-rim | 扭曲步枪 | Warp Rifle |
| weapons | mw_ext_tiger_hunter_gauntlets | mw_xiaoli_combat_sheathe | long-rim | “猎虎”格斗臂套 | Tiger-Hunter Combat Sheathe |
| weapons | mw_ext_dd288 | mw_d_d_288 | long-rim | D/D288 | D/D 288 |
| weapons | mw_exo_plasma_maul | mw_exo_plasma_maul | wallflower | 等离子撞槌 | Plasma Maul |
| weapons | mw_exo_sting_heavy_anti_armor_rifle | mw_exo_sting_heavy_anti_armor_rifle | wallflower | “蛰叮”重型反装甲步枪 | “Sting” Heavy Anti-Armor Rifle |
| weapons | mw_exo_steelpunch_heavy_needlebeam | mw_exo_steelpunch_heavy_needlebeam | wallflower | “钢拳”重型针束 | “Steelpunch” Heavy Needlebeam |
| weapons | mw_exo_brood_siblings_molt | mw_exo_brood_siblings_molt | wallflower | 母巢同胞的脱落物 | Brood-Sibling’s Molt |
| weapons | mw_brutus_wrecker | mw_brutus_wrecker | dustgrave | 布鲁图斯破坏者 | Brutus’s Wrecker |
| weapons | mw_brutus_shield | mw_brutus_shield | dustgrave | 布鲁图斯之盾 | Brutus’s Shield |
| weapons | mw_blast_pick | mw_blast_pick | dustgrave | 爆破镐 | Blast Pick |
| weapons | mw_shock_baton | mw_shock_baton | dustgrave | 电击棍 | Shock Baton |
| weapons | mw_reaper_assault_cannon | mw_reaper_assault_cannon | dustgrave | “死神”突击加农炮 | Reaper Assault Cannon |
| weapons | mw_xc_br_battle_rifle | mw_xc_br_battle_rifle | osr | XC-BR 战斗步枪 | XC-BR Battle Rifle |
| weapons | mw_xc_dpm_predator_nexus | mw_xc_dpm_predator_nexus | osr | XC-DPM 掠食者巢房 | XC-DPM Predator Nexus |
| weapons | mw_shrapnel_cannon | mw_shrapnel_cannon | ows | 霰弹加农炮 | Shrapnel Cannon |
| weapons | mw_electrohydraulic_claw | mw_electrohydraulic_claw | ows | 电液爪 | Electrohydraulic Claw |
| weapons | mw_fusion_torch | mw_fusion_torch | ows | 聚变火炬 | Fusion Torch |
| systems | ms_spaceborn_1 | ms_spaceborn_1 | long-rim | 太空民 EVA | Spaceborn EVA |
| systems | ms_ext_unstable_nhp | ms_iconoclast | dustgrave | 不稳定 NHP | Unstable NHP |
| systems | ms_ext_emergency_repair_module | ms_emergency_repair_module | ows | 紧急维修模块 | Emergency Repair Module |
| systems | ms_ext_multirole_drone | ms_utility_drone | ows | 多功能无人机 | Utility Drone |
| systems | ms_ext_spear_charges | ms_spear_charges | ows | 矛式炸药 | SPEAR Charges |
| systems | ms_ext_human_error | ms_pebcac | wallflower | 人因故障 | PEBCAC |
| systems | ms_ext_fabi | ms_field_approved_brass_ignorant_modifications | wallflower | 临场全武适配傻瓜式改造（FABI） | Field-Approved, Brass Ignorant Modifications |
| systems | ms_ext_universal_plate | ms_omnibus_plate | wallflower | 万用基板 | Omnibus Plate |
| systems | ms_ext_forge_ii | ms_forge_2_subaltern_squad | wallflower | “锻炉二型”副官班组 | FORGE-2 Subaltern Squad |
| systems | ms_ext_chimney_cold_source | ms_smokestack_heatsink | wallflower | “烟囱”冷源 | SMOKESTACK Heat Sink |
| systems | ms_ext_redundant_armament | ms_armament_redundancy | dustgrave | 武备冗余 | Armament Redundancy |
| systems | ms_ext_spike_spiral | ms_pinning_spire | ktb | 钉刺螺旋 | Pinning Spire |
| systems | ms_ext_empathic_shield | ms_sympathetic_shield | ktb | 共感护盾 | Sympathetic Shield |
| systems | ms_ext_camus_edge | ms_camuss_razor | ktb | 加缪之锋 | Camus’s Razor |
| systems | ms_ext_ferro_spike_wall | ms_ferrospike_barrier | ktb | 铁磁钉壁 | Ferrospike Barrier |
| systems | ms_ext_wide_dominion | ms_dominions_breadth | ktb | 广域支配 | Dominion's Breadth |
| systems | ms_ext_emperors_eye | ms_the_imperial_eye | ktb | 帝王之眼 | The Imperial Eye |
| systems | ms_ext_book_of_kings | ms_shahnameh | ktb | 列王记 | Shahnameh |
| systems | ms_ext_proof_of_syzygy | ms_ayah_of_the_syzygy | ktb | 朔望之证 | Āyah of the Syzygy |
| systems | ms_ext_sovereign_gait | ms_the_walk_of_kings | ktb | 君王步态 | The Walk of Kings |
| systems | ms_ext_multistage_mobility | ms_multi_gear_maneuver_system | long-rim | 多档机动系统 | Multi-Gear Maneuver System |
| systems | ms_ext_jager_kunst_1 | ms_jäger_kunst_i | long-rim | 猎人之艺，一式 | Jäger Kunst I |
| systems | ms_ext_ricochet_blade | ms_ricochet_blades | long-rim | 弹跳利刃 | Ricochet Blades |
| systems | ms_ext_jager_kunst_2 | ms_jäger_kunst_ii | long-rim | 猎人之艺，二式 | Jäger Kunst II |
| systems | ms_ext_hardpoint_reinforcement | ms_hardpoint_reinforcement | long-rim | 硬点加固 | Hardpoint Reinforcement |
| systems | ms_ext_spike_charges | ms_spike_charges | long-rim | 钉刺充能 | Spike Charges |
| systems | ms_ext_rmj_nozzles | ms_rapid_maneuver_jets | long-rim | 高速机动喷口 | Rapid Maneuver Jets |
| systems | ms_ext_furnace_clamp | ms_forge_clamps | long-rim | 熔炉钳夹 | Forge Clamps |
| systems | ms_ext_seismic_ripper | ms_seismic_pulse | long-rim | 震荡开膛手 | Seismic Ripper |
| systems | ms_ext_immolate | ms_immolate | long-rim | 献祭 | IMMOLATE |
| systems | ms_ext_purge_code | ms_purifying_code | long-rim | 净化代码 | Purifying Code |
| systems | ms_ext_wandering_nightmare | ms_tear_firmament | long-rim | 彷徨梦魇 | Wandering Nightmare |
| systems | ms_ext_antilinear_time | ms_rewrite | long-rim | 反线性时间 | Antilinear Time |
| systems | ms_ext_anachronism | ms_unhinge_chronoflow | long-rim | 错乱年代表 | Unhinge Chronology |
| systems | ms_ext_dilemmas_nhp | ms_didymos_class_nhp | long-rim | 狄律摩斯级 NHP | DIDYMOS-Class NHP |
| systems | ms_ext_reprieve | ms_stay_of_execution | long-rim | 死缓 | Stay of Execution |
| systems | ms_ext_accelerate | ms_accelerate | long-rim | 加速 | Accelerate |
| systems | ms_ext_blink_charges | ms_blink_charges | long-rim | 霎间炸药 | Blink Charges |
| systems | ms_ext_blink_tunneler | ms_blinkspace_tunneler | long-rim | 霎间隧道器 | Blinkspace Tunneler |
| systems | ms_ext_final_secret | ms_unravel | long-rim | 终决机密 | Final Secret |
| systems | ms_ext_reality_breach | ms_distort | long-rim | 现世缺口 | Realspace Breach |
| systems | ms_ext_power_assembly_1 | ms_total_strength_suite_i | long-rim | 力量总成套组 I | Total Strength Suite I |
| systems | ms_ext_power_assembly_2 | ms_total_strength_suite_ii | long-rim | 力量总成套组 II | Total Strength Suite II |
| systems | ms_ext_power_assembly_3 | ms_total_strength_suite_iii | long-rim | 力量总成套组 III | Total Strength Suite III |
| systems | ms_exo_snapdragon_launcher | ms_exo_snapdragon_launcher | wallflower | 骁龙反底盘导弹发射装置 | Snapdragon Anti-Chassis Guided Missile Launcher |
| systems | ms_exo_cynosure | ms_exo_cynosure | wallflower | 万众瞩目 | Cynosure |
| systems | ms_exo_opportunity | ms_exo_opportunity | wallflower | 机不可失 | Opportunity |
| systems | ms_exo_markeys_fusebox | ms_exo_markeys_fusebox | wallflower | 马基的熔断器 | Markey’s Fusebox |
| systems | ms_exo_carapace_cladding | ms_exo_carapace_cladding | wallflower | 甲壳包层 | Carapace Cladding |
| systems | ms_exo_fragment_beggar_one | ms_exo_fragment_beggar_one | wallflower | 乞丐一号的碎片 | Fragment of Beggar One |
| systems | ms_cockpit_integrated_stim_pump | ms_cockpit_integrated_stim_pump | dustgrave | 驾驶舱集成刺激泵 | Cockpit-Integrated Stim Pump |
| systems | ms_mesmertrance_dampener | ms_mesmertrance_dampener | dustgrave | 梅斯默迷幻阻尼器 | MesmerTrance Dampener |
| systems | ms_adjutant_class_compcon | ms_adjutant_class_compcon | osr | “助理级”伙伴/礼宾单元 | ADJUTANT-Class Comp/Con |
| systems | ms_pattern_c_advanced_charges | ms_pattern_c_advanced_charges | osr | C 型智能弹 | Pattern-C Advanced Charges |
| systems | ms_miniaturized_linac_coherent_beam_cannon | ms_miniaturized_linac_coherent_beam_cannon | osr | 小型直线加速相干束流炮 | Miniaturized LinAc Coherent Beam Cannon |
| systems | ms_quickfoam_charges | ms_quickfoam_charges | ows | 快凝泡沫炸药 | Quickfoam Charges |
| systems | ms_champions_favor | ms_champions_favor | sotw | 冠军之恩典 | Champion's Favor |
| systems | ms_entangled_co-consciousness_rig | ms_entangled_co-consciousness_rig | sotw | 纠缠共感中控 | Entangled Co-Consciousness Rig |
| systems | ms_exo_kinesthetic_suit_upgrade | ms_exo_kinesthetic_suit_upgrade | ssmr | 动觉套组升级 | Kinesthetic Suit Upgrade |
| systems | ms_exo_emi_theater | ms_exo_emi_theater | ssmr | 百代战场 | Emi Theater |
| systems | ms_exo_upgraded_network_array | ms_exo_upgraded_network_array | ssmr | 升级网络阵列 | Upgraded Network Array |
| systems | ms_exo_mist_feathers | ms_exo_mist_feathers | ssmr | 雾羽 | Mist Feathers |
| mods | wm_ext_hypermass_mod | wm_supermassive_mod | long-rim | 超巨质量模块 | Supermassive Mod |
| mods | wm_ext_thermal_shroud | wm_molten_wreathe | long-rim | 热熔缭绕 | Molten Wreathe |
| mods | mw_bounder_class_comp_con | mw_bounder_class_comp_con | ows | “莽汉”级伙伴/礼宾单元 | BOUNDER-Class Comp/Con |
| core_bonuses | cb_ext_superheavy_mounting | cb_superheavy_mounting | dustgrave | 超重挂载 | Superheavy Mounting |
| talents | t_ext_field_analyst | t_field_analyst | dustgrave | 战场分析师 | Field Analyst |
| talents | t_ext_prospector | t_prospector | dustgrave | 探勘者 | Prospector |
| talents | t_ext_iconoclast | t_iconoclast | dustgrave | 偶像破坏者 | Iconoclast |
| talents | t_ext_mind_reader | t_empath | wallflower | 读心者 | Empath |
| talents | t_ext_demolitionist | t_demolitionist | osr | 爆破专家 | Demolitionist |
| talents | t_ext_sysop | t_sysop | osr | 系统管理员 | Sysop |
| talents | t_ext_orator | mf_orator | ssmr | 演说家 | Orator |
| talents | t_ext_household_guard | t_house_guard | ktb | 家族禁卫 | House Guard |
| talents | t_ext_pankrati | t_pankrati | ktb | 潘克拉蒂 | Pankrati |
| talents | t_ext_blackthumb | t_black_thumb | long-rim | 黑拇指 | Black Thumb |
| talents | t_ext_void_native | t_spaceborn | long-rim | 太空民 | Spaceborn |
| pilot_gear | pg_ext_personal_kinetic_barrier | pg_personal_shielding | sotw | 个人动能屏障 | Personal Kinetic Shielding |
| pilot_gear | ms_exo_anti_armor_signature_weapon | ms_exo_anti_armor_signature_weapon | wallflower | 反器材招牌武器 | Anti-Armor Signature Weapon |
| pilot_gear | ms_exo_bahadurs_reserve | ms_exo_bahadurs_reserve | wallflower | 巴哈杜尔的矜持（私酿珍藏酒） | Bahadur's Reserve |
| pilot_gear | ms_exo_hercynian_rations | ms_exo_hercynian_rations | wallflower | 海西尼亚军粮 | Hercynian Rations |
| pilot_gear | ms_exo_locus | ms_exo_locus | wallflower | 轨迹 | Locus |
| pilot_gear | ms_exo_light_carapace_armor | ms_exo_light_carapace_armor | wallflower | 轻型甲壳防护服 | Light Carapace Hardsuit |
| pilot_gear | ms_exo_assault_carapace_armor | ms_exo_assault_carapace_armor | wallflower | 突击甲壳防护服 | Assault Carapace Hardsuit |
| pilot_gear | ms_exo_heavy_carapace_armor | ms_exo_heavy_carapace_armor | wallflower | 重型甲壳防护服 | Heavy Carapace Hardsuit |
| pilot_gear | ms_madrigal_boarding_carapace_armor | ms_madrigal_boarding_carapace_armor | dustgrave | “牧歌”登舰外甲 | Madrigal Boarding Carapace |
| pilot_gear | ms_madrigal_precision_rifle | ms_madrigal_precision_rifle | dustgrave | “牧歌”精准步枪 | Madrigal Precision Rifle |
| pilot_gear | ms_madrigal_shoulder_launcher | ms_madrigal_shoulder_launcher | dustgrave | “牧歌”肩部发射器 | Madrigal Shoulder Launcher |
| pilot_gear | ms_madrigal_boarding_shotgun | ms_madrigal_boarding_shotgun | dustgrave | “牧歌”登舰霰弹枪 | Madrigal Boarding Shotgun |
| pilot_gear | ms_madrigal_power_crusher | ms_madrigal_power_crusher | dustgrave | “牧歌”强力粉碎机 | Madrigal Power Crusher |
| pilot_gear | ms_madrigal_railgun | ms_madrigal_railgun | dustgrave | “牧歌”磁轨炮 | Madrigal Railgun |
| pilot_gear | ms_madrigal_disruptor_grenades | ms_madrigal_disruptor_grenades | dustgrave | “牧歌”干扰榴弹 | Madrigal Disruptor Grenade |
| pilot_gear | ms_madrigal_jump_system | ms_madrigal_jump_system | dustgrave | “牧歌”跳跃系统 | Madrigal Jump System |
| pilot_gear | ms_madrigal_thermal_visor | ms_madrigal_thermal_visor | dustgrave | “牧歌”热感面甲 | Madrigal Thermal Visor |
| pilot_gear | ms_madrigal_active_camo | ms_madrigal_active_camo | dustgrave | “牧歌”主动迷彩 | Madrigal Active Camo |
| pilot_gear | ms_madrigal_personal_shield | ms_madrigal_personal_shield | dustgrave | “牧歌”个人护盾 | Madrigal Personal Shield |
| pilot_gear | ms_madrigal_shock_field | ms_madrigal_shock_field | dustgrave | “牧歌”震荡场 | Madrigal Shock Field |
| pilot_gear | pg_monofilament_rapier | pg_monofilament_rapier | sotw | 单丝迅捷剑 | Monofilament Rapier |
| pilot_gear | pg_hardlight_knives | pg_hardlight_knives | sotw | 狼之刃 | The Wolf's Blades |
| pilot_gear | pg_blue_blood | pg_blue_blood | sotw | 潘格洛斯蓝血 | The Blue Blood of Pangloss |
| pilot_gear | pg_Psionic_Piston | pg_Psionic_Piston | ssmr | 灵能阀 | Psionic Piston |
| tags | tg_efficient | tg_efficient | ktb | 高效 | Efficient |

## 官方补充书中未覆盖的条目（导入后仍为英文）

| 类别 | 官方 id | 名称 | 来源 |
|---|---|---|---|
| core_bonuses | cb_order_of_leander | Order of Leander | ows |

## 新增条目

| 类别 | id | 名称 |
|---|---|---|
| frames | mf_ext_nemo | 内莫 |
| frames | mf_ext_nelson_wing | 纳尔逊飞翼型 |
| frames | mf_ext_oleander | 夹竹桃蛾 |
| frames | mf_ext_night_cutter | 切夜蛾 |
| frames | mf_ext_jouken | 柔剑 |
| frames | mf_ext_banshee_vine | 树绳妖 |
| frames | mf_ext_chimera | 奇美拉 |
| frames | mf_ext_habsburg | 哈布斯堡 |
| frames | mf_ext_saladin_dread | 萨拉丁“恐惧刽子手” |
| frames | mf_ext_grant | 格兰特 |
| frames | mf_ext_bligh | 布莱 |
| frames | mf_ext_red_admiral | 赤蛱蝶 |
| frames | mf_ext_ornithoptera | 鸟翼蝶 |
| frames | mf_ext_salamander | 火蜥蜴 |
| frames | mf_ext_mitchell | 米切尔 |
| frames | mf_ext_stetchkin | 史泰钦 |
| frames | mf_ext_spectre | 幽灵 |
| frames | mf_ext_hubble | 哈勃 |
| frames | mf_ext_pharos | 法罗斯 |
| frames | mf_ext_sicklewing | 镰翅蛾 |
| frames | mf_ext_feathered_serpent | 羽蛇 |
| frames | mf_ext_tametomo | 为朝 |
| frames | mf_ext_wodeng | 沃登 |
| frames | mf_ext_comet_moth | 彗尾蛾 |
| frames | mf_ext_ifrit | 伊芙利特 |
| frames | mf_ext_agrippa | 阿格里帕 |
| frames | mf_kkca_emerald_scimitar | 祖母绿弯刀 |
| frames | mf_kkca_wondrous_sword | 妙源剑 |
| frames | mf_kkca_tizona | 提泽纳剑 |
| frames | mf_kkca_rending_sword | 斩裂剑 |
| frames | mf_piof_basil | 罗勒 |
| frames | mf_piof_coriander | 香菜 |
| frames | mf_piof_fennel | 茴香 |
| frames | mf_piof_lemongrass | 香茅 |
| frames | mf_piof_pepper | 胡椒 |
| frames | mf_piof_rosemary | 迷迭香 |
| frames | mf_piof_mint | 薄荷 |
| frames | mf_piof_star_anise | 八角 |
| frames | mf_ch_charioteer | 战车御手 |
| frames | mf_ch_callista | 卡莉丝塔 |
| frames | mf_ch_gajeshura | 加杰修罗 |
| frames | mf_ch_kalalani | 卡拉拉尼 |
| frames | mf_ch_matador | 斗牛士 |
| frames | mf_ch_pesilat | 佩西拉特 |
| frames | mf_ch_retiarius | 网斗士 |
| frames | mf_ch_pemada | 佩马刀者 |
| frames | mf_ch_sagittarius | 射手座 |
| frames | mf_ext_kanggeduo | 康格多 |
| weapons | mw_ext_crew_sword | 船工之剑 |
| weapons | mw_ext_crew_rifle | 船工步枪 |
| weapons | mw_ext_crew_cannon | 船工加农炮 |
| weapons | mw_ext_incendiary_grenade_launcher | 燃烧榴弹发射器 |
| weapons | mw_ext_cluster_bomb_dispenser | 集束炸弹分撒器 |
| weapons | mw_ext_fast_cycle_missile_rack | 快循环导弹支架 |
| weapons | mw_ext_chain_spear | 链矛 |
| weapons | mw_ext_swan_song_lance | “绝唱”归零长矛 |
| weapons | mw_ext_ea17_mortar | EA17 特种有效荷载迫击炮 |
| weapons | mw_ext_wonderland_cannon | “仙境”神经化学加农炮 |
| weapons | mw_ext_torrent_harpoon | “激流”弹道捕鲸叉 |
| weapons | mw_ext_bulkhead_auger | 舱壁螺钻 |
| weapons | mw_ext_screaming_rifle | 尖啸步枪 |
| weapons | mw_ext_half_life_sun_lens | 半衰烈日透镜 |
| weapons | mw_ext_corona_outpouring | 日冕倾泻 |
| weapons | mw_ext_maelstrom_drill_retracted | JV-69“漩涡”钻机，收缩模式 |
| weapons | mw_ext_maelstrom_drill_extended | JV-69“漩涡”钻机，展开模式 |
| weapons | mw_ext_pt3_flare_bow | PT3 耀斑弓 |
| weapons | mw_ext_typhoon_ion_channel | 台风型离子通道 |
| weapons | mw_ext_wodeng_gpmg | “疣猪”GPMG |
| weapons | mw_ext_wodeng_sticky_launcher | 粘滞发射器 |
| weapons | mw_ext_wodeng_mk12 | Mk 12 底盘支援武器 |
| weapons | mw_ext_comet_swarm | 群聚巢房 |
| weapons | mw_ext_comet_archer | 弓兵巢房 |
| weapons | mw_ext_comet_hound | 猎兔犬巢房 |
| weapons | mw_ext_ifrit_slip | 滑移枪 |
| weapons | mw_ext_ifrit_scimitar | 曲刀 |
| weapons | mw_ext_chimera_claw | 魔爪无人机巢房 |
| weapons | mw_ext_agrippa_siege | 警炮战斗霰弹枪 |
| weapons | mw_kkca_samyeli_bow | “萨姆耶利”自动装填反曲弓 |
| weapons | mw_kkca_thunder_barrel | 雷霆炮管 |
| weapons | mw_kkca_chakram_chain | 轮刃锁鞭 |
| weapons | mw_kkca_pulse_shield | 脉冲盾 |
| weapons | mw_kkca_garrison_lance | 卫戍长矛 |
| weapons | mw_kkca_valencia_lance | “巴伦西亚”C 型长枪 |
| weapons | mw_kkca_kinetic_musket | 动能滑膛枪 |
| weapons | mw_kkca_tiger_claw_baton | 虎爪警杖 |
| weapons | mw_kkca_doom_axe | 末日之斧 |
| weapons | mw_kkca_dust_sprayer | 粉尘喷射器 |
| weapons | mw_kkca_blackbird_net | 乌鸫防御网 |
| weapons | mw_kkca_chain_wheel | 链轮 |
| weapons | mw_ext_affinity_edge | 亲和之锋 |
| weapons | mw_piof_scatter_bow | 散射弓 |
| weapons | mw_piof_grim_harvest_scythe | “残酷收割”等离子镰 |
| weapons | mw_piof_micro_mass_driver | 极微质量驱动器 |
| weapons | mw_piof_wildfire_missiles | 野火导弹 |
| weapons | mw_piof_flintlock_pistol | 燧发手枪 |
| weapons | mw_piof_apothecary_rifle | “药剂师”射手步枪 |
| weapons | mw_piof_dazzle | 炫彩 |
| weapons | mw_piof_current_swarm | 电流虫群 |
| weapons | mw_piof_grinder_uzi | “研磨者”战斗 UZI |
| weapons | mw_piof_plasma_caster | 等离子投射器 |
| weapons | mw_piof_furnace_hammer | 火炉之锤 |
| weapons | mw_piof_snap_crusher | 卡扣式挤压采矿钳 |
| weapons | mw_piof_geomorph_wrecking_ball | 地质形态粉碎球 |
| weapons | mw_piof_tt8_alpine_carbine | TT.8“阿尔卑斯之春”卡宾枪 |
| weapons | mw_piof_tt32_ice_lake_nozzle | TT.32“冰湖”冷却剂喷管 |
| weapons | mw_ch_tether | 远程锚定缆电枪 |
| weapons | mw_ch_tiger_claw | 虎爪 |
| weapons | mw_ch_markov_chain | 马克胡特链锯剑 |
| weapons | mw_ch_wolf_fang | 传动化狼牙棒 |
| weapons | mw_ch_demons_fang | 恶魔之牙 |
| weapons | mw_ch_typhoon | 台风空爆投射器 |
| weapons | mw_ch_model17 | 17 型跳帮手枪 |
| weapons | mw_ch_clearing_nexus | 清道夫巢房 |
| weapons | mw_ch_sharovski | 沙罗曼蛇狄火霰弹枪 |
| weapons | mw_ch_model96 | 96 型盾炮 |
| weapons | mw_ch_virus_dagger | 病毒匕首 |
| weapons | mw_ch_bull_missile | 公牛反辐射导弹 |
| weapons | mw_ch_tangle_cannon | 纠结加农炮 |
| weapons | mw_ch_shock_whip | 休克鞭 |
| weapons | mw_ch_explosive_chain | 爆炸锁链 |
| weapons | mw_ch_wandering_blade | “游隼”寻索阔剑 |
| weapons | mw_ch_smart_blade | 智能刀 |
| weapons | mw_ch_blackjack | 黑荚克战斗弓 |
| weapons | mw_ch_cover_missile | 防护罩导弹 |
| weapons | mw_pl_buckler | 弹道臂盾 |
| weapons | mw_pl_valkyrie | 瓦亚维亚导弹 |
| weapons | mw_pl_gorgon_micro | 哥瓦尔丹微型导弹 |
| weapons | mw_pl_garuda | 缇娜玻安导弹 |
| weapons | mw_pl_seeking_launcher | 寻索弹射器 |
| weapons | mw_pl_polaris | “北极星”式多功能镭射枪 |
| weapons | mw_pl_orion | “猎户座”式热射镭射枪 |
| weapons | mw_pl_modular_rifle | 模块化先进战斗步枪 |
| weapons | mw_pl_kinetic_driver | 运动驱动器 |
| weapons | mw_pl_hotwind | 热风冲锋手枪 |
| weapons | mw_pl_heavy_blaster | 重击炮 |
| weapons | mw_pl_plasma_shield | 等离子电浆盾 |
| weapons | mw_pl_heavy_shield | 赫塔卡重型战斗盾 |
| weapons | mw_pl_piof_rivet | 「垦荒者」液压铆钉枪 |
| weapons | mw_pl_piof_drill | TT.5 冲击掘进钻 |
| weapons | mw_pl_kkca_oath | 「誓约」决斗短剑 |
| weapons | mw_pl_kkca_joust | 「比武」重骑枪 |
| weapons | mw_exo_iam_narrowbeam_cannon | 窄光束加农炮 |
| weapons | mw_exo_iam_acr4_changeling | ACR-4“调换儿” |
| weapons | mw_exo_iam_payload_mass_driver | 有效载荷质量驱动器 |
| weapons | mw_exo_iam_re_x1_canticle_dawn | RE-X1“圣诗晨光” |
| weapons | mw_exo_grabber | 抓取器 |
| weapons | mw_exo_hyperkinetic_gauntlet | 超动能手套 |
| weapons | mw_exo_vampire_hunter_blade | 吸血猎人之刃 |
| weapons | mw_exo_id390_balistaria | ID-390 “巴利斯塔利亚”射手步枪 |
| weapons | mw_exo_calamity_beam | 灾厄光束 |
| weapons | mw_exo_id440_obelisk | ID-440“方尖碑”动能中继器 |
| weapons | mw_exo_id730_bastion | ID-730“坚堡”自动霰弹枪 |
| weapons | mw_exo_id820_admonition | ID-820“训诫”紧凑型冲锋枪 |
| weapons | mw_exo_starquake_quad_shotgun | “星震”四管霰弹枪 |
| weapons | mw_exo_triple_point | 三相点 |
| weapons | mw_exo_hand_of_gold | 黄金之手 |
| weapons | mw_exo_hand_of_crimson | 深红之手 |
| weapons | mw_exo_big_iron | 大铁炮 |
| weapons | mw_exo_critter_catcher | 生物捕捉器 |
| weapons | mw_exo_woe_wind | 悲恸之风 |
| weapons | mw_exo_old_faithful | 老伙计 |
| weapons | mw_exo_unidentified_combat_object | 不明战斗对象 |
| weapons | mw_exo_lichburg_rd70 | 里奇堡 RD-70 重型弹头发射器 |
| weapons | mw_exo_trickshot_whitehat_missile | “花式射击”白帽导弹 |
| weapons | mw_exo_django_c66_nexus | “姜戈”C66 松木箱巢房 |
| weapons | mw_exo_al64_bounty_hunter_nexus | AL-64 “赏金猎人”自动巢房 |
| weapons | mw_exo_magna_ferrum | 玛格纳·费鲁姆（定制重型实弹手枪） |
| systems | ms_ext_informant_vald | 告密者 VALD |
| systems | ms_ext_curtain_aem | 谢幕 AEM |
| systems | ms_ext_swordfish_lfcm | 矛鱼 LFCM |
| systems | ms_ext_anti_surveillance | 反网监对策 |
| systems | ms_ext_needle_and_thread | 针与线 |
| systems | ms_ext_fallen_mask | 堕落面具之训 |
| systems | ms_ext_unsigned_surrender | 拒签投降书 |
| systems | ms_ext_cbnrn_sealing | CBNRN 密封技术 |
| systems | ms_ext_gas_grenade_dispenser | 瓦斯榴弹抛洒器 |
| systems | ms_ext_local_sterilization_vent | 局部灭菌气口 |
| systems | ms_ext_bloodhound_sniffer | 寻血猎犬 mk3.3 集群嗅探器 |
| systems | ms_ext_thresher_drone | 长尾鲨无人机 |
| systems | ms_ext_jump_drive | 跃迁驱动器 |
| systems | ms_ext_boarding_rail | 进入导轨 |
| systems | ms_ext_lens_codex | 透镜制造法典 v.08 |
| systems | ms_ext_sonic_explosives | 声波炸药 |
| systems | ms_ext_point_jet_cluster | 点弹射流形簇 |
| systems | ms_ext_insight_proto_mind | “洞察”原型思维体 |
| systems | ms_ext_judas_exploit | 犹大漏洞 |
| systems | ms_ext_obsession_recursion | 痴迷.递归（T） |
| systems | ms_ext_radiant_plume | 辉耀羽流 |
| systems | ms_ext_paladin_defrag | “圣武士”碎片整理子程序 |
| systems | ms_ext_iridescent_holoscales | 虹彩全息鳞 |
| systems | ms_ext_flame_retardant_unit | 阻燃性单元 |
| systems | ms_ext_ionizing_explosives | 电离炸药 |
| systems | ms_ext_em_induction_welder | 电磁感应焊机 |
| systems | ms_ext_evaporative_cooling_plating | 蒸发冷却镀层 |
| systems | ms_ext_offering_arrow | 祭品电箭 |
| systems | ms_ext_wodeng_turret_mount | 炮塔挂载点 |
| systems | ms_ext_wodeng_giant_bag | 巨质包 |
| systems | ms_ext_wodeng_counterfire | 反火力套组 |
| systems | ms_ext_comet_sabr | SABR 引擎 |
| systems | ms_ext_comet_white_star | 白星信号拦截器 |
| systems | ms_ext_comet_ew_ecm | EW/ECM 阵列 |
| systems | ms_ext_ifrit_threader | 空间穿线器 |
| systems | ms_ext_ifrit_entangler | 纠缠约束器 |
| systems | ms_ext_ifrit_superflow | 超储库分流 |
| systems | ms_ext_ifrit_ivan | 伊贝吉级 NHP 流 |
| systems | ms_ext_agrippa_bridge | 桥梁层叠包 |
| systems | ms_ext_agrippa_tower | 休克桥塔 |
| systems | ms_ext_agrippa_crane | 大型起重传动装置 |
| systems | ms_ext_agrippa_optimizer | 系统优化程序 |
| systems | ms_ext_agrippa_parvati | 帕尔瓦蒂级 NHP |
| systems | ms_kkca_cricket_art_1 | 蟋蟀印尼术一式 |
| systems | ms_kkca_cricket_art_2 | 蟋蟀印尼术二式 |
| systems | ms_kkca_trickster_kit | “诡术师”干扰套组 |
| systems | ms_kkca_archer_companion | 步弓手式伙伴礼宾单元 |
| systems | ms_kkca_emergency_laminate | 紧急层板 |
| systems | ms_kkca_transdomain_plating | 跨域镀层 |
| systems | ms_kkca_suppression_explosives | 抑制炸药 |
| systems | ms_kkca_pankration_gambit | 潘克拉辛弃兵法套组 |
| systems | ms_kkca_bulwark_engine | 壁垒引擎 |
| systems | ms_kkca_babieca_mount | “巴比埃卡”马术支架 |
| systems | ms_kkca_rps_fools_guard | RPS：愚人卫士 |
| systems | ms_kkca_rps_chariot_guard | RPS：战车卫士 |
| systems | ms_kkca_rps_world_guard | RPS：世界卫士 |
| systems | ms_kkca_valkyrie_weave | 英灵织物 |
| systems | ms_kkca_emergency_shunt | 应急系统分流 |
| systems | ms_kkca_aurora_aegis | 极光/神盾记忆装甲 |
| systems | ms_piof_overgrowth_explosives | 繁茂炸药 |
| systems | ms_piof_tt7_snowblind | TT.7 雪盲 |
| systems | ms_piof_greenbath_kit | “治愈之手”绿浴套组 |
| systems | ms_piof_carbon_steel_autosaw | 碳钢自动机械锯 |
| systems | ms_piof_ghillie_cloak | 吉利斗篷 |
| systems | ms_piof_overgrowth_charges | 蔓生炸药 |
| systems | ms_piof_smoke_generator | 烟雾发生器 |
| systems | ms_piof_trap_explosives | 陷阱炸药 |
| systems | ms_piof_tt6_strongman | TT.6“猛男”支援无人机 |
| systems | ms_piof_viper_drone | 毒蛇无人机 |
| systems | ms_piof_parvati_nhp | 帕尔瓦蒂级 NHP |
| systems | ms_piof_carrier_clamp | 载体夹 |
| systems | ms_piof_cherenkov_manifold | 切伦科夫流形簇 |
| systems | ms_piof_cicada_chatter | 蝉鸣叨叨 |
| systems | ms_piof_shock_explosives | 电击炸药 |
| systems | ms_piof_bmx_platform | B.M.X.自动打印平台 |
| systems | ms_piof_plasma_tread | 等离子胎面 |
| systems | ms_piof_grease_explosives | 油脂炸药 |
| systems | ms_piof_mercury_nhp | 墨丘利级 NHP |
| systems | ms_piof_all_terrain_muscle | 全地形合成肌 |
| systems | ms_piof_spike_driver | 钢钉驱动器 |
| systems | ms_piof_seismic_explosives | 地震炸药 |
| systems | ms_piof_frost_explosives | 霜冻炸药 |
| systems | ms_piof_springlock_seeder | 弹簧锁播种机 |
| systems | ms_piof_avalanche_charge | 雪崩冲锋 |
| systems | ms_piof_skadi_nhp | 斯卡蒂级 NHP |
| systems | ms_piof_cargo_walker | 货物步行者 |
| systems | ms_piof_damping_pump_alloy | 阻尼泵合金 |
| systems | ms_piof_amphora_drone | 双耳瓶无人机 |
| systems | ms_piof_resupply_explosives | 仓补炸药 |
| systems | ms_piof_ceramic_coating | 陶制外层涂料 |
| systems | ms_piof_nano_ceramsite | 纳米级陶粒载体 |
| systems | ms_ext_demolitions_toolkit | 爆破者工具箱 |
| systems | ms_ch_submunitions | 子母弹发射器 |
| systems | ms_ch_skates | 滑轮 |
| systems | ms_ch_fold_carbine | 可部署侦察卡宾枪 |
| systems | ms_ch_geometry | 可变几何机体 |
| systems | ms_ch_hound | “猎犬级”伙伴礼宾单元 |
| systems | ms_ch_reactive_armor | 爆破/反应装甲（ERA）分层 |
| systems | ms_ch_repair_pipeline | 修复型粘剂管道 |
| systems | ms_ch_ogun | 奥贡级 NHP |
| systems | ms_ch_spider_bombs | 蜘蛛炸弹 |
| systems | ms_ch_saboteur | 破坏者无人机 |
| systems | ms_ch_ecm | ECM 发射器 |
| systems | ms_ch_flytrap | “捕蝇夹”反侵入追踪器 v.2.3 |
| systems | ms_ch_thorn | “尖竹钉”反侵入荆棘 v.1.6 |
| systems | ms_ch_cascade_collapse | 级联雪崩模块 |
| systems | ms_ch_shadow_fist | //影拳 |
| systems | ms_ch_falling_star | 落星模块 |
| systems | ms_ch_serpent_fang | //蛇 牙击 |
| systems | ms_ch_swallow | 浸吞模块 |
| systems | ms_ch_shatter_palm | //碎心 v.5.掌 |
| systems | ms_ch_sling_bombs | 弹石炸弹 |
| systems | ms_ch_seismic_pulse | 地震脉冲场发生器 |
| systems | ms_ch_shield_array | 盾牌阵列无人机 |
| systems | ms_ch_evasive_array | 规避游标阵列 |
| systems | ms_ch_arcturus | 阿尔忒弥斯级 NHP |
| systems | ms_ch_holo_bombs | 全息炸弹 |
| systems | ms_ch_adaptive_coating | 视合适应性涂装 |
| systems | ms_ch_nightjar | 夜莺无人机 |
| systems | ms_ch_tactical_shifter | 战术转移器 |
| systems | ms_ch_echo_mirage | 回声斗篷 |
| systems | ms_pl_sentry_drone | 哨兵无人机 |
| systems | ms_pl_active_defense | 主动防御系统 |
| systems | ms_pl_fcs_relay | FCS 战术网络中继 |
| systems | ms_pl_mitra | 密特拉级 NHP |
| systems | ms_pl_atg_bombs | ATG 精确炸弹 |
| systems | ms_pl_coolwind | “凉风”温控器 |
| systems | ms_pl_hsc | HSC 电镀 |
| systems | ms_pl_tazo_worm | 塔佐蠕虫 |
| systems | ms_pl_disgust_reflex | 厌恶/反射 |
| systems | ms_pl_scan_bombs | 扫描炸弹 |
| systems | ms_pl_self_bridge | 自我意识桥接 |
| systems | ms_pl_ontological_pulse | 本体论超空间战术脉冲 |
| systems | ms_pl_gravity_vane | 重力风向标 |
| systems | ms_pl_tactical_belt | 战术带 |
| systems | ms_pl_weapon_pod | 武器舱 |
| systems | ms_pl_piof_workbench | 「拓荒工位」野外作业台 |
| systems | ms_pl_piof_tunnel | 「矿道」掘进推进器 |
| systems | ms_pl_piof_terraform | 地貌重塑阵列 |
| systems | ms_pl_piof_weather | 天候塔 |
| systems | ms_pl_kkca_banner | 「家徽」纹章旗 |
| systems | ms_pl_kkca_challenge | 「宣战」决斗协议 |
| systems | ms_pl_kkca_guard | 「代誓」守护铠 |
| systems | ms_pl_kkca_triumph | 「凯旋」号角 |
| systems | ms_exo_cp_ordnance_sling | 弹药吊索 |
| systems | ms_exo_cp_damiens_special | 达米安的提神饮料 |
| systems | ms_exo_cp_unstable_ordnance | 不稳定炸药 |
| systems | ms_exo_suldan_alaska_nhp | 阿拉斯卡级 NHP |
| systems | ms_exo_iam_inertial_guidance_kit | 惯性制导套件 |
| systems | ms_exo_iam_supply_cache_beacon | 补给储存信标 |
| systems | ms_exo_iam_bounty_uplink | 赏金系统上行链路 |
| systems | ms_exo_iam_iphigenia_shard | 伊菲革涅亚碎片 |
| systems | ms_exo_tp_articulated_stripper | 多关节剥离器 |
| systems | ms_exo_tp_hecate_nhp | 赫卡忒级 NHP |
| systems | ms_exo_leg_marduk_nhp | 马尔杜克级 NHP |
| systems | ms_exo_leg_inanna_nhp | 伊南娜级 NHP |
| systems | ms_exo_leg_ereshkigal_nhp | 埃列什基伽勒级 NHP |
| systems | ms_exo_leg_nergal_nhp | 涅伽尔级 NHP |
| systems | ms_exo_echo_pulse_scanner | 回升脉冲矿物扫描仪 |
| systems | ms_exo_card_counter_omex | 算牌_V7.7.7_最终.OMEX |
| systems | ms_exo_puccini_code | “普契尼”紊乱编码 V.1.9.10 |
| systems | ms_exo_giddyu9_r1d3r | G1DDYU9_R1D3R.特洛伊 |
| systems | ms_exo_tem_static_charges | T.E.M. 静电炸药 |
| systems | ms_exo_firebison_leather_paneling | 火野牛皮革嵌板 |
| mods | wm_ext_seek_devour_canister | 寻索/吞噬密罐弹 |
| mods | wm_piof_fragmentation_rounds | 分裂弹 |
| mods | wm_ch_weapon_hardening | 武器硬化 |
| mods | wm_ch_interference | 扰频弹 |
| mods | wm_ch_adaptive_weight | 自适应重量 |
| mods | wm_pl_underslung | 下挂式冲击器 |
| mods | wm_pl_optimized | 最优化工程 |
| mods | wm_exo_tp_bootleg_uncle | “老爹级”伙伴/礼宾单元（山寨版） |
| mods | wm_exo_bronco_hook | 烈马钩 |
| mods | wm_exo_supercool_mod | 超冷模块 |
| mods | wm_exo_icebreaker_mod | 冰破模块 |
| core_bonuses | cb_ext_enhanced_system_upgrade | 增强系统升级 |
| core_bonuses | cb_ext_quality_logistics | 高品质后勤 |
| core_bonuses | cb_ext_kanggeduo_chassis | 康格多底盘 |
| core_bonuses | cb_ch_environment | 全环境适应 |
| core_bonuses | cb_ch_extinguisher | 自动灭火器 |
| core_bonuses | cb_ch_pressure | 紧急泄压板 |
| core_bonuses | cb_ch_harness | 冲撞条 |
| core_bonuses | cb_ch_reactor | 紧急反应堆覆盖 |
| core_bonuses | cb_ch_overclock | 超频调用接口 |
| core_bonuses | cb_kkca_custom_armament | 定制军备 |
| core_bonuses | cb_kkca_oath_of_excellence | 卓越誓言 |
| core_bonuses | cb_kkca_private_tutor | 私人家教 |
| core_bonuses | cb_kkca_signature_move | 招牌动作 |
| core_bonuses | cb_kkca_tournament_hardening | 锦标赛强化 |
| core_bonuses | cb_piof_built_to_last | 持久耐用 |
| core_bonuses | cb_piof_curveball | “曲线球”臂部调谐 |
| core_bonuses | cb_piof_survey_hardening | 勘探/挖掘固化 |
| core_bonuses | cb_piof_impact_multiplier | 冲击倍增器 |
| core_bonuses | cb_piof_slow_cycle_shroud | 低速循环屏蔽罩 |
| core_bonuses | cb_piof_woodsman | “樵夫”搜寻单元 |
| talents | t_ext_blade_dancer | 刀锋舞者 |
| talents | t_ext_giant_slayer | 巨人杀手 |
| talents | t_ext_crusher | 碾碎机 |
| talents | t_ext_guerrilla | 游击队 |
| talents | t_ext_gladiator | 角斗士 |
| talents | t_ext_scavenger | 拾荒者 |
| talents | t_ext_bricklayer | 砖匠 |
| talents | t_ext_razorman | 剃刀人 |
| talents | t_ext_sapper | 工兵 |
| talents | t_ext_junker | 垃圾佬 |
| pilot_gear | pg_exo_leg_casket_mobility_kit | 匣移动套件 |
| pilot_gear | pg_exo_leg_backup_subaltern | 后备副官 |
| pilot_gear | pg_exo_leg_subaltern_scuttling_charge | 副官自毁装药 |
| pilot_gear | pg_exo_leg_legionspace_bridge | 军团空间桥接 |
| pilot_gear | pg_exo_leg_dual_player_bypass | 双重_玩家_神经旁路 |
| pilot_gear | pg_exo_leg_omnispectrum_scanner | 万物频谱扫描仪 |
| pilot_gear | pg_exo_leg_scavenger_generator | 食腐兽发电器 |
| pilot_gear | pg_exo_ipsn_ahab_grapple | IPS-N“亚哈”抓钩/系绳线 |
| pilot_gear | pg_exo_scramble_grenade | 乱作一团榴弹 |
| pilot_gear | pg_exo_portable_power_supply | 便携式电源设备 |
| pilot_gear | pg_exo_brick_cilantro_soda | 布里克芫荽汽水 |
| pilot_gear | pg_exo_agrilux_water_extractor | 阿格里奢华“活色生香”™ 水萃取器 |
| pilot_gear | pg_exo_rmc_mining_charges | RMC 标准配发采矿炸药 |
| pilot_gear | pg_exo_cloak_peregrine | 斗篷（佩瑞格林反 EM 徽章） |
| tags | tg_exo_heavy_weight | 重量{VAL} |
| weapons | mw_pl_underslung_data | 下挂式冲击器（附带武器） |
