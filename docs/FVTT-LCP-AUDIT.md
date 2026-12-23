# Foundry LCP 导出核对表：扩展内容

由 `node tools/build-lcp.js` 生成，请勿手改。

内容包：枪骑兵简易车卡器：扩展内容（中文） 1.10.0

| 类别 | 条目数 |
|---|---|
| frames | 237 |
| weapons | 475 |
| systems | 760 |
| mods | 66 |
| core_bonuses | 102 |
| talents | 41 |
| pilot_gear | 76 |
| tags | 11 |
| statuses | 4 |
| npc_classes | 90 |
| npc_templates | 31 |
| npc_features | 1176 |

其中来自车卡器「NPC 构筑」：职业 90、模板 28、特性 1144（数据见 `source/npc/`）。

- 覆盖官方条目：166
- 对接第三方 LCP 条目：1178
- 新增条目：424
- 写入的车卡器说明：300 条
- 补译：1183 处

官方数据版本：@massif/dustgrave-data 1.4.0，@massif/ktb-data 1.2.4，@massif/long-rim-data 1.2.2，@massif/osr-data 1.2.0，@massif/ows-data 1.0.1，@massif/sotw-data 1.0.2，@massif/ssmr-data 1.7.0，@massif/wallflower-data 2.1.0

第三方 LCP 版本：Field Guide to the Dead Rings 1.27，GMS CRISIS CATALOG 2.8，G&S LCP 1.0.3，Intercorp Licenses 3.2，Field Guide - Liminal Space 1.0.0，Field Guide to Mfecane 0.2.4，Field Guide to Mfecane: FG Compendium  0.2.4，NEW WILD WEST 1.1.10，Field Guide To Odeon 1.5，Field Guide to the Short Rim 2.1.1，The Sixth Voice 2.170，Terk Mech & Tech 0.19.0.0，Waffenfabrik_Zalewski 2.2.1

## 数值差异（以车卡器为准）

覆盖官方条目时改用了车卡器的数值。这里列出与官方不同之处，便于确认是有意调整还是转录差异。

| 条目 | 字段 | 官方 | 车卡器 |
|---|---|---|---|
| 莫雷拉（mf_sr_moreira） | 挂载点 | ["Aux/Aux","Main","Flex"] | ["Main","Aux/Aux","Flex"] |
| 科罗诺斯（mf_ic_coronus） | 挂载点 | ["Main","Flex"] | ["Flex","Main"] |
| 涅斯托耳（mf_ic_nestor） | 挂载点 | ["Main","Flex","Heavy"] | ["Flex","Main","Heavy"] |
| 贪婪（mf_ls_avarice） | 挂载点 | ["Flex","Aux/Aux"] | ["Aux/Aux","Flex"] |
| 暴食（mf_ls_gluttony） | 挂载点 | ["Main","Flex","Heavy"] | ["Flex","Main","Heavy"] |
| 色欲（mf_ls_lust） | 挂载点 | ["Aux/Aux","Main","Flex"] | ["Flex","Main","Aux/Aux"] |
| 托勒密（mf_ls_ptolemy） | 挂载点 | ["Flex","Main","Heavy"] | ["Main","Flex","Heavy"] |
| 扎哈克（mf_ls_zahhak） | 挂载点 | ["Main","Main/Aux"] | ["Main/Aux","Main"] |
| 反舰导弹（mw_gmscc_anti_ship_missile） | SP |  | 0 |
| 巢房（顶峰猎手）（mw_gmscc_nexus_apex_hunter） | SP |  | 0 |
| 重型独头霰弹枪（mw_gmscc_heavy_slug_shotgun） | SP |  | 0 |
| 无后坐力炮（mw_gmscc_recoilless_rifle） | SP |  | 0 |
| 反坦克制导导弹（mw_gmscc_atgm） | SP |  | 0 |
| 赫利俄斯巢房（mw_gmscc_helios_nexus） | SP |  | 0 |
| 破片发射器（mw_gmscc_fragmentation_launcher） | SP |  | 0 |
| 自动炮（mw_gmscc_autocannon） | SP |  | 0 |
| 榴弹发射器（mw_gmscc_grenade_launcher） | SP |  | 0 |
| 超重型战锤（mw_gmscc_ultraheavy_combat_maul） | SP |  | 0 |
| 洪流导弹（mw_gmscc_deluge_missiles） | SP |  | 0 |
| 瞬移弩箭发射器（mw_sv_blink_bolt_launcher） | SP | 1 | 1 |
| 热能夺命斧（mw_sv_thermal_death_axe） | SP | 1 | 1 |
| 狂逸法尔卡塔弯刀（mw_sv_acrasial_falcata） | SP | 1 | 1 |
| HRR-总管（mw_sv_hrr_seneschal） | SP | 1 | 1 |
| 流光之刃（mw_sv_shimmering_blade） | SP | 1 | 1 |
| 束缚毒牙（mw_sv_binding_fangs） | SP | 1 | 1 |
| 泣泪长枪（mw_sv_weeping_lance） | SP | 2 | 2 |
| 钢轨打桩锤（mw_gs_rail_driver） | 数据组 1 射程 | [{"type":"threat","val":1}] | [{"type":"Threat","val":1}] |
| 钢轨打桩锤（mw_gs_rail_driver） | 数据组 2 射程 | [{"type":"threat","val":1}] | [{"type":"Threat","val":1}] |
| 熔钢打桩炮（mw_gs_molten_driver） | tags | [{"id":"tg_inaccurate"},{"id":"tg_gs_exceed","val":1}] | [{"id":"tg_inaccurate"},{"id":"tg_dr_exceed","val":1}] |
| 霰弹军刀（mw_gs_shot_saber） | tags | [{"id":"tg_gs_exceed","val":2}] | [{"id":"tg_dr_exceed","val":2}] |
| 渡鸦巢房（mw_nww_raven_nexus） | tags | [{"id":"tg_accurate"},{"id":"tg_accurate"}] | [{"id":"tg_accurate"}] |
| 战术步枪（mw_dr_tactical_rifle） | 挂载 | Auxilliary | Auxiliary |
| 追踪卡宾枪（mw_dr_tracer_carbine） | SP | 1 | 1 |
| 杠杆式杀伤杆步枪（mw_dr_lever_action_kill_rod_rifle） | tags | [{"id":"tg_knockback","name":"KNOCKBACK {VAL}","description":"On a hit, the user may choose to knock their target {VAL} spaces in a straight line directly away from the point of origin (e.g., the attacking mech or the center of a Blast). Multiple Knockback effects stack with each other. This means that an attack made with a Knockback 1 weapon and a talent that grants Knockback 1 counts as having Knockback 2.","val":2},{"description":"<div>After using this weapon or system, the next ranged or melee attack you make before the start of your next turn gains +1 Difficulty.</div>","id":"DeadRings_tags_recoil","name":"Recoil"}] | [{"id":"tg_knockback","val":2},{"id":"tg_dr_recoil"}] |
| 裂壳投射器（mw_dr_splintershell_projector） | SP | 1 | 1 |
| 裂壳投射器（mw_dr_splintershell_projector） | tags | [{"description":"<div>After using this weapon or system, the next ranged or melee attack you make before the start of your next turn gains +1 Difficulty.</div>","id":"DeadRings_tags_recoil","name":"Recoil"}] | [{"id":"tg_dr_recoil"}] |
| 冰雹卡宾枪（mw_dr_hailstorm_carbine） | tags | [{"id":"tg_accurate","name":"ACCURATE","description":"Attacks made with this weapon receive +1 Accuracy."},{"description":"<div>After using this weapon or system, the next ranged or melee attack you make before the start of your next turn gains +1 Difficulty.</div>","id":"DeadRings_tags_recoil","name":"Recoil"}] | [{"id":"tg_accurate"},{"id":"tg_dr_recoil"}] |
| 拒斥微型导弹（mw_dr_spurn_micromissiles） | tags | [{"description":"<div>After using this weapon or system, the next ranged or melee attack you make before the start of your next turn gains +1 Difficulty.</div>","id":"DeadRings_tags_recoil","name":"Recoil"},{"id":"tg_seeking","name":"SEEKING","description":"This weapon has a limited form of self-guidance and internal propulsion, allowing it to follow complicated paths to its targets. As long as it’s possible to draw a path to its target, this weapon ignores cover and doesn’t require line of sight."}] | [{"id":"tg_dr_recoil"},{"id":"tg_seeking"}] |
| HBH-242 黑手（mw_dr_hbh_242_blackhand） | tags | [{"id":"tg_arcing","name":"ARCING","description":"This weapon can be fired over obstacles, usually by lobbing a projectile in an arc. Attacks made with this weapon don’t require line of sight, as long as it’s possible to trace a path to the target; however, they are still affected by cover."},{"description":"<div>After using this weapon or system, the next ranged or melee attack you make before the start of your next turn gains +1 Difficulty.</div>","id":"DeadRings_tags_recoil","name":"Recoil"},{"id":"tg_knockback","name":"KNOCKBACK {VAL}","description":"On a hit, the user may choose to knock their target {VAL} spaces in a straight line directly away from the point of origin (e.g., the attacking mech or the center of a Blast). Multiple Knockback effects stack with each other. This means that an attack made with a Knockback 1 weapon and a talent that grants Knockback 1 counts as having Knockback 2.","val":2},{"id":"tg_loading","name":"LOADING","description":"This weapon must be reloaded after each use. Mechs can reload with Stabilize and some systems."}] | [{"id":"tg_arcing"},{"id":"tg_dr_recoil"},{"id":"tg_knockback","val":2},{"id":"tg_loading"}] |
| 弑君阔斧（mw_dr_kingslayer_broadaxe） | tags | [{"id":"DeadRings_tags_keen_{val}","name":"Keen {VAL}","description":"<div>This weapon's Critical Hit threshold is reduced by X after all other modifiers (for example, a Weapon with Keen 2 would Critically Hit on a 18+). Multiple instances of Keen stack.&nbsp;(Designed by Gunzales)</div>","val":1}] | [{"id":"tg_dr_keen","val":1}] |
| 重型聚变切割器（bnw_heavy_fusion_cutter） | SP | 1 | 1 |
| “后羿”高斯弩（bnw_hou_yi_gauss_crossbow） | SP | 2 | 2 |
| 相位裂痕（bnw_phase_tear） | SP | 1 | 1 |
| 献祭之枪（bnw_sacrificial_spear） | SP | 3 | 3 |
| 双手巨剑（bnw_zweihander） | SP | 2 | 2 |
| 近光速磁轨炮（bnw_near_light_rail） | SP | 1 | 1 |
| 太鼓增压炮“咏叹调”（mw_ode_taikobooster_aria） | tags | [{"id":"fgto_rhythm_tag"},{"id":"tg_loading"}] | [{"id":"tg_ode_rhythm"},{"id":"tg_loading"}] |
| 太鼓噬咬者等离子振荡器（mw_ode_taikobiter_plasma_oscillator） | tags | [{"id":"fgto_rhythm_tag"}] | [{"id":"tg_ode_rhythm"}] |
| 灼心加农炮（mw_ls_heartburn_cannon） | 伤害 | [{"type":"Energy","val":"1-6"}] | [{"type":"Energy","val":"X"}] |
| 伊维萨战锤（mw_exo_mfc_iwisa） | SP | undefined | 2 |
| 大地穿刺发射器（mw_exo_dr_verta_terric_skewer） | 伤害 | undefined | [{"type":"Kinetic","val":"2d6+2"}] |
| “破裂”增幅热能步枪（mw_exo_dr_rupture_thermal_rifle） | tags | [{"id":"DeadRings_tags_keen_{val}","name":"Keen {VAL}","description":"<div>This weapon's Critical Hit threshold is reduced by X after all other modifiers (for example, a Weapon with Keen 2 would Critically Hit on a 18+). Multiple instances of Keen stack.&nbsp;(Designed by Gunzales)</div>","val":1},{"id":"tg_overkill","name":"OVERKILL","description":"When rolling for damage with this weapon, any damage dice that land on a 1 cause the attacker to take 1 Heat, and are then rerolled. Additional 1s continue to trigger this effect.","val":1},{"id":"tg_exotic","name":"EXOTIC GEAR","description":"EXOTIC GEAR is a general tag for equipment that exists outside the traditional licensing system.","filter_ignore":true}] | [{"id":"tg_dr_keen","val":1,"name":"锐利{VAL}","description":"在计算完所有其他修正后，此武器的会心一击阈值降低 {VAL}。多个锐利效果可互相叠加。"},{"id":"tg_overkill"},{"id":"tg_exotic"}] |
| B型震荡装药（ms_gmscc_pattern_b_concussion_charges） | SP | 2 | 2 |
| B型电击装药（ms_gmscc_pattern_b_shock_charges） | SP | 2 | 2 |
| 微型维护套件（ms_gmscc_micro_maintenance_suite） | SP | 2 | 2 |
| 系统覆写（ms_gmscc_systems_override） | SP | 2 | 2 |
| 莫瑞甘级NHP（ms_sv_the_morrigan_class_nhp） | SP | 3 | 3 |
| 诡计作祟（ms_sv_o_trickery） | SP | 3 | 3 |
| 暮光集群（ms_sv_twilight_swarm） | SP | 2 | 2 |
| 苍影之门（ms_sv_bleakshadow_gate） | SP | 2 | 2 |
| 叠加态轮廓（ms_sv_superpositional_profile） | SP | 2 | 2 |
| 精准标记（ms_sv_pinpoint_mark） | SP | 2 | 2 |
| W.I.N.G（ms_sv_w_i_n_g） | SP | 2 | 2 |
| 耶梦加得级 NHP（ms_sv_jormungandr_class_nhp） | SP | 3 | 3 |
| ZIP 型引擎（ms_sv_zip_type_engine） | SP | 2 | 2 |
| 超精工弹药（ms_sv_hyper_engineered_munitions） | SP | 2 | 2 |
| 弹道弧线测绘仪（ms_sv_trajectory_arc_mapper） | SP | 1 | 1 |
| 砂砾磁锁（ms_sv_grit_latch_magnets） | SP | 2 | 2 |
| 高爆反万物弹（ms_sv_heaer） | SP | 2 | 2 |
| 破壳推进器（ms_sv_hull_break_thrusters） | SP | 2 | 2 |
| 华丽旋舞（ms_sv_flourishing_twirl） | SP | 2 | 2 |
| 炫风（ms_sv_dazzling_wind） | SP | 2 | 2 |
| 磁力铁蒺藜（ms_sv_makibishi_magnets） | SP | 2 | 2 |
| 磁力铁蒺藜（ms_sv_makibishi_magnets） | tags | [{"id":"tg_limited","name":"Limited {VAL}","description":"This weapon or system can only be used {VAL} times before it requires a Full Repair. Some Limited systems, like Grenades, describe these uses as “charges”. To use the system, the user expends a charge.","val":2}] | [{"id":"tg_limited","val":2},{"id":"tg_mine"}] |
| 霎刃斩切（ms_sv_blinkblade_slice） | SP | 3 | 3 |
| 相位烟云（ms_sv_phase_cloud） | SP | 1 | 1 |
| 布里吉德级 NHP（ms_sv_brigid_class_nhp） | SP | 2 | 2 |
| 应急护甲（ms_sv_emergency_armature） | SP | 2 | 2 |
| 广视网络（ms_sv_wide_gaze_networks） | SP | 2 | 2 |
| 绿潮（ms_sv_green_tide） | SP | 2 | 2 |
| 斯卡哈级半智体（ms_gs_scathach_demi_intellect） | tags | [{"id":"tg_heat_self","val":4},{"id":"tg_unique"}] | [{"id":"tg_heat_self","val":4},{"id":"tg_unique"},{"id":"tg_ai"}] |
| 炽烈装药（ms_gs_ardent_charges） | tags | [{"id":"tg_limited","val":3},{"id":"tg_grenade"},{"id":"tg_overshield"},{"id":"tg_unique"}] | [{"id":"tg_limited","val":3},{"id":"tg_grenade"},{"id":"tg_overshield"},{"id":"tg_unique"},{"id":"tg_mine"}] |
| 诡计装药（ms_gs_trick_charges） | tags | [{"id":"tg_limited","val":3},{"id":"tg_unique"}] | [{"id":"tg_limited","val":3},{"id":"tg_unique"},{"id":"tg_grenade"},{"id":"tg_mine"}] |
| 沙暴装药（ms_gs_sandstorm_charges） | tags | [{"id":"tg_limited","val":3},{"id":"tg_grenade"},{"id":"tg_unique"}] | [{"id":"tg_limited","val":3},{"id":"tg_grenade"},{"id":"tg_unique"},{"id":"tg_mine"}] |
| 镜逻辑装药（ms_gs_mirror_logic_charges） | tags | [{"id":"tg_limited","val":2},{"id":"tg_grenade"},{"id":"tg_unique"}] | [{"id":"tg_limited","val":2},{"id":"tg_grenade"},{"id":"tg_unique"},{"id":"tg_mine"}] |
| 迪纳扎德级 NHP（ms_gs_dinazade_nhp） | tags | [{"id":"tg_limited","val":1},{"id":"tg_unique"},{"id":"tg_gs_slide"}] | [{"id":"tg_unique"},{"id":"tg_ai"},{"id":"tg_limited","val":1},{"id":"tg_gs_slide"}] |
| 元帅模块（ms_sr_marshal_module） | tags | [{"id":"tg_unique"}] | [{"id":"tg_unique"},{"id":"tg_reaction"},{"id":"tg_shield"},{"id":"tg_overshield"}] |
| 纳米装药（ms_sr_nanite_charges） | tags | [{"id":"tg_limited","val":3},{"id":"tg_unique"}] | [{"id":"tg_limited","val":3},{"id":"tg_unique"},{"id":"tg_grenade"},{"id":"tg_mine"}] |
| 共振晶簇炸药（ms_ic_resonance_shard_charges） | tags | [{"id":"tg_limited","val":3},{"id":"tg_unique"}] | [{"id":"tg_unique"},{"id":"tg_limited","val":3},{"id":"tg_grenade"},{"id":"tg_mine"}] |
| 囊泡装药（ms_wfz_blister_charges） | tags | [{"id":"tg_unique"},{"id":"tg_limited","val":3}] | [{"id":"tg_deployable"},{"id":"tg_unique"},{"id":"tg_limited","val":3},{"id":"tg_grenade"},{"id":"tg_mine"}] |
| 反应式换位推进器（ms_mfc_reactionary_reposition_thrusters） | tags | [{"id":"tg_unique"},{"id":"tg_limited","val":3}] | [{"id":"tg_free_action"},{"id":"tg_unique"},{"id":"tg_round","val":1},{"id":"tg_limited","val":3}] |
| 硬光招架护盾（ms_dr_hardlight_parrying_shield） | SP | 0 | 0 |
| 一型维修护盾（ms_dr_type_1_repair_shielding） | SP | 2 | 2 |
| 自由开火（ms_dr_fire_at_will） | SP | 2 | 2 |
| 前进/撤退模块（ms_dr_advance_retreat_module） | SP | 2 | 2 |
| 天照级礼宾单元（ms_dr_amaterasu_comp_con） | SP | 3 | 3 |
| 燃尽信号放大器（ms_dr_burnout_signal_amplifier） | SP | 2 | 2 |
| 灼目凝视传感器阵列（ms_dr_searing_gaze） | SP | 2 | 2 |
| 缄默逻辑套件（ms_dr_reticence_logic_suite） | SP | 2 | 2 |
| 烈日寓言（ms_dr_sol_parable） | SP | 2 | 2 |
| 分点映池（ms_dr_equinox_reflection_pools） | SP | 3 | 3 |
| 日蚀本影膜（ms_dr_eclipse_umbral_membrane） | SP | 3 | 3 |
| 迷蒙征兆（ms_dr_nebulous_omen） | SP | 1 | 1 |
| 弗丽雅级 NHP（ms_dr_frija_nhp） | SP | 3 | 3 |
| 弗丽雅级 NHP（ms_dr_frija_nhp） | tags | [{"id":"tg_unique","name":"UNIQUE","description":"This weapon or system cannot be duplicated – each character can only have one copy of it installed at a time."}] | [{"id":"tg_ai"},{"id":"tg_unique"}] |
| 扰乱力场发生器（ms_dr_disruption_field_generator） | SP | 2 | 2 |
| 倒刺自动清扫机（ms_dr_barbed_autosweeper） | SP | 2 | 2 |
| 建筑师.exe（ms_dr_architect_exe） | SP | 2 | 2 |
| 恩基级 NHP（ms_dr_enki_nhp） | SP | 3 | 3 |
| 泰坦无人机（ms_dr_titan_drone） | SP | 3 | 3 |
| 急迫惯性力场（ms_dr_exigence_inertia_field） | SP | 2 | 2 |
| 催化法令（ms_dr_catalytic_statute） | SP | 2 | 2 |
| 引力子敕令（ms_dr_graviton_mandate） | SP | 2 | 2 |
| 引导之手支援平台（ms_dr_guiding_hand） | SP | 2 | 2 |
| 圣司剥夺（ms_dr_hierophantic_divestiture） | SP | 3 | 3 |
| “封锁”壁垒（ms_dr_lockdown_bulwarks） | SP | 2 | 2 |
| 机架挂载式增压器（ms_dr_chassis_mounted_supercharger） | SP | 4 | 4 |
| 反弹改装（ms_dr_ricochet_mods） | SP | 1 | 1 |
| 指虎导弹巢（ms_dr_knuckleduster_missile_pods） | SP | 3 | 3 |
| 寻血猎犬追击套件（ms_dr_bloodhound_chaser_suite） | SP | 2 | 2 |
| 处刑官索具（ms_dr_executioner_rigging） | SP | 2 | 2 |
| 纳齐尔级 NHP（ms_dr_nazir_nhp） | SP | 3 | 3 |
| 全面宕机（bns_total_shutdown） | SP | 1 | 1 |
| “突入”协定（bnp_breach_protocol） | SP | 2 | 2 |
| “军团级”伙伴/礼宾单元（bnai_legion_compcon） | SP | 3 | 3 |
| 主动扫描仪（bns_active_scanner） | SP | 1 | 1 |
| 观测阵列（bnr_spotter_array） | SP | 2 | 2 |
| 工兵套件（bns_sapper_kit） | SP | 2 | 2 |
| 核心楔钉（bns_core_spike） | SP | 3 | 3 |
| 强行接管（bns_hostile_takeover） | SP | 2 | 2 |
| 气溶胶白浴喷雾（bns_aerosolized_whitewash） | SP | 2 | 2 |
| 目标指示信标（bns_targeting_beacon） | SP | 1 | 1 |
| “凤凰”热焰弹（bns_phoenix_flare） | SP | 2 | 2 |
| 响板陷阱（bnd_claptrap） | SP | 2 | 2 |
| OS-Un 次级体班组（bnd_osun_subaltern_squad） | SP | 2 | 2 |
| “火药猴”弹药库（bnd_powder_monkey_ammo_depot） | SP | 3 | 3 |
| 熔岩甲壳（bns_magma_carapace） | SP | 2 | 2 |
| 偏斜顺劈（bns_glancing_blow） | SP | 2 | 2 |
| 热力调节器（bns_thermoregulator） | SP | 3 | 3 |
| 材质扫描仪（bns_material_scanner） | SP | 1 | 1 |
| 磁力抓爪（bns_magnetic_claw） | SP | 2 | 2 |
| 斯瓦罗格级 NHP（bnai_svarog_nhp） | SP | 3 | 3 |
| 热冲击（bns_thermal_shock） | SP | 2 | 2 |
| 催化装药（bns_catalyst_charges） | SP | 2 | 2 |
| 飞蛾扑火（bnt_moths_to_a_flame） | SP | 2 | 2 |
| 烈焰之环（bns_ring_of_fire） | SP | 2 | 2 |
| 敌我识别欺骗（bnt_iff_spoof） | SP | 1 | 1 |
| 导轨加速器（bnp_rail_accelerator） | SP | 2 | 2 |
| 数据披风（bns_data_cloak） | SP | 2 | 2 |
| 嫦娥级 NHP（bnai_change_nhp） | SP | 3 | 3 |
| 关节同步机构（bns_articulation_sync） | SP | 2 | 2 |
| 间插织网（bns_interjection_weave） | SP | 1 | 1 |
| 相位装药（bns_phase_charges） | SP | 3 | 3 |
| 相位装药（bns_phase_charges） | tags | [{"id":"tg_unique","name":"UNIQUE","description":"This weapon or system cannot be duplicated – each character can only have one copy of it installed at a time."},{"id":"tg_limited","name":"LIMITED {VAL}","description":"This weapon or system can only be used {VAL} times before it requires a Full Repair. Some Limited systems, like Grenades, describe these uses as “charges”. To use the system, the user expends a charge.","val":3}] | [{"id":"tg_grenade"},{"id":"tg_unique"},{"id":"tg_limited","val":3}] |
| 克莉奥娜级 NHP（bnai_cliodhna_nhp） | SP | 3 | 3 |
| 数据鞭笞（bns_data_lash） | SP | 2 | 2 |
| 元祭坛（bns_meta_altar） | SP | 3 | 3 |
| 慑魂（bns_enthrall） | SP | 2 | 2 |
| #_乌尔数据包（bnt_ur_packet） | SP | 3 | 3 |
| 相对论界门（bnt_relativistic_gate） | SP | 1 | 1 |
| 引力碾压（bnt_gravitic_crush） | SP | 2 | 2 |
| 尘归尘（bnt_ashes_to_ashes） | SP | 2 | 2 |
| 阿斯特赖俄斯级 NHP（bnai_astraeus_nhp） | SP | 3 | 3 |
| 双拳连击（bns_dual_fist） | SP | 2 | 2 |
| 七星套件（bnt_seven_stars_suite） | SP | 2 | 2 |
| 破刃术（bns_blade_breaker） | SP | 3 | 3 |
| 万臂神通（bnp_ten_thousand_arms） | SP | 3 | 3 |
| 罗波那级 NHP（bnai_ravana_nhp） | SP | 3 | 3 |
| 打捞无人机（bnd_salvager_drone） | SP | 2 | 2 |
| 闪存战斗数据（bns_flash_combat_data） | SP | 1 | 1 |
| 腐蚀装药（bns_corrosive_charges） | SP | 2 | 2 |
| 枷锁无人机（bnd_shackle_drone） | SP | 2 | 2 |
| 弑王者（bnt_kingslayer） | SP | 2 | 2 |
| 极限超充器（bns_ultracharger） | SP | 2 | 2 |
| 全底盘加固（bns_full_chassis_reinforcement） | SP | 3 | 3 |
| 充能中枢（bnd_charging_nexus） | SP | 2 | 2 |
| 阿瓦隆发生器（bns_avalon_generator） | SP | 3 | 3 |
| 破障盾（bns_breach_shield） | SP | 3 | 3 |
| 关节机动再校准（bns_joint_mobility_recalibration） | SP | 1 | 1 |
| 地狱火推进器（bnp_hellfire_thrusters） | SP | 3 | 3 |
| 横刃格挡（bns_blade_guard） | SP | 2 | 2 |
| “铁手”导热分流器（bnp_iron_hand_heat_shunt） | SP | 2 | 2 |
| 索尔级 NHP（bnai_thor_nhp） | SP | 3 | 3 |
| 图鲁尔无人机（bnd_turul_drone） | SP | 2 | 2 |
| 反应炉超频强驱（bnt_reactor_overcrank） | SP | 2 | 2 |
| 征服者坦途（bns_conquerors_path） | SP | 2 | 2 |
| 静电链接（bns_static_link） | SP | 2 | 2 |
| 爆炸反应装甲（E.R.A.）（bns_era） | SP | 2 | 2 |
| 便携提手（bns_carrying_handle） | SP | 2 | 2 |
| 震地桩（bnd_thumper） | SP | 2 | 2 |
| 硬光收容套件（bnt_hardlight_containment_kit） | SP | 2 | 2 |
| 穆罕默德之复仇（bns_mehmeds_revenge） | SP | 3 | 3 |
| 震波发生器（bns_quake_generator） | SP | 3 | 3 |
| 恶意软件投送包（bns_malware_delivery_pack） | SP | 3 | 3 |
| “防火墙”信号盾（bns_firewall_signal_shield） | SP | 1 | 1 |
| 信号劫持套件（bnt_signal_hijack_suite） | SP | 2 | 2 |
| “军事欺骗”战术套件（bnt_maskirovka_suite） | SP | 2 | 2 |
| 韦莱斯级 NHP（bnai_veles_nhp） | SP | 3 | 3 |
| 气动装药（ms_ode_pneumatic_charges） | tags | [{"id":"tg_limited","val":3},{"id":"tg_grenade"},{"id":"tg_unique"}] | [{"id":"tg_limited","val":3},{"id":"tg_grenade"},{"id":"tg_unique"},{"id":"tg_mine"}] |
| REDRUM 兴奋剂（ms_ode_redrum_stims） | tags | [{"id":"tg_limited","val":2},{"id":"tg_unique"}] | [{"id":"tg_limited","val":2},{"id":"tg_unique"},{"id":"tg_grenade"},{"id":"tg_mine"}] |
| 噪音艺术之盾（ms_ode_shielded_by_the_art_of_noise） | tags | [{"id":"tg_unique"},{"id":"fgto_rhythm_tag"},{"id":"tg_shield"},{"id":"tg_heat_self","val":3}] | [{"id":"tg_unique"},{"id":"tg_ode_rhythm"},{"id":"tg_shield"},{"id":"tg_heat_self","val":3}] |
| 雅尔级 NHP（ms_ode_jarre_class_nhp） | tags | [{"id":"tg_heat_self","val":2},{"id":"tg_ai"},{"id":"fgto_rhythm_tag"},{"id":"tg_unique"}] | [{"id":"tg_heat_self","val":2},{"id":"tg_ai"},{"id":"tg_ode_rhythm"},{"id":"tg_unique"}] |
| OSU 共鸣堆栈（ms_ode_osu_stack） | tags | [{"id":"tg_limited","val":6},{"id":"fgto_rhythm_tag"}] | [{"id":"tg_limited","val":6},{"id":"tg_ode_rhythm"},{"id":"tg_drone"}] |
| 花球中继器（ms_ode_pompom_relays） | tags | [{"id":"tg_unique"},{"id":"fgto_rhythm_tag"}] | [{"id":"tg_unique"},{"id":"tg_ode_rhythm"}] |
| 全场司仪（ms_ode_master_of_ceremonies） | tags | [{"id":"tg_unique"},{"id":"fgto_rhythm_tag"}] | [{"id":"tg_unique"},{"id":"tg_ode_rhythm"}] |
| 肉块级 NHP（ms_ode_meatloaf_class_nhp） | tags | [{"id":"tg_unique"},{"id":"tg_ai"},{"id":"fgto_rhythm_tag"}] | [{"id":"tg_unique"},{"id":"tg_ai"},{"id":"tg_ode_rhythm"}] |
| 雨幕之墙（ms_ode_wall_of_rain） | tags | [{"id":"tg_limited","val":3},{"id":"fgto_rhythm_tag"}] | [{"id":"tg_limited","val":3},{"id":"tg_ode_rhythm"}] |
| 歌之高塔（ms_ode_tower_of_song） | tags | [{"id":"tg_limited","val":2},{"id":"fgto_rhythm_tag"}] | [{"id":"tg_limited","val":2},{"id":"tg_ode_rhythm"}] |
| 弗兰基级 NHP（ms_ode_frankie_class_nhp） | tags | [{"id":"tg_unique"},{"id":"tg_limited","val":1}] | [{"id":"tg_unique"},{"id":"tg_limited","val":1},{"id":"tg_ai"}] |
| 速展陶瓷板（ms_ode_rapid_deploy_ceramics） | tags | [{"id":"tg_limited","val":3},{"id":"tg_unique"}] | [{"id":"tg_limited","val":3},{"id":"tg_unique"},{"id":"tg_shield"},{"id":"tg_deployable"}] |
| 阔剑地雷（ms_ls_claymore） | tags | [{"id":"tg_limited","val":2},{"id":"tg_unique"}] | [{"id":"tg_mine"},{"id":"tg_unique"},{"id":"tg_limited","val":2}] |
| 脉冲装药（ms_ls_impulse_charge） | tags | [{"id":"tg_limited","val":3},{"id":"tg_unique"}] | [{"id":"tg_limited","val":3},{"id":"tg_unique"},{"id":"tg_grenade"},{"id":"tg_mine"}] |
| 军团级 NHP（ms_ls_legion_class_nhp） | tags | [{"id":"tg_heat_self","val":2},{"id":"tg_unique"}] | [{"id":"tg_heat_self","val":2},{"id":"tg_unique"},{"id":"tg_ai"}] |
| 穆宁级 NHP（ms_ls_munin_class_nhp） | tags | [{"id":"tg_unique"},{"id":"tg_heat_self","val":2}] | [{"id":"tg_unique"},{"id":"tg_heat_self","val":2},{"id":"tg_ai"}] |
| 铬铁核心起爆器（ms_ls_chromite_core_detonators） | tags | [{"id":"tg_unique"},{"id":"tg_limited","val":2}] | [{"id":"tg_limited","val":2},{"id":"tg_unique"},{"id":"tg_grenade"},{"id":"tg_mine"}] |
| 守护脉冲（ms_ls_guardian_impulse） | tags | [{"id":"tg_heat_self","val":2},{"id":"tg_unique"}] | [{"id":"tg_unique"},{"id":"tg_reaction"},{"id":"tg_round","val":1},{"id":"tg_heat_self","val":2}] |
| 动量冲撞（ms_ls_momentum_crash） | tags | [{"id":"tg_unique"}] | [{"id":"tg_unique"},{"id":"tg_reaction"},{"id":"tg_round","val":1}] |
| 扩容隔舱（护航挂架）（ms_ls_charity_expanded_compartment） | SP | undefined | 0 |
| 幻象装药（ms_ls_illusion_charges） | tags | [{"id":"tg_limited","val":3},{"id":"tg_unique"}] | [{"id":"tg_limited","val":3},{"id":"tg_unique"},{"id":"tg_grenade"},{"id":"tg_mine"}] |
| 外丹维修蜂巢（ms_ls_waidan_repair_hives） | tags | [{"id":"tg_limited","val":2},{"id":"tg_unique"}] | [{"id":"tg_limited","val":2},{"id":"tg_unique"},{"id":"tg_grenade"},{"id":"tg_mine"}] |
| 嫦娥级 NHP（ms_ls_change_class_nhp） | tags | [{"id":"tg_limited","val":2},{"id":"tg_unique"}] | [{"id":"tg_unique"},{"id":"tg_limited","val":2},{"id":"tg_ai"}] |
| 观音级 NHP（ms_ls_kannon_class_nhp） | tags | [{"id":"tg_shield"},{"id":"tg_unique"},{"id":"tg_limited","val":1}] | [{"id":"tg_ai"},{"id":"tg_shield"},{"id":"tg_unique"},{"id":"tg_limited","val":1}] |
| 阿卡西装药（ms_ls_akashic_charges） | tags | [{"id":"tg_limited","val":4},{"id":"tg_unique"}] | [{"id":"tg_limited","val":4},{"id":"tg_unique"},{"id":"tg_grenade"},{"id":"tg_mine"}] |
| 莫德雷德级 NHP（ms_ls_mordred_class_nhp） | tags | [{"id":"tg_unique"}] | [{"id":"tg_ai"},{"id":"tg_unique"},{"id":"tg_quick_tech"}] |
| 殴打/脱离例程（ms_ls_assault_battery_disengagement_routines） | tags | [{"id":"tg_limited","val":4},{"id":"tg_unique"}] | [{"id":"tg_unique"},{"id":"tg_reaction"},{"id":"tg_limited","val":4},{"id":"tg_round","val":1}] |
| 珀耳塞福涅级 NHP（ms_ls_persephone_class_nhp） | tags | [{"id":"tg_unique"},{"id":"tg_heat_self","val":3}] | [{"id":"tg_ai"},{"id":"tg_protocol"},{"id":"tg_unique"},{"id":"tg_heat_self","val":3}] |
| 冠军之恩典（ms_champions_favor） | tags | [{"id":"tg_exotic"},{"id":"tg_unique"}] | [{"id":"tg_shield"},{"id":"tg_exotic"},{"id":"tg_unique"}] |
| 纠缠共感中控（ms_entangled_co-consciousness_rig） | tags | [{"id":"tg_exotic"},{"id":"tg_ai"},{"id":"tg_unique"}] | [{"id":"tg_exotic"},{"id":"tg_ai"},{"id":"tg_no_cascade"},{"id":"tg_unique"}] |
| 引燃手雷（ms_exo_mfc_ignition_nades） | tags | [{"id":"tg_limited","val":3},{"id":"tg_exotic"}] | [{"id":"tg_exotic"},{"id":"tg_grenade"},{"id":"tg_limited","val":3},{"id":"tg_quick_action"}] |
| 感应扫描无人机（ms_exo_dr_sensor_sweep_drone） | SP | 2 | 2 |
| “信徒级”伙伴/礼宾单元（ms_exo_dr_adherent_comp_con） | SP | 3 | 3 |
| “信徒级”伙伴/礼宾单元（ms_exo_dr_adherent_comp_con） | tags | [{"id":"tg_unique","name":"UNIQUE","description":"This weapon or system cannot be duplicated – each character can only have one copy of it installed at a time."},{"id":"tg_exotic","name":"EXOTIC GEAR","description":"EXOTIC GEAR is a general tag for equipment that exists outside the traditional licensing system.","filter_ignore":true}] | [{"id":"tg_ai"},{"id":"tg_unique"},{"id":"tg_exotic"}] |
| 碎屑重甲板（ms_exo_dr_detritus_plating） | SP | 4 | 4 |
| 碎屑重甲板（ms_exo_dr_detritus_plating） | tags | [{"id":"tg_unique","name":"UNIQUE","description":"This weapon or system cannot be duplicated – each character can only have one copy of it installed at a time."},{"id":"tg_limited","name":"LIMITED {VAL}","description":"This weapon or system can only be used {VAL} times before it requires a Full Repair. Some Limited systems, like Grenades, describe these uses as “charges”. To use the system, the user expends a charge.","val":8}] | [{"id":"tg_unique"},{"id":"tg_limited","val":8},{"id":"tg_exotic"}] |
| 土葬（ms_exo_ode_inhumation） | tags | [{"id":"tg_unique"},{"id":"tg_exotic"}] | [{"id":"tg_unique"},{"id":"tg_exotic"},{"id":"tg_quick_tech"},{"id":"tg_round","val":1}] |
| 绿光投射（mm_sv_greenlight_projection） | SP | 2 | 2 |
| 绿光投射（mm_sv_greenlight_projection） | tags | [{"id":"tg_unique","name":"Unique","description":"This weapon or system cannot be duplicated – each character can only have one copy of it installed at a time."}] | [{"id":"tg_mod"},{"id":"tg_unique"}] |
| 撕裂者改装（mm_sv_ripper_mod） | SP | 2 | 2 |
| 撕裂者改装（mm_sv_ripper_mod） | tags | [] | [{"id":"tg_mod"}] |
| DDMR（mm_sv_ddmr） | SP | 3 | 3 |
| DDMR（mm_sv_ddmr） | tags | [] | [{"id":"tg_mod"}] |
| 并置增幅模组（mm_sv_juxtaposition_augments） | SP | 2 | 2 |
| 并置增幅模组（mm_sv_juxtaposition_augments） | tags | [] | [{"id":"tg_mod"}] |
| 统计学补偿器（mm_sv_statistical_compensator） | SP | 2 | 2 |
| 统计学补偿器（mm_sv_statistical_compensator） | tags | [{"id":"tg_limited","name":"Limited {VAL}","description":"This weapon or system can only be used {VAL} times before it requires a Full Repair. Some Limited systems, like Grenades, describe these uses as “charges”. To use the system, the user expends a charge.","val":3}] | [{"id":"tg_mod"},{"id":"tg_limited","val":3}] |
| 限域自动瞄准系统（mm_sv_bounded_automatic_targeting_systems） | SP | 2 | 2 |
| 限域自动瞄准系统（mm_sv_bounded_automatic_targeting_systems） | tags | [{"id":"tg_limited","name":"Limited {VAL}","description":"This weapon or system can only be used {VAL} times before it requires a Full Repair. Some Limited systems, like Grenades, describe these uses as “charges”. To use the system, the user expends a charge.","val":2}] | [{"id":"tg_mod"},{"id":"tg_limited","val":2}] |
| “开林者”下挂钩刃（wm_gs_bushwhacker_underhook） | tags | [{"id":"tg_unique"}] | [{"id":"tg_unique"},{"id":"tg_mod"}] |
| 迷宫膛消音器（wm_gs_labyrinth_bore_silencer） | tags | [] | [{"id":"tg_mod"}] |
| 雷达射击（wm_gs_radar_shot） | tags | [{"id":"tg_limited","val":3}] | [{"id":"tg_mod"},{"id":"tg_limited","val":3}] |
| 罗兰之带（wm_gs_belt_of_roland） | tags | [{"id":"tg_gs_slide"},{"id":"tg_unique"}] | [{"id":"tg_mod"},{"id":"tg_gs_slide"},{"id":"tg_unique"}] |
| 破片子母弹（wm_sr_shattershot_submunitions） | tags | [{"id":"tg_unique"},{"id":"tg_limited","val":3}] | [{"id":"tg_mod"},{"id":"tg_unique"},{"id":"tg_limited","val":3}] |
| 助推小火箭（wm_sr_booster_rocklets） | tags | [{"id":"tg_unique"}] | [{"id":"tg_mod"},{"id":"tg_unique"},{"id":"tg_quick_action"}] |
| 瞬跃密钥（wm_sr_jaunt_key） | tags | [{"id":"tg_unique"},{"id":"tg_limited","val":3}] | [{"id":"tg_mod"},{"id":"tg_unique"},{"id":"tg_limited","val":3}] |
| 超压膛线（wm_sr_overcharger_rifling） | tags | [{"id":"tg_unique"},{"id":"tg_limited","val":3}] | [{"id":"tg_mod"},{"id":"tg_limited","val":3},{"id":"tg_unique"}] |
| 榴霰弹（wm_wfz_shrapnel_shells） | tags | [{"id":"tg_unique"},{"id":"tg_limited","val":4}] | [{"id":"tg_mod"},{"id":"tg_unique"},{"id":"tg_limited","val":4}] |
| 双装药弹头（wm_wfz_dual_charge_warheads） | tags | [] | [{"id":"tg_mod"}] |
| 线导系统（wm_wfz_wire_guide_systems） | tags | [{"id":"tg_unique"}] | [{"id":"tg_mod"},{"id":"tg_unique"}] |
| 攻顶制导（wm_wfz_top_attack_targeting） | tags | [{"id":"tg_unique"}] | [{"id":"tg_mod"},{"id":"tg_unique"}] |
| 底排弹药（wm_wfz_basebleed_rounds） | tags | [{"id":"tg_unique"}] | [{"id":"tg_mod"},{"id":"tg_unique"}] |
| 多光谱抑制器（橙虫专属）（wm_wfz_multispectral_suppressor） | tags | [{"id":"tg_recharge","val":6}] | [{"id":"tg_mod"},{"id":"tg_recharge","val":6}] |
| 标定弹头（橙虫专属）（wm_wfz_paint_warheads） | tags | [] | [{"id":"tg_mod"}] |
| 碎甲弹（wm_wfz_hesh_rounds） | tags | [{"id":"tg_unique"}] | [{"id":"tg_mod"},{"id":"tg_unique"}] |
| 锯短枪管（wm_wfz_sawn_off） | tags | [{"id":"tg_unique"}] | [{"id":"tg_mod"},{"id":"tg_unique"}] |
| 王者阿塞盖（wm_mfc_assegai_of_the_king） | tags | [{"id":"tg_limited","val":1},{"id":"tg_unique"}] | [{"id":"tg_mod"},{"id":"tg_limited","val":1},{"id":"tg_unique"}] |
| 姆费卡内的惩戒：废除殖民者（wm_mfc_mfecanes_retribution） | tags | [{"id":"tg_limited","val":3},{"id":"tg_unique"}] | [{"id":"tg_mod"},{"id":"tg_unique"},{"id":"tg_limited","val":3}] |
| 防护衬垫（mm_nww_protective_padding） | tags | [] | [{"id":"tg_mod"}] |
| 可靠化改装（mm_nww_reliability_refit） | tags | [{"id":"tg_unique"}] | [{"id":"tg_mod"},{"id":"tg_unique"}] |
| 概率稳定器（wm_dr_probability_stabilizer） | SP | 3 | 3 |
| 概率稳定器（wm_dr_probability_stabilizer） | tags | [{"id":"tg_unique","name":"UNIQUE","description":"This weapon or system cannot be duplicated – each character can only have one copy of it installed at a time."}] | [{"id":"tg_mod"},{"id":"tg_unique"}] |
| 超频机匣（wm_dr_overclock_receiver） | SP | 2 | 2 |
| 超频机匣（wm_dr_overclock_receiver） | tags | [] | [{"id":"tg_mod"}] |
| 巨兽改装（wm_dr_behemoth_modifications） | SP | 3 | 3 |
| 巨兽改装（wm_dr_behemoth_modifications） | tags | [{"id":"tg_unique","name":"UNIQUE","description":"This weapon or system cannot be duplicated – each character can only have one copy of it installed at a time."}] | [{"id":"tg_mod"},{"id":"tg_unique"}] |
| 断头台落刃改装（wm_dr_guillotine_bladefall_mod） | SP | 1 | 1 |
| 断头台落刃改装（wm_dr_guillotine_bladefall_mod） | tags | [{"id":"tg_unique","name":"UNIQUE","description":"This weapon or system cannot be duplicated – each character can only have one copy of it installed at a time."}] | [{"id":"tg_mod"},{"id":"tg_unique"}] |
| 卡宾枪改装套件（bnm_carbine_conversion_kit） | SP | 3 | 3 |
| MK3 光束扩散器（bnm_mk3_beam_diffuser） | SP | 3 | 3 |
| 自主刃向校准（bnm_autonomous_edge_alignment） | SP | 2 | 2 |
| 火箭推进挂件（bnm_rocket_attachment） | SP | 2 | 2 |
| 失衡重击（bnm_unbalancing_blow） | SP | 2 | 2 |
| 普罗米修斯剑鞘（mm_ode_prometheus_sheath） | tags | [{"id":"tg_unique"}] | [{"id":"tg_mod"},{"id":"tg_unique"}] |
| “开罐器”震荡弹（mm_ode_can_opener_concussive_rounds） | tags | [{"id":"tg_unique"}] | [{"id":"tg_mod"},{"id":"tg_unique"}] |
| 机能之美（mm_ode_beauty_of_function） | tags | [] | [{"id":"tg_mod"}] |

## 结构不一致

官方与车卡器的动作、部署物等数量不同时保留官方结构，对应文字仍是英文。

- mf_nww_midnight → NWW_frames_midnight 核心系统 的 active_actions：官方 1 项，车卡器 2 项，保留官方结构（英文）
- mf_nww_nickel → NWW_frames_nickel 的 traits：官方 3 项，车卡器 2 项，保留官方结构（英文）
- mf_ls_mk1_houdini → liminalspace_moialt_mk1houdini 的 traits：官方 4 项，车卡器 3 项，保留官方结构（英文）
- mf_ls_medea → liminalspace_moi_medea 核心系统 的 deployables：官方 2 项，车卡器 1 项，保留官方结构（英文）
- mf_ls_medea → liminalspace_moi_medea 核心系统 的 deployables：官方 2 项，车卡器 1 项，保留官方结构（英文）
- mw_ls_sticky_charges → liminalspace_moi_zouyan_stickycharges：官方有 2 组数据，车卡器 1 组，保留官方各组数值
- ms_ext_camus_edge → ms_camuss_razor 的 actions：官方 2 项，车卡器 1 项，保留官方结构（英文）
- ms_gmscc_pattern_b_concussion_charges → GMSC_systems_pattern-b_concussion_charges 的 actions：官方 2 项，车卡器 1 项，保留官方结构（英文）
- ms_gmscc_pattern_b_shock_charges → GMSC_systems_pattern-b_shock_charges 的 actions：官方 2 项，车卡器 1 项，保留官方结构（英文）
- ms_gs_ardent_charges → ms_gs_ardent_charges 的 actions：官方 1 项，车卡器 2 项，保留官方结构（英文）
- ms_gs_octocamo_ghillie → ms_gs_octocamo_ghillie 的 actions：官方 1 项，车卡器 2 项，保留官方结构（英文）
- ms_gs_trick_charges → ms_gs_trick_charges 的 actions：官方 1 项，车卡器 2 项，保留官方结构（英文）
- ms_gs_sandstorm_charges → ms_gs_sandstorm_charges 的 actions：官方 1 项，车卡器 2 项，保留官方结构（英文）
- ms_gs_mirror_logic_charges → ms_gs_mirror-logic_charges 的 actions：官方 1 项，车卡器 2 项，保留官方结构（英文）
- ms_sr_rubblemaker_cannonade → short-rim_ms_rubblemaker-cannonade 的 actions：官方 2 项，车卡器 1 项，保留官方结构（英文）
- ms_sr_selene_class_nhp → short-rim_ms_SELENE-class-nhp 的 actions：官方 2 项，车卡器 1 项，保留官方结构（英文）
- ms_sr_guardian_engagement_suite → short-rim_ms_guardian-engagement-suite 的 actions：官方 2 项，车卡器 1 项，保留官方结构（英文）
- ms_sr_seismic_sensors → short-rim_ms_seismic-sensors 的 actions：官方 2 项，车卡器 1 项，保留官方结构（英文）
- ms_sr_fatigue_field → short-rim_ms_fatigue-field 的 actions：官方 2 项，车卡器 1 项，保留官方结构（英文）
- ms_sr_unyielding_combat_sheathe → short-rim_ms_unyielding-combat-sheathe 的 actions：官方 2 项，车卡器 1 项，保留官方结构（英文）
- ms_ic_telescopic_stilts → ms_telescopic_stilts 的 actions：官方 1 项，车卡器 2 项，保留官方结构（英文）
- ms_ic_advanced_drone_upgrade → ms_advanced_drone_upgrade 的 actions：官方 1 项，车卡器 3 项，保留官方结构（英文）
- ms_ic_resonance_shard_charges → ms_resonance_shard_charges 的 actions：官方 1 项，车卡器 2 项，保留官方结构（英文）
- ms_ic_static_conductor_coils → ms_satic_conductor_coils 的 actions：官方 1 项，车卡器 2 项，保留官方结构（英文）
- ms_ic_helios_prism_array → ms_helios_prism_array 的 actions：官方 2 项，车卡器 4 项，保留官方结构（英文）
- ms_wfz_blister_charges → wz-blister-charges 的 actions：官方 1 项，车卡器 2 项，保留官方结构（英文）
- ms_mfc_the_crushing → the_crushing 的 actions：官方 2 项，车卡器 1 项，保留官方结构（英文）
- ms_mfc_pillar_of_mfecane → mfc_pillars_of_mfecane 的 actions：官方 2 项，车卡器 1 项，保留官方结构（英文）
- ms_mfc_reactionary_reposition_thrusters → mfc_reactionry_reposition_thrusters 的 actions：官方 2 项，车卡器 1 项，保留官方结构（英文）
- ms_ode_th13f_5u1te_ii → PPMC_thief_suite_2 的 actions：官方 2 项，车卡器 1 项，保留官方结构（英文）
- ms_ode_shielded_by_the_art_of_noise → azai_shielded_by_the_art_of_noise 的 actions：官方 2 项，车卡器 1 项，保留官方结构（英文）
- ms_ode_rapid_deploy_ceramics → fgto_rapid_deploy_ceramics 的 actions：官方 2 项，车卡器 1 项，保留官方结构（英文）
- ms_ls_hydromancy_blinkspace_inundator → liminalspace_moi_nimue_hydromancyblinkspaceinundator 的 deployables：官方 2 项，车卡器 1 项，保留官方结构（英文）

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
- ic_atalanta 核心激活 Full Action → Full
- MFC_IBUTHO 核心内建移除不存在的 LCP 占位引用 mfc_ibutho_integrated
- NWW_frames_flies 部署物「绞盘无人机」heatcap「」不是整数，改用 Foundry 默认值
- NWW_frames_flies 部署物「绞盘无人机」save「」不是整数，改用 Foundry 默认值
- NWW_frames_flies 部署物「绞盘无人机」speed「」不是整数，改用 Foundry 默认值
- DeadRings_frames_bresci 部署物「织钢者无人机」armor「」不是整数，改用 Foundry 默认值
- DeadRings_frames_bresci 部署物「织钢者无人机」evasion「」不是整数，改用 Foundry 默认值
- DeadRings_frames_bresci 部署物「织钢者无人机」edef「」不是整数，改用 Foundry 默认值
- DeadRings_frames_bresci 部署物「织钢者无人机」heatcap「」不是整数，改用 Foundry 默认值
- DeadRings_frames_bresci 部署物「织钢者无人机」save「」不是整数，改用 Foundry 默认值
- DeadRings_frames_bresci 部署物「织钢者无人机」speed「」不是整数，改用 Foundry 默认值
- DeadRings_frames_bresci 部署物「织钢者无人机」HP 为空，改用 Foundry 默认值
- bnf_rat_king 部署物「“伴侣号”无人机」armor「」不是整数，改用 Foundry 默认值
- bnf_rat_king 部署物「“伴侣号”无人机」heatcap「」不是整数，改用 Foundry 默认值
- bnf_rat_king 部署物「“伴侣号”无人机」save「」不是整数，改用 Foundry 默认值
- liminalspace_moi_solomon 部署物「彼列碎片级无人机」edef「10 + {grit}」不是整数，改用 Foundry 默认值
- mw_legionnaire_battle_rifle 缺少 license_id，按牌照「Gilgamesh」补为 mf_gilgamesh
- mw_superthermal_blade 缺少 license_id，按牌照「Gilgamesh」补为 mf_gilgamesh
- mw_legion_nexus 缺少 license_id，按牌照「Gilgamesh」补为 mf_gilgamesh
- mw_warp_rifle 缺少 license_id，按牌照「Sunzi」补为 mf_sunzi
- mw_ext_crew_sword 挂载 Drone → Main
- mw_ext_crew_rifle 挂载 Drone → Main
- mw_ext_crew_cannon 挂载 Drone → Main
- mw_gs_molten_driver 缺少 license_id，按牌照「John Henry」补为 mf_gs_john_henry
- mw_gs_big_bend_pilebunker 缺少 license_id，按牌照「John Henry」补为 mf_gs_john_henry
- mw_gs_shotspear 缺少 license_id，按牌照「Volk」补为 mf_gs_volk
- mw_gs_askr_hypersaw 缺少 license_id，按牌照「Volk」补为 mf_gs_volk
- mw_gs_jet_axe 缺少 license_id，按牌照「Bunyan」补为 mf_gs_bunyan
- mw_gs_flash-ammo_mortar 缺少 license_id，按牌照「Bunyan」补为 mf_gs_bunyan
- mw_gs_squad-portable_plasmacaster 缺少 license_id，按牌照「Jack」补为 liminalspace_moandsalt_jack
- mw_gs_railcannon 缺少 license_id，按牌照「Jack」补为 liminalspace_moandsalt_jack
- mw_gs_rubble_buster 缺少 license_id，按牌照「Dorothy」补为 mf_gs_dorothy
- mw_gs_water_cannon 缺少 license_id，按牌照「Dorothy」补为 mf_gs_dorothy
- mw_gs_hr47_mechanized_main_battle_rifle 缺少 license_id，按牌照「Noel」补为 mf_gs_noel
- mw_gs_sawed_off 缺少 license_id，按牌照「Noel」补为 mf_gs_noel
- mw_gs_anti-hyperfauna_rifle 缺少 license_id，按牌照「Anansi」补为 mf_gs_anansi
- mw_gs_astolfo_reactive_lance 缺少 license_id，按牌照「Orlando」补为 mf_gs_orlando
- mw_gs_shot-saber 缺少 license_id，按牌照「Max」补为 mf_gs_max
- mw_gs_troublemaker_break_action 缺少 license_id，按牌照「Max」补为 mf_gs_max
- short-rim_mw_battery-cannon 缺少 license_id，按牌照「ROBERTS」补为 short-rim_mf_roberts
- short-rim_mw_marker-mortar 缺少 license_id，按牌照「ROBERTS」补为 short-rim_mf_roberts
- short-rim_mw_detonator-spike 缺少 license_id，按牌照「ROBERTS」补为 short-rim_mf_roberts
- short-rim_mw_piercer_nexus 缺少 license_id，按牌照「SULPHUR」补为 short-rim_mf_sulphur
- short-rim_mw_repulsor-nexus 缺少 license_id，按牌照「SULPHUR」补为 short-rim_mf_sulphur
- short-rim_mw_corrosive-panels 缺少 license_id，按牌照「RUST MONSTER」补为 short-rim_mf_rustmonster
- short-rim_mw_grasper-tendrils 缺少 license_id，按牌照「RUST MONSTER」补为 short-rim_mf_rustmonster
- short-rim_mw_aura-projector 缺少 license_id，按牌照「HARUNOBU」补为 short-rim_mf_harunobu
- short-rim_mw_ripper-pistol 缺少 license_id，按牌照「HEREWARD」补为 short-rim_mf_hereward
- short-rim_mw_shillelagh-cannon 缺少 license_id，按牌照「HEREWARD」补为 short-rim_mf_hereward
- short-rim_mw_pop-out-cannons 缺少 license_id，按牌照「HICKOK」补为 short-rim_mf_hickok
- short-rim_mw_heavy-revolver 缺少 license_id，按牌照「HICKOK」补为 short-rim_mf_hickok
- short-rim_mw_coachgun 缺少 license_id，按牌照「HICKOK」补为 short-rim_mf_hickok
- short-rim_mw_marker-nexus 缺少 license_id，按牌照「HONG」补为 short-rim_mf_hong
- short-rim_mw_swarmer-missiles 缺少 license_id，按牌照「KELLY」补为 liminalspace_moandsalt_kelly
- short-rim_mw_knuckle-repulsors 缺少 license_id，按牌照「KELLY」补为 liminalspace_moandsalt_kelly
- short-rim_mw_bushranger-shotgun 缺少 license_id，按牌照「KELLY」补为 liminalspace_moandsalt_kelly
- short-rim_mw_retractable-urumi 缺少 license_id，按牌照「MOREIRA」补为 short-rim_mf_moreira
- short-rim_mw_guided-kukri 缺少 license_id，按牌照「MOREIRA」补为 short-rim_mf_moreira
- short-rim_mw_v21-derringer 缺少 license_id，按牌照「OAKLEY」补为 short-rim_mf_oakley
- short-rim_mw_trapper-dmr 缺少 license_id，按牌照「OAKLEY」补为 short-rim_mf_oakley
- short-rim_mw_rebound-rifle 缺少 license_id，按牌照「OAKLEY」补为 short-rim_mf_oakley
- short-rim_mw_weaponized-jumpers 缺少 license_id，按牌照「SARADIEL」补为 short-rim_mf_saradiel
- interpoint_duelist_blade 缺少 license_id，按牌照「ACASTUS」补为 ic_acastus
- mw_null_matter_blade 缺少 license_id，按牌照「ACASTUS」补为 ic_acastus
- interpoint_stratus_high_penetration_rifle 缺少 license_id，按牌照「ARGUS」补为 ic_argus
- interpoint_marker_spike 缺少 license_id，按牌照「ARGUS」补为 ic_argus
- mw_norn_emitter 缺少 license_id，按牌照「ATALANTA」补为 ic_atalanta
- mw_aether_slug_charger 缺少 license_id，按牌照「ATALANTA」补为 ic_atalanta
- mw_probability_flayer 缺少 license_id，按牌照「CORONUS」补为 ic_coronus
- mw_quantum_superposition_rifle 缺少 license_id，按牌照「CORONUS」补为 ic_coronus
- mw_thermite_harpoon_cannon 缺少 license_id，按牌照「HERACLES」补为 ic_heracles
- mw_heavy_chain_mace 缺少 license_id，按牌照「HERACLES」补为 ic_heracles
- mw_serrated_machete 缺少 license_id，按牌照「NESTOR」补为 ic_nestor
- "Ripjaw" Particle Cannon 缺少 license_id，按牌照「NESTOR」补为 ic_nestor
- mw_surgical_implements 缺少 license_id，按牌照「ORPHEUS」补为 ic_orpheus
- mw_apollon_converter_cannon 缺少 license_id，按牌照「POLLUX」补为 ic_pollux
- mw_shard_launcher 缺少 license_id，按牌照「THESEUS」补为 ic_theseus
- wz-automatic-range-assist-rifle 缺少 license_id，按牌照「KS-1 BROWN GOOSE」补为 wz_ks-1
- wz-gric-artillery 缺少 license_id，按牌照「KS-2 PINK DISK」补为 wz_ks-2
- wz-pulkowski-cluster-mortar 缺少 license_id，按牌照「KS-2 PINK DISK」补为 wz_ks-2
- wz-ikonoklasta-melee-suite 缺少 license_id，按牌照「KS-3 PURPLE FLYTRAP」补为 wz_ks-3
- wz-incendiary-projector 缺少 license_id，按牌照「KS-3 PURPLE FLYTRAP」补为 wz_ks-3
- wz-grit-gun 缺少 license_id，按牌照「KS-4 VIOLET COURAGE」补为 wz_ks-4
- wz-pneumatic-piledriver 缺少 license_id，按牌照「KS-5 BLUE LAKE」补为 wz_ks-5
- wz-low-density-pneumocosh 缺少 license_id，按牌照「KS-5 BLUE LAKE」补为 wz_ks-5
- wz-waveguide-nexus 缺少 license_id，按牌照「KS-6 RED YOKE」补为 wz_ks-6
- wz-wideband-microwave-projection-cannon 缺少 license_id，按牌照「KS-6 RED YOKE」补为 wz_ks-6
- wz-oberth-rocket-rifle 缺少 license_id，按牌照「KS-7 ORANGE WORM」补为 wz_ks-7
- wz-hermaszewski-hypervelocity-impactor 缺少 license_id，按牌照「KS-7 ORANGE WORM」补为 wz_ks-7
- wz-szabla-electrolaser 缺少 license_id，按牌照「TR-8 BLACK AMBASSADOR」补为 wz_tr-8
- wz-flammenshwert-arc-discharger 缺少 license_id，按牌照「TR-8 BLACK AMBASSADOR」补为 wz_tr-8
- wz-nkm-autocannon 缺少 license_id，按牌照「TR-10 INDIGO DREAM」补为 wz_tr-10
- wz-klatte-device 缺少 license_id，按牌照「TR-11 JADE CLIPPER」补为 wz_tr-11
- wz-blinkspace-chain-rotor 缺少 license_id，按牌照「TR-12 YELLOW HYPOTHESIS」补为 wz_tr-12
- wz-fluxion-bit 缺少 license_id，按牌照「TR-12 YELLOW HYPOTHESIS」补为 wz_tr-12
- wz-paracausal-form-projector 缺少 license_id，按牌照「TR-12 YELLOW HYPOTHESIS」补为 wz_tr-12
- mfc_isihlangu 缺少 license_id，按牌照「IBUTHO」补为 MFC_IBUTHO
- mfc_iklwa 缺少 license_id，按牌照「IBUTHO」补为 MFC_IBUTHO
- mfc_short_blast_terraforming_cannon 缺少 license_id，按牌照「AMADLOZI」补为 MFC_AMADLOZI
- mfc_Assegai_umgodi_cannon 缺少 license_id，按牌照「AMADLOZI」补为 MFC_AMADLOZI
- mfc_adhesive_chaff_missiles 缺少 license_id，按牌照「CETSHWAYO」补为 MFC_CETSHWAYO
- mfc_inkemba_Launcher 缺少 license_id，按牌照「CETSHWAYO」补为 MFC_CETSHWAYO
- mfc_umkhonto 缺少 license_id，按牌照「CETSHWAYO」补为 MFC_CETSHWAYO
- mfc_mfecane's_hand:_a_weapon_made_to_conquer 缺少 license_id，按牌照「GROOTSLANG」补为 MFC_GROOTSLANG
- PPMC_ripjaw_tomahawk 缺少 license_id，按牌照「OSEBERG」补为 PPMC_oseberg
- PPMC_redline_carbine 缺少 license_id，按牌照「OSEBERG」补为 PPMC_oseberg
- PPMC_cold_core_coffin 缺少 license_id，按牌照「OSEBERG」补为 PPMC_oseberg
- PPMC_stapes_smg 缺少 license_id，按牌照「KURGAN」补为 PPMC_kurgan
- PPMC_malleus_maul 缺少 license_id，按牌照「KURGAN」补为 PPMC_kurgan
- PPMC_mk5_incus_cannon 缺少 license_id，按牌照「KURGAN」补为 PPMC_kurgan
- PPMC_revolution_piledriver 缺少 license_id，按牌照「OSSUARY」补为 PPMC_ossuary
- PPMC_duality_gauss_shotgun 缺少 license_id，按牌照「OSSUARY」补为 PPMC_ossuary
- PPMC_shademakers 缺少 license_id，按牌照「DAKHMA」补为 PPMC_dakhma
- PPMC_vulture_rockets 缺少 license_id，按牌照「DAKHMA」补为 PPMC_dakhma
- PPMC_dive_pike 缺少 license_id，按牌照「DAKHMA」补为 PPMC_dakhma
- PPMC_helix_ballista 缺少 license_id，按牌照「THOLOS」补为 PPMC_tholos
- PPMC_black_bow_dmr 缺少 license_id，按牌照「GRAVE HOPPER」补为 PPMC_grave_hopper
- fgto_cauterizer 缺少 license_id，按牌照「PYRE」补为 fgto_pyre
- fgto_fulmination_axe 缺少 license_id，按牌照「PYRE」补为 fgto_pyre
- fgto_nexus_flail 缺少 license_id，按牌照「PYRE」补为 fgto_pyre
- cherybomb_capsule_deployer 缺少 license_id，按牌照「CLIO」补为 aza_clio
- verve_nexus 缺少 license_id，按牌照「CLIO」补为 aza_clio
- azai_taikoblarer_alphorn 缺少 license_id，按牌照「CLIO」补为 aza_clio
- azai_drops_of_jupiter 缺少 license_id，按牌照「ERATO」补为 aza_erato
- azai_love_gun 缺少 license_id，按牌照「ERATO」补为 aza_erato
- azai_clearcutter_laser_platform 缺少 license_id，按牌照「CALLIOPE」补为 azai_calliope
- azai_heavy_subwoofer_sunblotter 缺少 license_id，按牌照「CALLIOPE」补为 azai_calliope
- azai_taikobooster_aria 缺少 license_id，按牌照「CALLIOPE」补为 azai_calliope
- azai_idol_glow_baton 缺少 license_id，按牌照「URANIA」补为 azai_urania
- azai_taikoblaster 缺少 license_id，按牌照「TERPSICHORE」补为 azai_terpsichore
- azai_pep_nexus 缺少 license_id，按牌照「TERPSICHORE」补为 azai_terpsichore
- azai_taikobeamer_lament 缺少 license_id，按牌照「MELPOMENE」补为 azai_melpomene
- azai_taikoboxer_banjo 缺少 license_id，按牌照「THALIA」补为 azai_thalia
- azai_taikobiter_plasma_oscillator 缺少 license_id，按牌照「THALIA」补为 azai_thalia
- fgto_sine-Driver_slug_shotgun 缺少 license_id，按牌照「CALAIS」补为 fgto_calais
- fgto_hecatoncheires_smg 缺少 license_id，按牌照「CALAIS」补为 fgto_calais
- fgto_sphaerospermum_nexi 缺少 license_id，按牌照「MENDEL」补为 fgto_mendel
- fgto_thermite_launcher 缺少 license_id，按牌照「MENDEL」补为 fgto_mendel
- fgto_tide_nexus 缺少 license_id，按牌照「MENDEL」补为 fgto_mendel
- fgto_munchkin-pattern_simulated_weapon 缺少 license_id，按牌照「DUNGEONMASTER」补为 fgto_dungeonmaster
- liminal_downfall_acedia_bracketbomb 缺少 license_id，按牌照「ACEDIA」补为 liminal_downfall_acedia
- liminal_downfall_acedia_sunrise 缺少 license_id，按牌照「ACEDIA」补为 liminal_downfall_acedia
- liminal_downfall_acedia_unstoppableforce 缺少 license_id，按牌照「ACEDIA」补为 liminal_downfall_acedia
- liminal_downfall_avarice_territorypulse 缺少 license_id，按牌照「AVARICE」补为 liminal_downfall_avarice
- liminal_downfall_avarice_micromissilelauncher 缺少 license_id，按牌照「AVARICE」补为 liminal_downfall_avarice
- liminal_downfall_envy_lashbackwhip 缺少 license_id，按牌照「ENVY」补为 liminal_downfall_envy
- liminal_downfall_gluttony_tenderizer 缺少 license_id，按牌照「GLUTTONY」补为 liminal_downfall_gluttony
- liminal_downfall_gluttony_heartburn 缺少 license_id，按牌照「GLUTTONY」补为 liminal_downfall_gluttony
- liminal_downfall_gluttony_annihilatorcannon 缺少 license_id，按牌照「GLUTTONY」补为 liminal_downfall_gluttony
- liminal_downfall_lust_tracepistol 缺少 license_id，按牌照「LUST」补为 liminal_downfall_lust
- liminal_downfall_lust_arcrifle 缺少 license_id，按牌照「LUST」补为 liminal_downfall_lust
- liminal_downfall_pride_impulselauncher 缺少 license_id，按牌照「PRIDE」补为 liminal_downfall_pride
- liminal_downfall_pride_microwaveprojector 缺少 license_id，按牌照「PRIDE」补为 liminal_downfall_pride
- liminal_downfall_pride_brightburnblasters 缺少 license_id，按牌照「PRIDE」补为 liminal_downfall_pride
- liminal_downfall_sloth_nanitefocus 缺少 license_id，按牌照「SLOTH」补为 liminal_downfall_sloth
- liminal_downfall_sloth_grandhammer 缺少 license_id，按牌照「SLOTH」补为 liminal_downfall_sloth
- liminal_downfall_wrath_whirlwindblade 缺少 license_id，按牌照「WRATH」补为 liminal_downfall_wrath
- liminal_downfall_wrath_firebrand 缺少 license_id，按牌照「WRATH」补为 liminal_downfall_wrath
- liminal_downfall_wrath_shockwavecannon 缺少 license_id，按牌照「WRATH」补为 liminal_downfall_wrath
- liminalspace_moi_houdini_magicianscane 缺少 license_id，按牌照「HOUDINI」补为 liminalspace_moi_houdini
- liminalspace_moi_solomon_flaurosturret 缺少 license_id，按牌照「SOLOMON」补为 liminalspace_moi_solomon
- liminalspace_moi_solomon_bindingring 缺少 license_id，按牌照「SOLOMON」补为 liminalspace_moi_solomon
- liminalspace_moi_zouyan_stickycharges 缺少 license_id，按牌照「ZOU YAN」补为 liminalspace_moi_zouyan
- liminalspace_moi_zouyan_leigongrifle 缺少 license_id，按牌照「ZOU YAN」补为 liminalspace_moi_zouyan
- liminalspace_moi_amakusa_servogauntlet 缺少 license_id，按牌照「AMAKUSA」补为 liminalspace_moi_amakusa
- liminalspace_moi_amakusa_plasmawakizashi 缺少 license_id，按牌照「AMAKUSA」补为 liminalspace_moi_amakusa
- liminalspace_moi_amakusa_flarenaginata 缺少 license_id，按牌照「AMAKUSA」补为 liminalspace_moi_amakusa
- liminalspace_moi_medea_spartoiblade 缺少 license_id，按牌照「MEDEA」补为 liminalspace_moi_medea
- liminalspace_moi_medea_jasonslove 缺少 license_id，按牌照「MEDEA」补为 liminalspace_moi_medea
- liminalspace_moi_nimue_precognitivescimitar 缺少 license_id，按牌照「NIMUE」补为 liminalspace_moi_nimue
- liminalspace_moi_nimue_paragonblade 缺少 license_id，按牌照「NIMUE」补为 liminalspace_moi_nimue
- liminalspace_moi_nimue_claiomhsolais 缺少 license_id，按牌照「NIMUE」补为 liminalspace_moi_nimue
- liminalspace_moi_ptolemy_precisionplasmachannel 缺少 license_id，按牌照「PTOLEMY」补为 liminalspace_moi_ptolemy
- liminalspace_moi_ptolemy_orbitalstrike 缺少 license_id，按牌照「PTOLEMY」补为 liminalspace_moi_ptolemy
- liminalspace_moi_morgana_blazersmg 缺少 license_id，按牌照「MORGANA」补为 liminalspace_moi_morgana
- liminalspace_mos_carmilla_matchgradegaussrifle 缺少 license_id，按牌照「CARMILLA」补为 liminalspace_mos_carmilla
- liminalspace_mos_celeste_scattergun 缺少 license_id，按牌照「CELESTE」补为 liminalspace_mos_celeste
- liminalspace_mos_celeste_erebushandcannon 缺少 license_id，按牌照「CELESTE」补为 liminalspace_mos_celeste
- liminalspace_mos_donner_helsingcombatpiton 缺少 license_id，按牌照「DONNER」补为 liminalspace_mos_donner
- liminalspace_mos_frankenstein_threadedaxe 缺少 license_id，按牌照「FRANKENSTEIN」补为 liminalspace_mos_frankenstein
- liminalspace_mos_frankenstein_exacerbatorgauntlet 缺少 license_id，按牌照「FRANKENSTEIN」补为 liminalspace_mos_frankenstein
- liminalspace_mos_holiday_wristgun 缺少 license_id，按牌照「HOLIDAY」补为 liminalspace_mos_holiday
- liminalspace_mos_holiday_huckleberry 缺少 license_id，按牌照「HOLIDAY」补为 liminalspace_mos_holiday
- liminalspace_mos_holiday_silvernoose 缺少 license_id，按牌照「HOLIDAY」补为 liminalspace_mos_holiday
- liminalspace_mos_phoenix_helenclassrailcannon 缺少 license_id，按牌照「PHOENIX」补为 liminalspace_mos_phoenix
- liminalspace_mos_phoenix_yellowstonecannon 缺少 license_id，按牌照「PHOENIX」补为 liminalspace_mos_phoenix
- liminalspace_mos_phoenix_vulcangausscannon 缺少 license_id，按牌照「PHOENIX」补为 liminalspace_mos_phoenix
- liminalspace_mos_rasputin_oversizedlaser 缺少 license_id，按牌照「RASPUTIN」补为 liminalspace_mos_rasputin
- liminalspace_mos_rasputin_grandmotherautogun 缺少 license_id，按牌照「RASPUTIN」补为 liminalspace_mos_rasputin
- liminalspace_mos_zahhak_mantlerifle 缺少 license_id，按牌照「ZAHHAK」补为 liminalspace_mos_zahhak
- liminalspace_mos_zahhak_vipertaser 缺少 license_id，按牌照「ZAHHAK」补为 liminalspace_mos_zahhak
- ms_emergency_repair_module 缺少 license_id，按牌照「Gilgamesh」补为 mf_gilgamesh
- ms_utility_drone 缺少 license_id，按牌照「Gilgamesh」补为 mf_gilgamesh
- ms_spear_charges 缺少 license_id，按牌照「Gilgamesh」补为 mf_gilgamesh
- ms_jäger_kunst_i 缺少 license_id，按牌照「Atlas」补为 mf_atlas
- ms_piof_smoke_generator「误导」频率「X/轮」Foundry 无法解析，改写进说明
- 3479255 部署物「磁力铁蒺藜」armor「」不是整数，改用 Foundry 默认值
- 3479255 部署物「磁力铁蒺藜」evasion「」不是整数，改用 Foundry 默认值
- 3479255 部署物「磁力铁蒺藜」edef「」不是整数，改用 Foundry 默认值
- 3479255 部署物「磁力铁蒺藜」heatcap「」不是整数，改用 Foundry 默认值
- 3479255 部署物「磁力铁蒺藜」save「」不是整数，改用 Foundry 默认值
- 3479255 部署物「磁力铁蒺藜」speed「」不是整数，改用 Foundry 默认值
- 3479255 部署物「磁力铁蒺藜」大小「null」不合法，改用 Foundry 默认值
- 3479255 部署物「磁力铁蒺藜」HP 为空，改用 Foundry 默认值
- ms_gs_myomuscular_reinforcement 缺少 license_id，按牌照「John Henry」补为 mf_gs_john_henry
- ms_gs_impact_harness 缺少 license_id，按牌照「John Henry」补为 mf_gs_john_henry
- ms_gs_hyperimpact_brachial_mods 缺少 license_id，按牌照「John Henry」补为 mf_gs_john_henry
- ms_gs_dynamite_drive_system 缺少 license_id，按牌照「John Henry」补为 mf_gs_john_henry
- ms_gs_utility_saws 缺少 license_id，按牌照「Volk」补为 mf_gs_volk
- ms_gs_burst_coat 缺少 license_id，按牌照「Volk」补为 mf_gs_volk
- ms_gs_boarkiller_reflex_module 缺少 license_id，按牌照「Volk」补为 mf_gs_volk
- ms_gs_short-life_shielder_systems 缺少 license_id，按牌照「Bunyan」补为 mf_gs_bunyan
- ms_gs_pontchartrain_entrenchment_tool 缺少 license_id，按牌照「Bunyan」补为 mf_gs_bunyan
- ms_gs_bulk_plating 缺少 license_id，按牌照「Bunyan」补为 mf_gs_bunyan
- ms_gs_rocky_mountain_defense_drone 缺少 license_id，按牌照「Bunyan」补为 mf_gs_bunyan
- ms_gs_full_mobility_rig 缺少 license_id，按牌照「Jack」补为 liminalspace_moandsalt_jack
- ms_gs_landspinner_secondary_mobility_modifications 缺少 license_id，按牌照「Jack」补为 liminalspace_moandsalt_jack
- ms_gs_predictive_hunting_beacon 缺少 license_id，按牌照「Jack」补为 liminalspace_moandsalt_jack
- ms_gs_scathach_class_demi-intellect 缺少 license_id，按牌照「Jack」补为 liminalspace_moandsalt_jack
- ms_gs_jump_drone 缺少 license_id，按牌照「Dorothy」补为 mf_gs_dorothy
- ms_gs_armorer_drone 缺少 license_id，按牌照「Dorothy」补为 mf_gs_dorothy
- ms_gs_nanite_bolt 缺少 license_id，按牌照「Dorothy」补为 mf_gs_dorothy
- ms_gs_ardent_charges 缺少 license_id，按牌照「Dorothy」补为 mf_gs_dorothy
- ms_gs_armorcladding_foundry 缺少 license_id，按牌照「Noel」补为 mf_gs_noel
- ms_gs_overboost_drone 缺少 license_id，按牌照「Noel」补为 mf_gs_noel
- ms_gs_overdress_drone 缺少 license_id，按牌照「Noel」补为 mf_gs_noel
- ms_gs_iron_will 缺少 license_id，按牌照「Noel」补为 mf_gs_noel
- ms_gs_octocamo_ghillie 缺少 license_id，按牌照「Anansi」补为 mf_gs_anansi
- ms_gs_trick_charges 缺少 license_id，按牌照「Anansi」补为 mf_gs_anansi
- ms_gs_gumdoll-class_holocaster 缺少 license_id，按牌照「Anansi」补为 mf_gs_anansi
- ms_gs_ascalon_engines 缺少 license_id，按牌照「Orlando」补为 mf_gs_orlando
- ms_gs_furioso_myomusculature 缺少 license_id，按牌照「Orlando」补为 mf_gs_orlando
- ms_gs_dogfighting_beacon 缺少 license_id，按牌照「Orlando」补为 mf_gs_orlando
- ms_gs_wild_bronco_reflex_module 缺少 license_id，按牌照「Max」补为 mf_gs_max
- ms_gs_brawler_caging 缺少 license_id，按牌照「Max」补为 mf_gs_max
- ms_gs_wild_child_reflex_booster 缺少 license_id，按牌照「Max」补为 mf_gs_max
- ms_gs_nitro_charger 缺少 license_id，按牌照「Max」补为 mf_gs_max
- ms_gs_foundational_mirror_logic 缺少 license_id，按牌照「Scheherazade」补为 mf_gs_scheherazade
- ms_gs_sandstorm_charges 缺少 license_id，按牌照「Scheherazade」补为 mf_gs_scheherazade
- ms_gs_displacement_mirrors 缺少 license_id，按牌照「Scheherazade」补为 mf_gs_scheherazade
- ms_gs_mirror-logic_charges 缺少 license_id，按牌照「Scheherazade」补为 mf_gs_scheherazade
- ms_gs_dinazade_class_nhp 缺少 license_id，按牌照「Scheherazade」补为 mf_gs_scheherazade
- short-rim_ms_rubblemaker-cannonade 缺少 license_id，按牌照「ROBERTS」补为 short-rim_mf_roberts
- short-rim_ms_battery-configuration 缺少 license_id，按牌照「ROBERTS」补为 short-rim_mf_roberts
- short-rim_ms_lightsout-suite 缺少 license_id，按牌照「SULPHUR」补为 short-rim_mf_sulphur
- short-rim_ms_siren-drone 缺少 license_id，按牌照「SULPHUR」补为 short-rim_mf_sulphur
- short-rim_ms_siren-drone 部署物「塞壬无人机」redeploy quick → Quick
- short-rim_ms_blackout-drone 缺少 license_id，按牌照「SULPHUR」补为 short-rim_mf_sulphur
- short-rim_ms_blackout-drone 部署物「黑幕无人机」redeploy quick → Quick
- short-rim_ms_SELENE-class-nhp 缺少 license_id，按牌照「SULPHUR」补为 short-rim_mf_sulphur
- short-rim_ms_ironseeker-armor 缺少 license_id，按牌照「RUST MONSTER」补为 short-rim_mf_rustmonster
- short-rim_ms_10destone-suite 缺少 license_id，按牌照「RUST MONSTER」补为 short-rim_mf_rustmonster
- short-rim_ms_override-aura 缺少 license_id，按牌照「RUST MONSTER」补为 short-rim_mf_rustmonster
- short-rim_ms_ozymandias-class-nhp 缺少 license_id，按牌照「RUST MONSTER」补为 short-rim_mf_rustmonster
- short-rim_ms_coolant-shield-infusion 缺少 license_id，按牌照「HARUNOBU」补为 short-rim_mf_harunobu
- short-rim_ms_cooperative-shield 缺少 license_id，按牌照「HARUNOBU」补为 short-rim_mf_harunobu
- short-rim_ms_brilliant-aegis 缺少 license_id，按牌照「HARUNOBU」补为 short-rim_mf_harunobu
- short-rim_ms_guardian-engagement-suite 缺少 license_id，按牌照「HARUNOBU」补为 short-rim_mf_harunobu
- short-rim_ms_brynhildr-class-nhp 缺少 license_id，按牌照「HARUNOBU」补为 short-rim_mf_harunobu
- short-rim_ms_marshal-module 缺少 license_id，按牌照「HEREWARD」补为 short-rim_mf_hereward
- short-rim_ms_phalanx-auto-coordinator 缺少 license_id，按牌照「HEREWARD」补为 short-rim_mf_hereward
- short-rim_ms_linebreaker-pulse 缺少 license_id，按牌照「HEREWARD」补为 short-rim_mf_hereward
- short-rim_ms_pinata-drone 缺少 license_id，按牌照「HICKOK」补为 short-rim_mf_hickok
- short-rim_ms_corrective-positioning-suite 缺少 license_id，按牌照「HICKOK」补为 short-rim_mf_hickok
- short-rim_ms_ullr-class-nhp 缺少 license_id，按牌照「HICKOK」补为 short-rim_mf_hickok
- short-rim_ms_adaptive-shroud 缺少 license_id，按牌照「HONG」补为 short-rim_mf_hong
- short-rim_ms_nanite-charges 缺少 license_id，按牌照「HONG」补为 short-rim_mf_hong
- short-rim_ms_seismic-sensors 缺少 license_id，按牌照「HONG」补为 short-rim_mf_hong
- short-rim_ms_signal-scrambler-field 缺少 license_id，按牌照「HONG」补为 short-rim_mf_hong
- short-rim_ms_recursive-thermoreceptive-ping 缺少 license_id，按牌照「HONG」补为 short-rim_mf_hong
- short-rim_ms_fatigue-field 缺少 license_id，按牌照「KELLY」补为 liminalspace_moandsalt_kelly
- short-rim_ms_unyielding-combat-sheathe 缺少 license_id，按牌照「KELLY」补为 liminalspace_moandsalt_kelly
- short-rim_ms_redistributable-plating 缺少 license_id，按牌照「KELLY」补为 liminalspace_moandsalt_kelly
- short-rim_ms_slide-hide-subroutines 缺少 license_id，按牌照「MOREIRA」补为 short-rim_mf_moreira
- short-rim_ms_springboard-module 缺少 license_id，按牌照「MOREIRA」补为 short-rim_mf_moreira
- short-rim_ms_automatic-escape-subsystems 缺少 license_id，按牌照「MOREIRA」补为 short-rim_mf_moreira
- short-rim_ms_lighthouse-drone 缺少 license_id，按牌照「OAKLEY」补为 short-rim_mf_oakley
- short-rim_ms_lighthouse-drone 部署物「灯塔无人机」redeploy quick → Quick
- short-rim_ms_trickshot-suite 缺少 license_id，按牌照「OAKLEY」补为 short-rim_mf_oakley
- short-rim_ms_electrified-razorwire 缺少 license_id，按牌照「SARADIEL」补为 short-rim_mf_saradiel
- short-rim_ms_sympathetic-mag-lock 缺少 license_id，按牌照「SARADIEL」补为 short-rim_mf_saradiel
- short-rim_ms_emergency-shock 缺少 license_id，按牌照「SARADIEL」补为 short-rim_mf_saradiel
- short-rim_ms_magnetic-fracture-induction 缺少 license_id，按牌照「SARADIEL」补为 short-rim_mf_saradiel
- short-rim_ms_HEPHAESTUS-class-nhp 缺少 license_id，按牌照「SARADIEL」补为 short-rim_mf_saradiel
- ms_wall_of_blades 缺少 license_id，按牌照「ACASTUS」补为 ic_acastus
- ms_reaper_stride 缺少 license_id，按牌照「ACASTUS」补为 ic_acastus
- ms_pseudo_vault 缺少 license_id，按牌照「ACASTUS」补为 ic_acastus
- ms_field_maintenance_suite 缺少 license_id，按牌照「ARGUS」补为 ic_argus
- ms_telescopic_stilts 缺少 license_id，按牌照「ARGUS」补为 ic_argus
- ms_advanced_drone_upgrade 缺少 license_id，按牌照「ARGUS」补为 ic_argus
- ms_chrono_anchor 缺少 license_id，按牌照「ATALANTA」补为 ic_atalanta
- ms_stasis_trauma_response 缺少 license_id，按牌照「ATALANTA」补为 ic_atalanta
- ms_timestream_shredder 缺少 license_id，按牌照「ATALANTA」补为 ic_atalanta
- ms_kairos_class_nhp 缺少 license_id，按牌照「ATALANTA」补为 ic_atalanta
- ms_anticipatory_reactor_shielding 缺少 license_id，按牌照「CORONUS」补为 ic_coronus
- ms_misfortune_casino_suite 缺少 license_id，按牌照「CORONUS」补为 ic_coronus
- ms_last_gamble 缺少 license_id，按牌照「CORONUS」补为 ic_coronus
- ms_reflex_booster 缺少 license_id，按牌照「HERACLES」补为 ic_heracles
- ms_system_ripper 缺少 license_id，按牌照「HERACLES」补为 ic_heracles
- ms_vamp_coolant_siphon 缺少 license_id，按牌照「HERACLES」补为 ic_heracles
- ms_adonis_exo_plating 缺少 license_id，按牌照「HERACLES」补为 ic_heracles
- ms_cushioned_cockpit 缺少 license_id，按牌照「NESTOR」补为 ic_nestor
- ms_trajectory_reconstruction_matrix 缺少 license_id，按牌照「NESTOR」补为 ic_nestor
- ms_pylos_class_nhp 缺少 license_id，按牌照「NESTOR」补为 ic_nestor
- ms_overarching_principles 缺少 license_id，按牌照「ORPHEUS」补为 ic_orpheus
- ms_systemic_ambivalence 缺少 license_id，按牌照「ORPHEUS」补为 ic_orpheus
- ms_near_threat_spring_actuators 缺少 license_id，按牌照「ORPHEUS」补为 ic_orpheus
- ms_crowning_ceremony 缺少 license_id，按牌照「ORPHEUS」补为 ic_orpheus
- ms_cube_injection 缺少 license_id，按牌照「ORPHEUS」补为 ic_orpheus
- ms_reactor_failsafe 缺少 license_id，按牌照「POLLUX」补为 ic_pollux
- ms_external_coolant_ports 缺少 license_id，按牌照「POLLUX」补为 ic_pollux
- ms_solstice_shield 缺少 license_id，按牌照「POLLUX」补为 ic_pollux
- ms_refractor_drone 缺少 license_id，按牌照「POLLUX」补为 ic_pollux
- ms_castor_class_nhp 缺少 license_id，按牌照「POLLUX」补为 ic_pollux
- ms_resonance_shard_charges 缺少 license_id，按牌照「THESEUS」补为 ic_theseus
- ms_satic_conductor_coils 缺少 license_id，按牌照「THESEUS」补为 ic_theseus
- ms_integrated_latticework 缺少 license_id，按牌照「THESEUS」补为 ic_theseus
- ms_helios_prism_array 缺少 license_id，按牌照「THESEUS」补为 ic_theseus
- ms_hoplon_class_nhp 缺少 license_id，按牌照「THESEUS」补为 ic_theseus
- wz-fireports 缺少 license_id，按牌照「KS-1 BROWN GOOSE」补为 wz_ks-1
- wz-deflection-plating 缺少 license_id，按牌照「KS-1 BROWN GOOSE」补为 wz_ks-1
- wz-schurzen 缺少 license_id，按牌照「KS-1 BROWN GOOSE」补为 wz_ks-1
- wz-multispectral-iff-processors 缺少 license_id，按牌照「KS-1 BROWN GOOSE」补为 wz_ks-1
- wz-babka-compcon 缺少 license_id，按牌照「KS-1 BROWN GOOSE」补为 wz_ks-1
- wz-casing-thermal-sinks 缺少 license_id，按牌照「KS-2 PINK DISK」补为 wz_ks-2
- wz-mewa-rangefinder-uplink 缺少 license_id，按牌照「KS-2 PINK DISK」补为 wz_ks-2
- wz-brunchmuller-fire-control 缺少 license_id，按牌照「KS-2 PINK DISK」补为 wz_ks-2
- wz-uc 缺少 license_id，按牌照「KS-3 PURPLE FLYTRAP」补为 wz_ks-3
- wz-itegrated-ammo-printers 缺少 license_id，按牌照「KS-3 PURPLE FLYTRAP」补为 wz_ks-3
- wz-integrated-weapon-printer 缺少 license_id，按牌照「KS-3 PURPLE FLYTRAP」补为 wz_ks-3
- wz-mob-ruler 缺少 license_id，按牌照「KS-3 PURPLE FLYTRAP」补为 wz_ks-3
- wz-electrostatic-purge 缺少 license_id，按牌照「KS-4 VIOLET COURAGE」补为 wz_ks-4
- wz-electrostatic-inverter 缺少 license_id，按牌照「KS-4 VIOLET COURAGE」补为 wz_ks-4
- wz-carbide-halny 缺少 license_id，按牌照「KS-4 VIOLET COURAGE」补为 wz_ks-4
- wz-electrostatic-blitz 缺少 license_id，按牌照「KS-4 VIOLET COURAGE」补为 wz_ks-4
- wz-wurtzite-seeding-system 缺少 license_id，按牌照「KS-4 VIOLET COURAGE」补为 wz_ks-4
- wz-blister-charges 缺少 license_id，按牌照「KS-5 BLUE LAKE」补为 wz_ks-5
- wz-extensible-armatures 缺少 license_id，按牌照「KS-5 BLUE LAKE」补为 wz_ks-5
- wz-polewnik-shock-absorption-array 缺少 license_id，按牌照「KS-5 BLUE LAKE」补为 wz_ks-5
- wz-polewnik-boost-launcher 缺少 license_id，按牌照「KS-5 BLUE LAKE」补为 wz_ks-5
- wz-chamiec-ux-scrambler 缺少 license_id，按牌照「KS-6 RED YOKE」补为 wz_ks-6
- wz-shos 缺少 license_id，按牌照「KS-6 RED YOKE」补为 wz_ks-6
- wz-distributed-processor-tap 缺少 license_id，按牌照「KS-6 RED YOKE」补为 wz_ks-6
- wz-cs-woodpecker-algorithms 缺少 license_id，按牌照「KS-6 RED YOKE」补为 wz_ks-6
- wz-collapsible-magazine 缺少 license_id，按牌照「TR-8 BLACK AMBASSADOR」补为 wz_tr-8
- wz-ceramic-microcapacitor 缺少 license_id，按牌照「TR-8 BLACK AMBASSADOR」补为 wz_tr-8
- wz-magnetic-arc-plating 缺少 license_id，按牌照「TR-8 BLACK AMBASSADOR」补为 wz_tr-8
- wz-vaporizer-engine 缺少 license_id，按牌照「TR-8 BLACK AMBASSADOR」补为 wz_tr-8
- wz-fence-drones 缺少 license_id，按牌照「TR-9 GREEN PRAISE」补为 wz_tr-9
- wz-heavy-drone-frames 缺少 license_id，按牌照「TR-9 GREEN PRAISE」补为 wz_tr-9
- wz-beam-drones 缺少 license_id，按牌照「TR-9 GREEN PRAISE」补为 wz_tr-9
- wz-harmonic-inductor 缺少 license_id，按牌照「TR-9 GREEN PRAISE」补为 wz_tr-9
- wz-mole-miner-turret 缺少 license_id，按牌照「TR-9 GREEN PRAISE」补为 wz_tr-9
- wz-seismic-microcharges 缺少 license_id，按牌照「TR-9 GREEN PRAISE」补为 wz_tr-9
- wz-shift-gears 缺少 license_id，按牌照「TR-10 INDIGO DREAM」补为 wz_tr-10
- wz-road-warrior 缺少 license_id，按牌照「TR-10 INDIGO DREAM」补为 wz_tr-10
- wz-torque-convertors 缺少 license_id，按牌照「TR-10 INDIGO DREAM」补为 wz_tr-10
- wz-stosstaktik 缺少 license_id，按牌照「TR-10 INDIGO DREAM」补为 wz_tr-10
- wz-spineless-construction 缺少 license_id，按牌照「TR-11 JADE CLIPPER」补为 wz_tr-11
- wz-zischagge-plate 缺少 license_id，按牌照「TR-11 JADE CLIPPER」补为 wz_tr-11
- wz-countermeasure-analytics 缺少 license_id，按牌照「TR-11 JADE CLIPPER」补为 wz_tr-11
- wz-concussion-hydraulics 缺少 license_id，按牌照「TR-11 JADE CLIPPER」补为 wz_tr-11
- wz-ablative-teleporter 缺少 license_id，按牌照「TR-12 YELLOW HYPOTHESIS」补为 wz_tr-12
- wz-ideal-romantic-scrapcode 缺少 license_id，按牌照「TR-12 YELLOW HYPOTHESIS」补为 wz_tr-12
- wz-svejk 缺少 license_id，按牌照「TR-12 YELLOW HYPOTHESIS」补为 wz_tr-12
- reinforced_sub-dermal_plating 缺少 license_id，按牌照「IBUTHO」补为 MFC_IBUTHO
- ingoma 缺少 license_id，按牌照「IBUTHO」补为 MFC_IBUTHO
- the_crushing 缺少 license_id，按牌照「IBUTHO」补为 MFC_IBUTHO
- project_the_ikanda 缺少 license_id，按牌照「IBUTHO」补为 MFC_IBUTHO
- mfc_pillars_of_mfecane 缺少 license_id，按牌照「AMADLOZI」补为 MFC_AMADLOZI
- mfc_terraforming_engines 缺少 license_id，按牌照「AMADLOZI」补为 MFC_AMADLOZI
- mfc_creation_directive:Gravity Isolation 缺少 license_id，按牌照「AMADLOZI」补为 MFC_AMADLOZI
- mfc_beckon_emva_kwempilo 缺少 license_id，按牌照「AMADLOZI」补为 MFC_AMADLOZI
- mfc_bend_the_knee 缺少 license_id，按牌照「CETSHWAYO」补为 MFC_CETSHWAYO
- mfc_release_the_bulls 缺少 license_id，按牌照「CETSHWAYO」补为 MFC_CETSHWAYO
- mfc_reactionry_reposition_thrusters 缺少 license_id，按牌照「GROOTSLANG」补为 MFC_GROOTSLANG
- mfc_self_guiding_combat_shielding 缺少 license_id，按牌照「GROOTSLANG」补为 MFC_GROOTSLANG
- mfc_self_guiding_combat_shielding「DEPLOY」动作类型 quick → Quick
- mfc_self_guiding_combat_shielding「RECALL」动作类型 protocol → Protocol
- mfc_self_guiding_combat_shielding「REBUILD」动作类型 free → Free
- mfc_glitch_pulse_wave 缺少 license_id，按牌照「GROOTSLANG」补为 MFC_GROOTSLANG
- mfc_mfecane's_stamina:_continue_till_they_break 缺少 license_id，按牌照「GROOTSLANG」补为 MFC_GROOTSLANG
- NWW_systems_reinforced_personal_drone 部署物「强化个人无人机」heatcap「」不是整数，改用 Foundry 默认值
- NWW_systems_reinforced_personal_drone 部署物「强化个人无人机」save「」不是整数，改用 Foundry 默认值
- NWW_systems_reinforced_personal_drone 部署物「强化个人无人机」speed「」不是整数，改用 Foundry 默认值
- NWW_systems_smartfire_intercept_drone 部署物「智火拦截无人机」armor「」不是整数，改用 Foundry 默认值
- NWW_systems_smartfire_intercept_drone 部署物「智火拦截无人机」heatcap「」不是整数，改用 Foundry 默认值
- NWW_systems_smartfire_intercept_drone 部署物「智火拦截无人机」save「」不是整数，改用 Foundry 默认值
- NWW_systems_smartfire_intercept_drone 部署物「智火拦截无人机」speed「」不是整数，改用 Foundry 默认值
- NWW_systems_botfly_drone 部署物「肤蝇无人机」heatcap「」不是整数，改用 Foundry 默认值
- NWW_systems_botfly_drone 部署物「肤蝇无人机」save「」不是整数，改用 Foundry 默认值
- NWW_systems_botfly_drone 部署物「肤蝇无人机」speed「」不是整数，改用 Foundry 默认值
- NWW_systems_backpacker_drone 部署物「背包客无人机」armor「」不是整数，改用 Foundry 默认值
- NWW_systems_backpacker_drone 部署物「背包客无人机」heatcap「」不是整数，改用 Foundry 默认值
- NWW_systems_backpacker_drone 部署物「背包客无人机」save「」不是整数，改用 Foundry 默认值
- NWW_systems_backpacker_drone 部署物「背包客无人机」speed「」不是整数，改用 Foundry 默认值
- NWW_systems_"skeleton_crew"_subalterns 部署物「“骷髅班底”次级体」armor「」不是整数，改用 Foundry 默认值
- NWW_systems_"skeleton_crew"_subalterns 部署物「“骷髅班底”次级体」heatcap「」不是整数，改用 Foundry 默认值
- NWW_systems_"skeleton_crew"_subalterns 部署物「“骷髅班底”次级体」save「」不是整数，改用 Foundry 默认值
- NWW_systems_"skeleton_crew"_subalterns 部署物「“骷髅班底”次级体」speed「」不是整数，改用 Foundry 默认值
- NWW_systems_gravity_latch 部署物「引力井」armor「」不是整数，改用 Foundry 默认值
- NWW_systems_gravity_latch 部署物「引力井」evasion「」不是整数，改用 Foundry 默认值
- NWW_systems_gravity_latch 部署物「引力井」edef「」不是整数，改用 Foundry 默认值
- NWW_systems_gravity_latch 部署物「引力井」heatcap「」不是整数，改用 Foundry 默认值
- NWW_systems_gravity_latch 部署物「引力井」save「」不是整数，改用 Foundry 默认值
- NWW_systems_gravity_latch 部署物「引力井」speed「」不是整数，改用 Foundry 默认值
- NWW_systems_gravity_latch 部署物「引力井」HP 为空，改用 Foundry 默认值
- NWW_systems_sonar_charges 部署物「回波地雷」armor「」不是整数，改用 Foundry 默认值
- NWW_systems_sonar_charges 部署物「回波地雷」evasion「」不是整数，改用 Foundry 默认值
- NWW_systems_sonar_charges 部署物「回波地雷」edef「」不是整数，改用 Foundry 默认值
- NWW_systems_sonar_charges 部署物「回波地雷」heatcap「」不是整数，改用 Foundry 默认值
- NWW_systems_sonar_charges 部署物「回波地雷」save「」不是整数，改用 Foundry 默认值
- NWW_systems_sonar_charges 部署物「回波地雷」speed「」不是整数，改用 Foundry 默认值
- NWW_systems_sonar_charges 部署物「回波地雷」HP 为空，改用 Foundry 默认值
- DeadRings_systems_disruption_field_generator 部署物「扰乱力场发生器」armor「」不是整数，改用 Foundry 默认值
- DeadRings_systems_disruption_field_generator 部署物「扰乱力场发生器」evasion「」不是整数，改用 Foundry 默认值
- DeadRings_systems_disruption_field_generator 部署物「扰乱力场发生器」edef「」不是整数，改用 Foundry 默认值
- DeadRings_systems_disruption_field_generator 部署物「扰乱力场发生器」heatcap「」不是整数，改用 Foundry 默认值
- DeadRings_systems_disruption_field_generator 部署物「扰乱力场发生器」save「」不是整数，改用 Foundry 默认值
- DeadRings_systems_disruption_field_generator 部署物「扰乱力场发生器」speed「」不是整数，改用 Foundry 默认值
- DeadRings_systems_barbed_autosweeper 部署物「清扫无人机」armor「」不是整数，改用 Foundry 默认值
- DeadRings_systems_barbed_autosweeper 部署物「清扫无人机」heatcap「」不是整数，改用 Foundry 默认值
- DeadRings_systems_barbed_autosweeper 部署物「清扫无人机」save「」不是整数，改用 Foundry 默认值
- DeadRings_systems_barbed_autosweeper 部署物「清扫无人机」speed「」不是整数，改用 Foundry 默认值
- DeadRings_systems_titan_drone 部署物「泰坦无人机」armor「」不是整数，改用 Foundry 默认值
- DeadRings_systems_titan_drone 部署物「泰坦无人机」heatcap「」不是整数，改用 Foundry 默认值
- DeadRings_systems_titan_drone 部署物「泰坦无人机」save「」不是整数，改用 Foundry 默认值
- DeadRings_systems_titan_drone 部署物「泰坦无人机」speed「」不是整数，改用 Foundry 默认值
- bnd_claptrap 部署物「响板陷阱」armor「」不是整数，改用 Foundry 默认值
- bnd_claptrap 部署物「响板陷阱」heatcap「」不是整数，改用 Foundry 默认值
- bnd_claptrap 部署物「响板陷阱」save「」不是整数，改用 Foundry 默认值
- bnd_claptrap 部署物「响板陷阱」speed「」不是整数，改用 Foundry 默认值
- bnd_osun_subaltern_squad 部署物「OS-Un 次级体班组」armor「」不是整数，改用 Foundry 默认值
- bnd_osun_subaltern_squad 部署物「OS-Un 次级体班组」heatcap「」不是整数，改用 Foundry 默认值
- bnd_osun_subaltern_squad 部署物「OS-Un 次级体班组」save「」不是整数，改用 Foundry 默认值
- bnd_osun_subaltern_squad 部署物「OS-Un 次级体班组」speed「」不是整数，改用 Foundry 默认值
- bnd_powder_monkey_ammo_depot 部署物「“火药猴”弹药库」armor「」不是整数，改用 Foundry 默认值
- bnd_powder_monkey_ammo_depot 部署物「“火药猴”弹药库」heatcap「」不是整数，改用 Foundry 默认值
- bnd_powder_monkey_ammo_depot 部署物「“火药猴”弹药库」save「」不是整数，改用 Foundry 默认值
- bnd_powder_monkey_ammo_depot 部署物「“火药猴”弹药库」speed「」不是整数，改用 Foundry 默认值
- bnd_salvager_drone 部署物「打捞无人机」armor「」不是整数，改用 Foundry 默认值
- bnd_salvager_drone 部署物「打捞无人机」heatcap「」不是整数，改用 Foundry 默认值
- bnd_salvager_drone 部署物「打捞无人机」save「」不是整数，改用 Foundry 默认值
- bnd_shackle_drone 部署物「枷锁无人机」armor「」不是整数，改用 Foundry 默认值
- bnd_shackle_drone 部署物「枷锁无人机」heatcap「」不是整数，改用 Foundry 默认值
- bnd_shackle_drone 部署物「枷锁无人机」save「」不是整数，改用 Foundry 默认值
- bnd_charging_nexus 部署物「充能中枢」armor「」不是整数，改用 Foundry 默认值
- bnd_charging_nexus 部署物「充能中枢」heatcap「」不是整数，改用 Foundry 默认值
- bnd_charging_nexus 部署物「充能中枢」save「」不是整数，改用 Foundry 默认值
- bnd_charging_nexus 部署物「充能中枢」speed「」不是整数，改用 Foundry 默认值
- bnd_turul_drone 部署物「图鲁尔无人机」armor「」不是整数，改用 Foundry 默认值
- bnd_turul_drone 部署物「图鲁尔无人机」heatcap「」不是整数，改用 Foundry 默认值
- bnd_turul_drone 部署物「图鲁尔无人机」save「」不是整数，改用 Foundry 默认值
- bnd_thumper 部署物「震地桩」armor「」不是整数，改用 Foundry 默认值
- bnd_thumper 部署物「震地桩」heatcap「」不是整数，改用 Foundry 默认值
- bnd_thumper 部署物「震地桩」save「」不是整数，改用 Foundry 默认值
- bnd_thumper 部署物「震地桩」speed「」不是整数，改用 Foundry 默认值
- PPMC_CPNS 缺少 license_id，按牌照「OSEBERG」补为 PPMC_oseberg
- PPMC_Neurocognitive_failsafes 缺少 license_id，按牌照「OSEBERG」补为 PPMC_oseberg
- PPMC_impairment_accentuator 缺少 license_id，按牌照「KURGAN」补为 PPMC_kurgan
- PPMC_echolocation_beacon 缺少 license_id，按牌照「KURGAN」补为 PPMC_kurgan
- PPMC_tremor_resonance 缺少 license_id，按牌照「KURGAN」补为 PPMC_kurgan
- PPMC_blink_space_holster 缺少 license_id，按牌照「OSSUARY」补为 PPMC_ossuary
- PPMC_reactor_clash 缺少 license_id，按牌照「OSSUARY」补为 PPMC_ossuary
- PPMC_servo-redistribution_protocols 缺少 license_id，按牌照「OSSUARY」补为 PPMC_ossuary
- PPMC_femoral-tibial_Servo Shunt 缺少 license_id，按牌照「OSSUARY」补为 PPMC_ossuary
- PPMC_pneumatic_charges 缺少 license_id，按牌照「DAKHMA」补为 PPMC_dakhma
- PPMC_sky_burrial 缺少 license_id，按牌照「DAKHMA」补为 PPMC_dakhma
- PPMC_icarus_fall 缺少 license_id，按牌照「DAKHMA」补为 PPMC_dakhma
- PPMC_thief_suite_1 缺少 license_id，按牌照「THOLOS」补为 PPMC_tholos
- PPMC_pest_drone 缺少 license_id，按牌照「THOLOS」补为 PPMC_tholos
- PPMC_martyr's_shield 缺少 license_id，按牌照「THOLOS」补为 PPMC_tholos
- PPMC_redrum_stims 缺少 license_id，按牌照「THOLOS」补为 PPMC_tholos
- PPMC_thief_suite_2 缺少 license_id，按牌照「THOLOS」补为 PPMC_tholos
- PPMC_call_of_the_dead 缺少 license_id，按牌照「GRAVE HOPPER」补为 PPMC_grave_hopper
- PPMC_wreck_manipulators 缺少 license_id，按牌照「GRAVE HOPPER」补为 PPMC_grave_hopper
- PPMC_wreck_salience_spoofer 缺少 license_id，按牌照「GRAVE HOPPER」补为 PPMC_grave_hopper
- PPMC_charon-class_NHP 缺少 license_id，按牌照「GRAVE HOPPER」补为 PPMC_grave_hopper
- PPMC_reflexive_tibial_servo_shunt 缺少 license_id，按牌照「GRAVE HOPPER」补为 PPMC_grave_hopper
- fgto_forced_combustion 缺少 license_id，按牌照「PYRE」补为 fgto_pyre
- fgto_conflagration_of_purpose 缺少 license_id，按牌照「PYRE」补为 fgto_pyre
- PPMC_phlegethon_class_nhp 缺少 license_id，按牌照「PYRE」补为 fgto_pyre
- azai_dirty_dncr_charges 缺少 license_id，按牌照「CLIO」补为 aza_clio
- azai_a*_mood_effector 缺少 license_id，按牌照「CLIO」补为 aza_clio
- azai_elvis_class_nhp 缺少 license_id，按牌照「CLIO」补为 aza_clio
- azai_cupid_draw_back_your_bow 缺少 license_id，按牌照「ERATO」补为 aza_erato
- azai_let_me_love_you 缺少 license_id，按牌照「ERATO」补为 aza_erato
- azai_diana_class_nhp 缺少 license_id，按牌照「ERATO」补为 aza_erato
- azai_love_shack 缺少 license_id，按牌照「ERATO」补为 aza_erato
- azai_breath_compensators 缺少 license_id，按牌照「CALLIOPE」补为 azai_calliope
- azai_ode_to_victory 缺少 license_id，按牌照「CALLIOPE」补为 azai_calliope
- azai_gwar_class_nhp 缺少 license_id，按牌照「CALLIOPE」补为 azai_calliope
- azai_vangelis_tightbeam_overrrides 缺少 license_id，按牌照「URANIA」补为 azai_urania
- azai_synchrotron_pyrotechnics 缺少 license_id，按牌照「URANIA」补为 azai_urania
- azai_shielded_by_the_art_of_noise 缺少 license_id，按牌照「URANIA」补为 azai_urania
- azai_active_dazzle_camouflage 缺少 license_id，按牌照「URANIA」补为 azai_urania
- azai_jarre_class_nhp 缺少 license_id，按牌照「URANIA」补为 azai_urania
- azai_osu_stack 缺少 license_id，按牌照「TERPSICHORE」补为 azai_terpsichore
- azai_pompom_relays 缺少 license_id，按牌照「TERPSICHORE」补为 azai_terpsichore
- azai_master_of_ceremonies 缺少 license_id，按牌照「TERPSICHORE」补为 azai_terpsichore
- azai_meatloaf_class_nhp 缺少 license_id，按牌照「TERPSICHORE」补为 azai_terpsichore
- azai_heart_tap 缺少 license_id，按牌照「MELPOMENE」补为 azai_melpomene
- azai_wall_of_rain 缺少 license_id，按牌照「MELPOMENE」补为 azai_melpomene
- azai_cathartic_link 缺少 license_id，按牌照「MELPOMENE」补为 azai_melpomene
- azai_tower_of_song 缺少 license_id，按牌照「MELPOMENE」补为 azai_melpomene
- azai_midnight_class_nhp 缺少 license_id，按牌照「MELPOMENE」补为 azai_melpomene
- azai_brave_little_solider 缺少 license_id，按牌照「THALIA」补为 azai_thalia
- azai_put_the_hammer_down 缺少 license_id，按牌照「THALIA」补为 azai_thalia
- azai_acoustic_reinforcement 缺少 license_id，按牌照「THALIA」补为 azai_thalia
- azai_frankie_class_nhp 缺少 license_id，按牌照「THALIA」补为 azai_thalia
- fgto_rapid_deploy_ceramics 缺少 license_id，按牌照「CALAIS」补为 fgto_calais
- fgto_lachryma_nanite_canisters 缺少 license_id，按牌照「CALAIS」补为 fgto_calais
- fgto_hellbreacher_bunker 缺少 license_id，按牌照「CALAIS」补为 fgto_calais
- fgto_heartspike_v2 缺少 license_id，按牌照「ADONIS」补为 fgto_adonis
- fgto_beauty_of_form 缺少 license_id，按牌照「ADONIS」补为 fgto_adonis
- fgto_fracton_barrier 缺少 license_id，按牌照「ADONIS」补为 fgto_adonis
- fgto_saraswati-class_nhp 缺少 license_id，按牌照「ADONIS」补为 fgto_adonis
- fgto_hypnospangle_weave 缺少 license_id，按牌照「ADONIS」补为 fgto_adonis
- fgto_fungal_overgrowth 缺少 license_id，按牌照「MENDEL」补为 fgto_mendel
- fgto_directed_mycelial_barriers 缺少 license_id，按牌照「MENDEL」补为 fgto_mendel
- fgto_fungal_infestation_primers 缺少 license_id，按牌照「MENDEL」补为 fgto_mendel
- fgto_fudge_reality.exe 缺少 license_id，按牌照「DUNGEONMASTER」补为 fgto_dungeonmaster
- fgto_serene_eminence 缺少 license_id，按牌照「DUNGEONMASTER」补为 fgto_dungeonmaster
- fgto_dimensional_squash 缺少 license_id，按牌照「DUNGEONMASTER」补为 fgto_dungeonmaster
- fgto_dimensional_torus 缺少 license_id，按牌照「DUNGEONMASTER」补为 fgto_dungeonmaster
- fgto_worldgen 缺少 license_id，按牌照「DUNGEONMASTER」补为 fgto_dungeonmaster
- liminal_downfall_acedia_inertialfield 缺少 license_id，按牌照「ACEDIA」补为 liminal_downfall_acedia
- liminal_downfall_avarice_claymore 缺少 license_id，按牌照「AVARICE」补为 liminal_downfall_avarice
- liminal_downfall_avarice_impulsecharge 缺少 license_id，按牌照「AVARICE」补为 liminal_downfall_avarice
- liminal_downfall_avarice_remotedetonator 缺少 license_id，按牌照「AVARICE」补为 liminal_downfall_avarice
- liminal_downfall_avarice_legionnhp 缺少 license_id，按牌照「AVARICE」补为 liminal_downfall_avarice
- liminal_downfall_envy_passivereceivers 缺少 license_id，按牌照「ENVY」补为 liminal_downfall_envy
- liminal_downfall_envy_lidaremitters 缺少 license_id，按牌照「ENVY」补为 liminal_downfall_envy
- liminal_downfall_envy_jealousylockout 缺少 license_id，按牌照「ENVY」补为 liminal_downfall_envy
- liminal_downfall_envy_iffoverrides 缺少 license_id，按牌照「ENVY」补为 liminal_downfall_envy
- liminal_downfall_envy_muninnhp 缺少 license_id，按牌照「ENVY」补为 liminal_downfall_envy
- liminal_downfall_gluttony_blastplating 缺少 license_id，按牌照「GLUTTONY」补为 liminal_downfall_gluttony
- liminal_downfall_gluttony_reuptakechamber 缺少 license_id，按牌照「GLUTTONY」补为 liminal_downfall_gluttony
- liminal_downfall_gluttony_carrionsystem 缺少 license_id，按牌照「GLUTTONY」补为 liminal_downfall_gluttony
- liminal_downfall_lust_scramble 缺少 license_id，按牌照「LUST」补为 liminal_downfall_lust
- liminal_downfall_lust_monomania 缺少 license_id，按牌照「LUST」补为 liminal_downfall_lust
- liminal_downfall_lust_desiresuite 缺少 license_id，按牌照「LUST」补为 liminal_downfall_lust
- liminal_downfall_pride_cameradrone 缺少 license_id，按牌照「PRIDE」补为 liminal_downfall_pride
- liminal_downfall_pride_chromite 缺少 license_id，按牌照「PRIDE」补为 liminal_downfall_pride
- liminal_downfall_pride_uplinkarray 缺少 license_id，按牌照「PRIDE」补为 liminal_downfall_pride
- liminal_downfall_sloth_earthshakermodule 缺少 license_id，按牌照「SLOTH」补为 liminal_downfall_sloth
- liminal_downfall_sloth_guardianimpulse 缺少 license_id，按牌照「SLOTH」补为 liminal_downfall_sloth
- liminal_downfall_sloth_naptime 缺少 license_id，按牌照「SLOTH」补为 liminal_downfall_sloth
- liminal_downfall_wrath_chesssystem 缺少 license_id，按牌照「WRATH」补为 liminal_downfall_wrath
- liminal_downfall_wrath_expansioninclusionmodule 缺少 license_id，按牌照「WRATH」补为 liminal_downfall_wrath
- liminal_downfall_wrath_momentumcrash 缺少 license_id，按牌照「WRATH」补为 liminal_downfall_wrath
- liminalspace_moi_houdini_blackstoneupgrade 缺少 license_id，按牌照「HOUDINI」补为 liminalspace_moi_houdini
- liminalspace_moi_houdini_illusioncharges 缺少 license_id，按牌照「HOUDINI」补为 liminalspace_moi_houdini
- liminalspace_moi_houdini_illusioncharges 部署物「Recall Beacon」range 单对象转为数组
- liminalspace_moi_houdini_devantupgrade 缺少 license_id，按牌照「HOUDINI」补为 liminalspace_moi_houdini
- liminalspace_moi_houdini_showstopper 缺少 license_id，按牌照「HOUDINI」补为 liminalspace_moi_houdini
- liminalspace_moi_houdini_copperfieldupgrade 缺少 license_id，按牌照「HOUDINI」补为 liminalspace_moi_houdini
- liminalspace_moi_solomon_malphasdrone 缺少 license_id，按牌照「SOLOMON」补为 liminalspace_moi_solomon
- liminalspace_moi_solomon_phenexdrone 缺少 license_id，按牌照「SOLOMON」补为 liminalspace_moi_solomon
- liminalspace_moi_solomon_holywisdom 缺少 license_id，按牌照「SOLOMON」补为 liminalspace_moi_solomon
- liminalspace_moi_solomon_andromaliusdrone 缺少 license_id，按牌照「SOLOMON」补为 liminalspace_moi_solomon
- liminalspace_moi_zouyan_taintedelixirs 缺少 license_id，按牌照「ZOU YAN」补为 liminalspace_moi_zouyan
- liminalspace_moi_zouyan_tudigongterraformer 缺少 license_id，按牌照「ZOU YAN」补为 liminalspace_moi_zouyan
- liminalspace_moi_zouyan_waidanrepairhives 缺少 license_id，按牌照「ZOU YAN」补为 liminalspace_moi_zouyan
- liminalspace_moi_zouyan_changenhp 缺少 license_id，按牌照「ZOU YAN」补为 liminalspace_moi_zouyan
- liminalspace_moi_amakusa_saviormodule 缺少 license_id，按牌照「AMAKUSA」补为 liminalspace_moi_amakusa
- liminalspace_moi_amakusa_hypostasisbanner 缺少 license_id，按牌照「AMAKUSA」补为 liminalspace_moi_amakusa
- liminalspace_moi_amakusa_kannonnhp 缺少 license_id，按牌照「AMAKUSA」补为 liminalspace_moi_amakusa
- liminalspace_moi_medea_goldenfleece 缺少 license_id，按牌照「MEDEA」补为 liminalspace_moi_medea
- liminalspace_moi_medea_aeosdrone 缺少 license_id，按牌照「MEDEA」补为 liminalspace_moi_medea
- liminalspace_moi_medea_lastdancemodule 缺少 license_id，按牌照「MEDEA」补为 liminalspace_moi_medea
- liminalspace_moi_medea_theseusharassmentpattern 缺少 license_id，按牌照「MEDEA」补为 liminalspace_moi_medea
- liminalspace_moi_nimue_kipupgyroenhancements 缺少 license_id，按牌照「NIMUE」补为 liminalspace_moi_nimue
- liminalspace_moi_nimue_fethfiada 缺少 license_id，按牌照「NIMUE」补为 liminalspace_moi_nimue
- liminalspace_moi_nimue_hydromancyblinkspaceinundator 缺少 license_id，按牌照「NIMUE」补为 liminalspace_moi_nimue
- liminalspace_moi_ptolemy_akashiccharges 缺少 license_id，按牌照「PTOLEMY」补为 liminalspace_moi_ptolemy
- liminalspace_moi_ptolemy_interdictionlasers 缺少 license_id，按牌照「PTOLEMY」补为 liminalspace_moi_ptolemy
- liminalspace_moi_ptolemy_timaeussystemrefinement 缺少 license_id，按牌照「PTOLEMY」补为 liminalspace_moi_ptolemy
- liminalspace_moi_ptolemy_critiassystemupgrade 缺少 license_id，按牌照「PTOLEMY」补为 liminalspace_moi_ptolemy
- liminalspace_moi_morgana_agravainquarantinemodule 缺少 license_id，按牌照「MORGANA」补为 liminalspace_moi_morgana
- liminalspace_moi_morgana_lefeysystemrefinement 缺少 license_id，按牌照「MORGANA」补为 liminalspace_moi_morgana
- liminalspace_moi_morgana_vulgatevirusvault 缺少 license_id，按牌照「MORGANA」补为 liminalspace_moi_morgana
- liminalspace_moi_morgana_mordredclassnhp 缺少 license_id，按牌照「MORGANA」补为 liminalspace_moi_morgana
- liminalspace_moi_morgana_clarentgradehereticode 缺少 license_id，按牌照「MORGANA」补为 liminalspace_moi_morgana
- liminalspace_mos_carmilla_renfield 缺少 license_id，按牌照「CARMILLA」补为 liminalspace_mos_carmilla
- liminalspace_mos_carmilla_arithmomania 缺少 license_id，按牌照「CARMILLA」补为 liminalspace_mos_carmilla
- liminalspace_mos_carmilla_safetyoverrides 缺少 license_id，按牌照「CARMILLA」补为 liminalspace_mos_carmilla
- liminalspace_mos_carmilla_batswarmoverload 缺少 license_id，按牌照「CARMILLA」补为 liminalspace_mos_carmilla
- liminalspace_mos_carmilla_mircallamultitasker 缺少 license_id，按牌照「CARMILLA」补为 liminalspace_mos_carmilla
- liminalspace_mos_celeste_mutinytargeting 缺少 license_id，按牌照「CELESTE」补为 liminalspace_mos_celeste
- liminalspace_mos_celeste_bermudapropulsion 缺少 license_id，按牌照「CELESTE」补为 liminalspace_mos_celeste
- liminalspace_mos_celeste_assaultandbattery 缺少 license_id，按牌照「CELESTE」补为 liminalspace_mos_celeste
- liminalspace_mos_donner_jackaltargeting 缺少 license_id，按牌照「DONNER」补为 liminalspace_mos_donner
- liminalspace_mos_donner_distractioninterdictiondirectives 缺少 license_id，按牌照「DONNER」补为 liminalspace_mos_donner
- liminalspace_mos_donner_ventrepairstandards 缺少 license_id，按牌照「DONNER」补为 liminalspace_mos_donner
- liminalspace_mos_donner_fenrissignalburst 缺少 license_id，按牌照「DONNER」补为 liminalspace_mos_donner
- liminalspace_mos_donner_trollreflexmod 缺少 license_id，按牌照「DONNER」补为 liminalspace_mos_donner
- liminalspace_mos_frankenstein_meteorjumpjets 缺少 license_id，按牌照「FRANKENSTEIN」补为 liminalspace_mos_frankenstein
- liminalspace_mos_frankenstein_persecutiondrive 缺少 license_id，按牌照「FRANKENSTEIN」补为 liminalspace_mos_frankenstein
- liminalspace_mos_frankenstein_meatshieldprotocol 缺少 license_id，按牌照「FRANKENSTEIN」补为 liminalspace_mos_frankenstein
- liminalspace_mos_frankenstein_ripperreflex 缺少 license_id，按牌照「FRANKENSTEIN」补为 liminalspace_mos_frankenstein
- liminalspace_mos_holiday_backoffpropellant 缺少 license_id，按牌照「HOLIDAY」补为 liminalspace_mos_holiday
- liminalspace_mos_holiday_bellringer 缺少 license_id，按牌照「HOLIDAY」补为 liminalspace_mos_holiday
- liminalspace_mos_holiday_ozsilvershuffle 缺少 license_id，按牌照「HOLIDAY」补为 liminalspace_mos_holiday
- liminalspace_mos_phoenix_nerosolutions 缺少 license_id，按牌照「PHOENIX」补为 liminalspace_mos_phoenix
- liminalspace_mos_phoenix_backfirefailsafe 缺少 license_id，按牌照「PHOENIX」补为 liminalspace_mos_phoenix
- liminalspace_mos_rasputin_advisorsuite 缺少 license_id，按牌照「RASPUTIN」补为 liminalspace_mos_rasputin
- liminalspace_mos_rasputin_generalwinter 缺少 license_id，按牌照「RASPUTIN」补为 liminalspace_mos_rasputin
- liminalspace_mos_rasputin_redoubtchassis 缺少 license_id，按牌照「RASPUTIN」补为 liminalspace_mos_rasputin
- liminalspace_mos_rasputin_eggshellgenerator 缺少 license_id，按牌照「RASPUTIN」补为 liminalspace_mos_rasputin
- liminalspace_mos_zahhak_constrictionstabilizer 缺少 license_id，按牌照「ZAHHAK」补为 liminalspace_mos_zahhak
- liminalspace_mos_zahhak_pandoratargeting 缺少 license_id，按牌照「ZAHHAK」补为 liminalspace_mos_zahhak
- liminalspace_mos_zahhak_shrugmotivators 缺少 license_id，按牌照「ZAHHAK」补为 liminalspace_mos_zahhak
- liminalspace_mos_zahhak_persephonenhp 缺少 license_id，按牌照「ZAHHAK」补为 liminalspace_mos_zahhak
- ms_exo_final_lesson 部署物「最后一课摩托」evasion「10+{grit}」不是整数，改用 Foundry 默认值
- ms_exo_final_lesson 部署物「最后一课摩托」edef「10+{grit}」不是整数，改用 Foundry 默认值
- 8cb02b70-6654-4e53-8752-e23983036ec3 部署物「感应扫描无人机」armor「」不是整数，改用 Foundry 默认值
- 8cb02b70-6654-4e53-8752-e23983036ec3 部署物「感应扫描无人机」heatcap「」不是整数，改用 Foundry 默认值
- 8cb02b70-6654-4e53-8752-e23983036ec3 部署物「感应扫描无人机」save「」不是整数，改用 Foundry 默认值
- 8cb02b70-6654-4e53-8752-e23983036ec3 部署物「感应扫描无人机」speed「」不是整数，改用 Foundry 默认值
- wm_gs_bushwhacker_underhook 缺少 license_id，按牌照「Volk」补为 mf_gs_volk
- wm_gs_silencer 缺少 license_id，按牌照「Anansi」补为 mf_gs_anansi
- wm_gs_radar_shot 缺少 license_id，按牌照「Anansi」补为 mf_gs_anansi
- wm_gs_the_belt_of_roland 缺少 license_id，按牌照「Orlando」补为 mf_gs_orlando
- short-rim_wm_scattershot-submunitions 缺少 license_id，按牌照「ROBERTS」补为 short-rim_mf_roberts
- short-rim_wm_booster-rocklets 缺少 license_id，按牌照「HEREWARD」补为 short-rim_mf_hereward
- short-rim_wm_jaunt-key 缺少 license_id，按牌照「MOREIRA」补为 short-rim_mf_moreira
- short-rim_wm_overcharger-rifling 缺少 license_id，按牌照「OAKLEY」补为 short-rim_mf_oakley
- wm_broken_blade_mod 缺少 license_id，按牌照「ACASTUS」补为 ic_acastus
- wm_swarm_beacon_rounds 缺少 license_id，按牌照「ARGUS」补为 ic_argus
- wm_jackpot_mod 缺少 license_id，按牌照「CORONUS」补为 ic_coronus
- wm_underslung_attachment 缺少 license_id，按牌照「NESTOR」补为 ic_nestor
- wz-shrapnel-shells 缺少 license_id，按牌照「KS-2 PINK DISK」补为 wz_ks-2
- wz-dual-charge-warheads 缺少 license_id，按牌照「KS-7 ORANGE WORM」补为 wz_ks-7
- wz-wire-guide-systems 缺少 license_id，按牌照「KS-7 ORANGE WORM」补为 wz_ks-7
- wz-top-attack-targeting 缺少 license_id，按牌照「KS-7 ORANGE WORM」补为 wz_ks-7
- wz-bb-rounds 缺少 license_id，按牌照「KS-7 ORANGE WORM」补为 wz_ks-7
- wz-hesh 缺少 license_id，按牌照「TR-10 INDIGO DREAM」补为 wz_tr-10
- wz-sawnoff 缺少 license_id，按牌照「TR-11 JADE CLIPPER」补为 wz_tr-11
- mfc_Assagai of the King 缺少 license_id，按牌照「CETSHWAYO」补为 MFC_CETSHWAYO
- mfc_mfecane's_retribution:_abolish the colonizers 缺少 license_id，按牌照「GROOTSLANG」补为 MFC_GROOTSLANG
- PPMC_prometheus_sheath 缺少 license_id，按牌照「OSEBERG」补为 PPMC_oseberg
- PPMC_prometheus_sheath 改装适用尺寸 Aux → Auxiliary
- fgto_can_opener_concussive_rounds 缺少 license_id，按牌照「CALAIS」补为 fgto_calais
- fgto_beauty_of_function 缺少 license_id，按牌照「ADONIS」补为 fgto_adonis
- fgto_beauty_of_function 改装适用尺寸 Aux → Auxiliary
- liminal_downfall_acedia_whitephosphorous 缺少 license_id，按牌照「ACEDIA」补为 liminal_downfall_acedia
- liminal_downfall_acedia_overwhelminhibitors 缺少 license_id，按牌照「ACEDIA」补为 liminal_downfall_acedia
- liminal_downfall_lust_cupidmod 缺少 license_id，按牌照「LUST」补为 liminal_downfall_lust
- liminal_downfall_sloth_concussivecomposites 缺少 license_id，按牌照「SLOTH」补为 liminal_downfall_sloth
- liminalspace_mos_celeste_hydrostaticmod 缺少 license_id，按牌照「CELESTE」补为 liminalspace_mos_celeste
- liminalspace_mos_phoenix_conductionrounds 缺少 license_id，按牌照「PHOENIX」补为 liminalspace_mos_phoenix
- wz_cb_depleted_uranium_components Actions → actions（修正大小写）
- wz_cb_depleted_uranium_components「Depleted Uranium Components」动作类型 protocol → Protocol
- PPMC_cb_Advanced_Mechanized_Chasis_Squad_Training「托举助力」动作类型 reaction → Reaction
- liminal_downfall_wrath_alltheguns 挂载 Fire → Main
- liminal_downfall_wrath_alltheguns 武器类型 Everything → Cannon
- DeadRings_systems_prototype_drone 部署物「Prototype Drone」heatcap「」不是整数，改用 Foundry 默认值
- DeadRings_systems_prototype_drone 部署物「Prototype Drone」save「」不是整数，改用 Foundry 默认值
- DeadRings_systems_prototype_drone 部署物「Prototype Drone」speed「」不是整数，改用 Foundry 默认值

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

## 对接的第三方 LCP 条目

| 类别 | 车卡器 id | LCP id | 扩展包 | 中文名 | 英文名 |
|---|---|---|---|---|---|
| frames | mf_gmscc_denali | GMSC_frames_denali | gms_crisis_core | 德纳利 | DENALI |
| frames | mf_sv_mk2 | 725 | sixth_voice | 二型 | M/K2 |
| frames | mf_ode_stetind | fgto_GMS_stetind | odeon | 斯泰廷德 | STETIND |
| frames | mf_sv_grutte_pier | 02908409-a115-4a5c-b7e2-3e8247b26ff4 | sixth_voice | 格鲁特·皮尔 | Grutte Pier |
| frames | mf_sv_gloire | a9408053-bedd-41d7-9d89-3ab1953e8e10 | sixth_voice | 光荣号 | Gloire |
| frames | mf_sv_maidens_blush | 4bcf049f-edf1-43b5-b649-16abebfd2b73 | sixth_voice | 少女绯红 | Maiden's Blush |
| frames | mf_sv_rakshasa | 74faf855-ed36-465e-85b8-7abb6b3f7bdd | sixth_voice | 罗刹 | Rakshasa |
| frames | mf_dr_varag | DeadRings_frames_varag | dead_rings | 瓦拉格 | VARAG |
| frames | mf_sv_myconid | e21a55aa-addd-4d78-ba75-eda847bc6332 | sixth_voice | 蕈人 | Myconid |
| frames | mf_sv_subutai | 9079a09c-b80d-4d7a-afb5-1ba7a0886db8 | sixth_voice | 速不台 | Subutai |
| frames | mf_dr_freyberg | DeadRings_frames_freyberg | dead_rings | 弗赖伯格 | FREYBERG |
| frames | mf_sv_vauban | 781d1701-2131-4d96-b40f-476f8bfc32c7 | sixth_voice | 沃邦 | Vauban |
| frames | mf_sv_black_mountain | d28f957f-03b2-43c2-add5-efce3d331d35 | sixth_voice | 黑山 | Black Mountain |
| frames | mf_dr_asp | DeadRings_frames_asp | dead_rings | 毒蝰 | ASP |
| frames | mf_sv_fitzgerald | 146 | sixth_voice | 菲茨杰拉德 | Fitzgerald  |
| frames | mf_sv_hazard | 1246781237234 | sixth_voice | 危境 | Hazard |
| frames | mf_sv_naga | 324032742 | sixth_voice | 那伽 | Naga |
| frames | mf_sv_sluagh | 15 | sixth_voice | 斯卢阿 | Sluagh |
| frames | mf_sv_primrose | 3246012041247012 | sixth_voice | 报春花 | Primrose |
| frames | mf_sv_purple_thorn | 301 | sixth_voice | 紫棘 | Purple Thorn |
| frames | mf_sv_koremasa | 2045835702953 | sixth_voice | 维正 | Koremasa |
| frames | mf_sv_leoleth | 501 | sixth_voice | 狮怒 | Leoleth |
| frames | mf_gs_john_henry | mf_gs_john_henry | grimm_sons | 约翰·亨利 | John Henry |
| frames | mf_gs_volk | mf_gs_volk | grimm_sons | 沃尔克 | Volk |
| frames | mf_gs_bunyan | mf_gs_bunyan | grimm_sons | 班扬 | Bunyan |
| frames | mf_gs_jack | mf_gs_jack | grimm_sons | 杰克 | Jack |
| frames | mf_gs_dorothy | mf_gs_dorothy | grimm_sons | 多萝西 | Dorothy |
| frames | mf_gs_noel | mf_gs_noel | grimm_sons | 诺埃尔 | Noel |
| frames | mf_gs_anansi | mf_gs_anansi | grimm_sons | 阿南西 | Anansi |
| frames | mf_gs_orlando | mf_gs_orlando | grimm_sons | 奥兰多 | Orlando |
| frames | mf_gs_max | mf_gs_max | grimm_sons | 麦克斯 | Max |
| frames | mf_gs_scheherazade | mf_gs_scheherazade | grimm_sons | 山鲁佐德 | Scheherazade |
| frames | mf_sr_roberts | short-rim_mf_roberts | short_rim | 罗伯茨 | ROBERTS |
| frames | mf_sr_sulphur | short-rim_mf_sulphur | short_rim | 粉蝶 | SULPHUR |
| frames | mf_sr_rust_monster | short-rim_mf_rustmonster | short_rim | 锈蚀怪 | RUST MONSTER |
| frames | mf_sr_harunobu | short-rim_mf_harunobu | short_rim | 晴信 | HARUNOBU |
| frames | mf_sr_hereward | short-rim_mf_hereward | short_rim | 赫里沃德 | HEREWARD |
| frames | mf_sr_hickok | short-rim_mf_hickok | short_rim | 希科克 | HICKOK |
| frames | mf_sr_hong | short-rim_mf_hong | short_rim | 洪 | HONG |
| frames | mf_sr_kelly | short-rim_mf_kelly | short_rim | 凯利 | KELLY |
| frames | mf_sr_moreira | short-rim_mf_moreira | short_rim | 莫雷拉 | MOREIRA |
| frames | mf_sr_oakley | short-rim_mf_oakley | short_rim | 奥克利 | OAKLEY |
| frames | mf_sr_saradiel | short-rim_mf_saradiel | short_rim | 萨拉迪尔 | SARADIEL |
| frames | mf_ic_acastus | ic_acastus | intercorp | 阿卡斯托斯 | ACASTUS |
| frames | mf_ic_argus | ic_argus | intercorp | 阿耳戈斯 | ARGUS |
| frames | mf_ic_atalanta | ic_atalanta | intercorp | 阿塔兰忒 | ATALANTA |
| frames | mf_ic_coronus | ic_coronus | intercorp | 科罗诺斯 | CORONUS |
| frames | mf_ic_heracles | ic_heracles | intercorp | 赫拉克勒斯 | HERACLES |
| frames | mf_ic_nestor | ic_nestor | intercorp | 涅斯托耳 | NESTOR |
| frames | mf_ic_orpheus | ic_orpheus | intercorp | 俄耳甫斯 | ORPHEUS |
| frames | mf_ic_pollux | ic_pollux | intercorp | 波吕丢刻斯 | POLLUX |
| frames | mf_ic_theseus | ic_theseus | intercorp | 忒修斯 | THESEUS |
| frames | mf_wfz_brown_goose | wz_ks-1 | waffenfabrik_zalewski | KS-1 棕鹅 | KS-1 BROWN GOOSE |
| frames | mf_wfz_grey_goose | wz_ks-1-variant | waffenfabrik_zalewski | KS-1S 灰鹅 | KS-1S GREY GOOSE |
| frames | mf_wfz_pink_disk | wz_ks-2 | waffenfabrik_zalewski | KS-2 粉盘 | KS-2 PINK DISK |
| frames | mf_wfz_purple_flytrap | wz_ks-3 | waffenfabrik_zalewski | KS-3 紫捕蝇草 | KS-3 PURPLE FLYTRAP |
| frames | mf_wfz_violet_courage | wz_ks-4 | waffenfabrik_zalewski | KS-4 紫罗兰勇气 | KS-4 VIOLET COURAGE |
| frames | mf_wfz_blue_lake | wz_ks-5 | waffenfabrik_zalewski | KS-5 蓝湖 | KS-5 BLUE LAKE |
| frames | mf_wfz_red_yoke | wz_ks-6 | waffenfabrik_zalewski | KS-6 红轭 | KS-6 RED YOKE |
| frames | mf_wfz_basalt_tower | wz_ks-6-variant | waffenfabrik_zalewski | KS-6.V 玄武岩塔 | KS-6.V Basalt Tower |
| frames | mf_wfz_orange_worm | wz_ks-7 | waffenfabrik_zalewski | KS-7 橙虫 | KS-7 ORANGE WORM |
| frames | mf_wfz_black_ambassador | wz_tr-8 | waffenfabrik_zalewski | TR-8 黑使节 | TR-8 BLACK AMBASSADOR |
| frames | mf_wfz_black_sun | wz_tr-8-variant | waffenfabrik_zalewski | TR-8A 黑日 | TR-8A BLACK SUN |
| frames | mf_wfz_green_praise | wz_tr-9 | waffenfabrik_zalewski | TR-9 绿颂 | TR-9 GREEN PRAISE |
| frames | mf_wfz_indigo_dream | wz_tr-10 | waffenfabrik_zalewski | TR-10 靛梦 | TR-10 INDIGO DREAM |
| frames | mf_wfz_navy_projection | wz_tr-10-variant | waffenfabrik_zalewski | TR-10S 藏青投射 | TR-10S NAVY PROJECTION |
| frames | mf_wfz_jade_clipper | wz_tr-11 | waffenfabrik_zalewski | TR-11 翡翠快帆 | TR-11 JADE CLIPPER |
| frames | mf_wfz_yellow_hypothesis | wz_tr-12 | waffenfabrik_zalewski | TR-12 黄假说 | TR-12 YELLOW HYPOTHESIS |
| frames | mf_wfz_seafoam_printer | wz_tr-12-variant | waffenfabrik_zalewski | SS-12 海沫打印者 | SS-12 SEAFOAM PRINTER |
| frames | mf_mfc_ibutho | MFC_IBUTHO | mfecane | 因布托 | IBUTHO |
| frames | mf_mfc_amadlozi | MFC_AMADLOZI | mfecane | 阿马德洛齐 | AMADLOZI |
| frames | mf_mfc_cetshwayo | MFC_CETSHWAYO | mfecane | 塞奇瓦约 | CETSHWAYO |
| frames | mf_mfc_grootslang | MFC_GROOTSLANG | mfecane | 格鲁特斯朗 | GROOTSLANG |
| frames | mf_nww_cloud | NWW_frames_cloud | new_wild_west | 云端 | Cloud |
| frames | mf_nww_details | NWW_frames_details | new_wild_west | 细节 | Details |
| frames | mf_nww_dime | NWW_frames_dime | new_wild_west | 十美分 | Dime |
| frames | mf_nww_flies | NWW_frames_flies | new_wild_west | 蝇群 | Flies |
| frames | mf_nww_poe | NWW_frames_poe | new_wild_west | 坡 | Poe |
| frames | mf_nww_midnight | NWW_frames_midnight | new_wild_west | 午夜 | Midnight |
| frames | mf_nww_nickel | NWW_frames_nickel | new_wild_west | 五美分 | Nickel |
| frames | mf_nww_onion | NWW_frames_onion | new_wild_west | 洋葱 | Onion |
| frames | mf_nww_spill | NWW_frames_spill | new_wild_west | 倾卸 | Spill |
| frames | mf_nww_lorrain | NWW_frames_lorrain | new_wild_west | 洛兰 | Lorrain |
| frames | mf_nww_zola | NWW_frames_zola | new_wild_west | 左拉 | Zola |
| frames | mf_dr_minoru | DeadRings_frames_minoru | dead_rings | 稔 | MINORU |
| frames | mf_dr_absalom | DeadRings_frames_absalom | dead_rings | 押沙龙 | ABSALOM |
| frames | mf_dr_anckarstrom | DeadRings_frames_anckarstrom | dead_rings | 安卡斯特伦 | ANCKARSTROM |
| frames | mf_dr_bresci | DeadRings_frames_bresci | dead_rings | 布雷西 | BRESCI |
| frames | mf_dr_czolgosz | DeadRings_frames_czolgosz | dead_rings | 乔尔戈什 | CZOLGOSZ |
| frames | mf_dr_oswald | DeadRings_frames_oswald | dead_rings | 奥斯瓦尔德 | OSWALD |
| frames | mf_dr_princip | DeadRings_frames_princip | dead_rings | 普林西普 | PRINCIP |
| frames | mf_dr_sanson | DeadRings_frames_sanson | dead_rings | 桑松 | SANSON |
| frames | bnf_dulius | bnf_dulius | tmt | 杜伊利乌斯 | DUILIUS |
| frames | bnf_gorshkov | bnf_gorshkov | tmt | 戈尔什科夫 | GORSHKOV |
| frames | bnf_kishka | bnf_kishka | tmt | 基什卡 | Kishka |
| frames | bnf_morgan | bnf_morgan | tmt | 摩根 | Morgan |
| frames | bnf_togo | bnf_togo | tmt | 东乡 | Togo |
| frames | bnf_yermak | bnf_yermak | tmt | 叶尔马克 | Yermak |
| frames | bnf_dragontail | bnf_dragontail | tmt | 燕凤蝶 | DRAGONTAIL |
| frames | bnf_painted_lady | bnf_painted_lady | tmt | 小红蛱蝶 | PAINTED LADY |
| frames | bnf_phasma | bnf_phasma | tmt | 幻影蛾 | Phasma |
| frames | bnf_dagon | bnf_dagon | tmt | 大衮 | DAGON |
| frames | bnf_geryon | bnf_geryon | tmt | 革律翁 | GERYON |
| frames | bnf_heruka | bnf_heruka | tmt | 嘿鲁嘎 | HERUKA |
| frames | bnf_rat_king | bnf_rat_king | tmt | 鼠王 | RAT KING |
| frames | bnf_arthur | bnf_arthur | tmt | 亚瑟 | ARTHUR |
| frames | bnf_mordred | bnf_mordred | tmt | 莫德雷德 | MORDRED |
| frames | bnf_brudenell | bnf_brudenell | tmt | 布鲁德内尔 | BRUDENELL |
| frames | bnf_frundsberg | bnf_frundsberg | tmt | 弗伦茨贝格 | FRUNDSBERG |
| frames | bnf_subutai | bnf_subutai | tmt | 速不台 | Subutai |
| frames | bnf_suleiman | bnf_suleiman | tmt | 苏莱曼 | SULEIMAN |
| frames | bnf_tukhachevsky | bnf_tukhachevsky | tmt | 图哈切夫斯基 | TUKHACHEVSKY |
| frames | mf_ode_oseberg | PPMC_oseberg | odeon | 奥塞贝格 | OSEBERG |
| frames | mf_ode_kurgan | PPMC_kurgan | odeon | 库尔干 | KURGAN |
| frames | mf_ode_ossuary | PPMC_ossuary | odeon | 纳骨堂 | OSSUARY |
| frames | mf_ode_dakhma | PPMC_dakhma | odeon | 寂静之塔 | DAKHMA |
| frames | mf_ode_tholos | PPMC_tholos | odeon | 圆顶墓 | THOLOS |
| frames | mf_ode_grave_hopper | PPMC_grave_hopper | odeon | 跃墓者 | GRAVE HOPPER |
| frames | mf_ode_pyre | fgto_pyre | odeon | 葬火堆 | PYRE |
| frames | mf_ode_calliope | azai_calliope | odeon | 卡利俄佩 | CALLIOPE |
| frames | mf_ode_clio | aza_clio | odeon | 克利俄 | CLIO |
| frames | mf_ode_erato | aza_erato | odeon | 埃拉托 | ERATO |
| frames | mf_ode_melpomene | azai_melpomene | odeon | 墨尔波墨涅 | MELPOMENE |
| frames | mf_ode_terpsichore | azai_terpsichore | odeon | 忒耳普西科瑞 | TERPSICHORE |
| frames | mf_ode_thalia | azai_thalia | odeon | 塔利亚 | THALIA |
| frames | mf_ode_urania | azai_urania | odeon | 乌拉尼亚 | URANIA |
| frames | mf_ode_calais | fgto_calais | odeon | 加莱 | CALAIS |
| frames | mf_ode_adonis | fgto_adonis | odeon | 阿多尼斯 | ADONIS |
| frames | mf_ode_dungeonmaster | fgto_dungeonmaster | odeon | 地下城主 | DUNGEONMASTER |
| frames | mf_ode_mendel | fgto_mendel | odeon | 孟德尔 | MENDEL |
| frames | mf_ls_acedia | liminal_downfall_acedia | liminal_space | 倦怠 | ACEDIA |
| frames | mf_ls_avarice | liminal_downfall_avarice | liminal_space | 贪婪 | AVARICE |
| frames | mf_ls_temperance | liminalspace_downfallalt_temperance | liminal_space | 节制 | TEMPERANCE |
| frames | mf_ls_envy | liminal_downfall_envy | liminal_space | 嫉妒 | ENVY |
| frames | mf_ls_gluttony | liminal_downfall_gluttony | liminal_space | 暴食 | GLUTTONY |
| frames | mf_ls_lust | liminal_downfall_lust | liminal_space | 色欲 | LUST |
| frames | mf_ls_charity | liminalspace_downfallalt_charity | liminal_space | 仁爱 | CHARITY |
| frames | mf_ls_pride | liminal_downfall_pride | liminal_space | 傲慢 | PRIDE |
| frames | mf_ls_sloth | liminal_downfall_sloth | liminal_space | 懒惰 | SLOTH |
| frames | mf_ls_wrath | liminal_downfall_wrath | liminal_space | 暴怒 | WRATH |
| frames | mf_ls_justice | liminalspace_downfallalt_justice | liminal_space | 正义 | JUSTICE |
| frames | mf_ls_houdini | liminalspace_moi_houdini | liminal_space | 胡迪尼 | HOUDINI |
| frames | mf_ls_mk1_houdini | liminalspace_moialt_mk1houdini | liminal_space | MK1 胡迪尼 | MK1 HOUDINI |
| frames | mf_ls_solomon | liminalspace_moi_solomon | liminal_space | 所罗门 | SOLOMON |
| frames | mf_ls_flamel | liminalspace_moialt_flamel | liminal_space | 弗拉梅尔 | FLAMEL |
| frames | mf_ls_zou_yan | liminalspace_moi_zouyan | liminal_space | 邹衍 | ZOU YAN |
| frames | mf_ls_amakusa | liminalspace_moi_amakusa | liminal_space | 天草 | AMAKUSA |
| frames | mf_ls_medea | liminalspace_moi_medea | liminal_space | 美狄亚 | MEDEA |
| frames | mf_ls_nimue | liminalspace_moi_nimue | liminal_space | 妮妙 | NIMUE |
| frames | mf_ls_ptolemy | liminalspace_moi_ptolemy | liminal_space | 托勒密 | PTOLEMY |
| frames | mf_ls_morgana | liminalspace_moi_morgana | liminal_space | 摩根 | MORGANA |
| frames | mf_ls_ozymandias | liminalspace_moialt_ozymandias | liminal_space | 奥兹曼迪亚斯 | OZYMANDIAS |
| frames | mf_ls_carmilla | liminalspace_mos_carmilla | liminal_space | 卡蜜拉 | CARMILLA |
| frames | mf_ls_tepes | liminalspace_moandsalt_tepes | liminal_space | 采佩什 | TEPES |
| frames | mf_ls_celeste | liminalspace_mos_celeste | liminal_space | 塞莱斯特 | CELESTE |
| frames | mf_ls_donner | liminalspace_mos_donner | liminal_space | 唐纳 | DONNER |
| frames | mf_ls_frankenstein | liminalspace_mos_frankenstein | liminal_space | 弗兰肯斯坦 | FRANKENSTEIN |
| frames | mf_ls_jack | liminalspace_moandsalt_jack | liminal_space | 杰克 | JACK |
| frames | mf_ls_holiday | liminalspace_mos_holiday | liminal_space | 霍利迪 | HOLIDAY |
| frames | mf_ls_kelly | liminalspace_moandsalt_kelly | liminal_space | 凯利 | KELLY |
| frames | mf_ls_phoenix | liminalspace_mos_phoenix | liminal_space | 凤凰 | PHOENIX |
| frames | mf_ls_rasputin | liminalspace_mos_rasputin | liminal_space | 拉斯普京 | RASPUTIN |
| frames | mf_ls_zahhak | liminalspace_mos_zahhak | liminal_space | 扎哈克 | ZAHHAK |
| weapons | mw_gmscc_anti_ship_missile | GMSC_weapons_anti-ship_missile | gms_crisis_core | 反舰导弹 | ANTI-SHIP MISSILE |
| weapons | mw_gmscc_nexus_apex_hunter | GMSC_weapons_nexus_(apex_hunter) | gms_crisis_core | 巢房（顶峰猎手） | NEXUS (APEX HUNTER) |
| weapons | mw_gmscc_heavy_slug_shotgun | GMSC_weapons_heavy_slug_shotgun | gms_crisis_core | 重型独头霰弹枪 | HEAVY SLUG SHOTGUN |
| weapons | mw_gmscc_recoilless_rifle | GMSC_weapons_recoilless_rifle | gms_crisis_core | 无后坐力炮 | RECOILLESS RIFLE |
| weapons | mw_gmscc_atgm | GMSC_weapons_anti-tank_guided_missile | gms_crisis_core | 反坦克制导导弹 | ANTI-TANK GUIDED MISSILE |
| weapons | mw_gmscc_helios_nexus | GMSC_weapons_helios_nexus | gms_crisis_core | 赫利俄斯巢房 | HELIOS NEXUS |
| weapons | mw_gmscc_fragmentation_launcher | GMSC_weapons_fragmentation_launcher | gms_crisis_core | 破片发射器 | FRAGMENTATION LAUNCHER |
| weapons | mw_gmscc_autocannon | GMSC_weapons_autocannon | gms_crisis_core | 自动炮 | AUTOCANNON |
| weapons | mw_gmscc_grenade_launcher | GMSC_weapons_grenade_launcher | gms_crisis_core | 榴弹发射器 | GRENADE LAUNCHER |
| weapons | mw_gmscc_ultraheavy_combat_maul | GMSC_weapons_ultraheavy_combat_maul | gms_crisis_core | 超重型战锤 | Ultraheavy Combat Maul |
| weapons | mw_gmscc_deluge_missiles | GMSC_weapons_deluge_missiles | gms_crisis_core | 洪流导弹 | Deluge Missiles |
| weapons | mw_sv_rend_nexus | 014 | sixth_voice | 撕裂巢房 | Rend Nexus |
| weapons | mw_sv_nightfare_nexus | 023 | sixth_voice | 夜行巢房 | Nightfare Nexus |
| weapons | mw_sv_blink_bolt_launcher | 303 | sixth_voice | 瞬移弩箭发射器 | Blink Bolt Launcher |
| weapons | mw_sv_shredder_cannon | 305 | sixth_voice | 碎甲大炮 | Shredder Cannon |
| weapons | mw_sv_thermal_death_axe | 505 | sixth_voice | 热能夺命斧 | Thermal Death Axe |
| weapons | mw_sv_thunder_sword | 504 | sixth_voice | 雷霆剑 | Thunder Sword |
| weapons | mw_sv_bizarre_cannon | 10000 | sixth_voice | 奇异大炮 | BIZARRE CANNON |
| weapons | mw_sv_breech_loading_swivel_gun | 237f0deb-e605-4eff-a9cb-71332264952f | sixth_voice | 后装旋转炮 | Breech-loading Swivel Gun |
| weapons | mw_sv_rapier_class_carronade | 0f85b14e-62ea-482f-ab89-65a863c660d1 | sixth_voice | 细剑级卡隆炮 | Rapier Class Carronade |
| weapons | mw_sv_eternity_hammer | 8978943897890 | sixth_voice | 永恒之锤 | Eternity Hammer |
| weapons | mw_sv_acrasial_falcata | 3465124 | sixth_voice | 狂逸法尔卡塔弯刀 |  Acrasial Falcata |
| weapons | mw_sv_rend_axe | 2465263466 | sixth_voice | 撕裂战斧 | Rend Axe |
| weapons | mw_sv_rendwire_sickle | 15039259239 | sixth_voice | 裂丝镰刃 | Rendwire Sickle |
| weapons | mw_sv_fusionbleed_shuriken | 23049324823 | sixth_voice | 聚变蚀流手里剑 | Fusionbleed shuriken |
| weapons | mw_sv_wavemaker_grenade_launcher | 4262626 | sixth_voice | 造浪者榴弹发射器 | Wavemaker Grenade Launcher |
| weapons | mw_sv_hrr_seneschal | 2-3-402395235 | sixth_voice | HRR-总管 | HRR-SENESCHAL |
| weapons | mw_sv_panic_breaker | 09840908 | sixth_voice | 破慌者 | Panic Breaker |
| weapons | mw_sv_shimmering_blade | 4354325 | sixth_voice | 流光之刃 | Shimmering Blade |
| weapons | mw_sv_binding_fangs | 124823423 | sixth_voice | 束缚毒牙 | Binding Fangs |
| weapons | mw_sv_weeping_lance | 2034832704 | sixth_voice | 泣泪长枪 | Weeping Lance |
| weapons | mw_sv_diversion_rail | 12be6215-8879-4655-9daa-7ebfcb3857d5 | sixth_voice | 牵制磁轨炮 | Diversion Rail |
| weapons | mw_sv_psychopomp_fold_pike | 73bbbc6e-1059-4941-8a40-ce122ee90957 | sixth_voice | PFP//“引魂者”折叠长矛 | PFP// \"PSYCHOPOMP\" Fold Pike |
| weapons | mw_gs_rail_driver | mw_gs_integrated_rail-driver | grimm_sons | 钢轨打桩锤 | Rail-Driver |
| weapons | mw_gs_molten_driver | mw_gs_molten_driver | grimm_sons | 熔钢打桩炮 | Molten Driver |
| weapons | mw_gs_big_bend_pilebunker | mw_gs_big_bend_pilebunker | grimm_sons | 大弯道打桩机 | Big Bend Pilebunker |
| weapons | mw_gs_shotspear | mw_gs_shotspear | grimm_sons | 霰弹矛 | Shotspear |
| weapons | mw_gs_askr_hypersaw | mw_gs_askr_hypersaw | grimm_sons | 阿斯克超巨锯 | Askr Hypersaw |
| weapons | mw_gs_jet_axe | mw_gs_jet_axe | grimm_sons | 喷射战斧 | Jet Axe |
| weapons | mw_gs_flash_ammo_mortar | mw_gs_flash-ammo_mortar | grimm_sons | 速凝弹迫击炮 | Flash-Ammo Mortar |
| weapons | mw_gs_squad_portable_plasmacaster | mw_gs_squad-portable_plasmacaster | grimm_sons | 班用便携等离子投射炮 | Squad-Portable Plasmacaster |
| weapons | mw_gs_railcannon | mw_gs_railcannon | grimm_sons | 磁轨炮 | Railcannon |
| weapons | mw_gs_rubble_buster | mw_gs_rubble_buster | grimm_sons | 废墟破拆炮 | Rubble Buster |
| weapons | mw_gs_water_cannon | mw_gs_water_cannon | grimm_sons | 高压水炮 | Water Cannon |
| weapons | mw_gs_hr47_battle_rifle | mw_gs_hr47_mechanized_main_battle_rifle | grimm_sons | HR47 机械化主战步枪 | HR47 Mechanized Main Battle Rifle |
| weapons | mw_gs_sawed_off | mw_gs_sawed_off | grimm_sons | 截短霰弹枪 | Sawed Off |
| weapons | mw_gs_anti_hyperfauna_rifle | mw_gs_anti-hyperfauna_rifle | grimm_sons | 反超巨动物步枪 | Anti-Hyperfauna Rifle |
| weapons | mw_gs_astolfo_reactive_lance | mw_gs_astolfo_reactive_lance | grimm_sons | 阿斯托尔福反应骑枪 | ASTOLFO Reactive Lance |
| weapons | mw_gs_shot_saber | mw_gs_shot-saber | grimm_sons | 霰弹军刀 | Shot-Saber |
| weapons | mw_gs_troublemaker_break_action | mw_gs_troublemaker_break_action | grimm_sons | “惹事精”中折霰弹枪 | “Troublemaker” Break Action |
| weapons | mw_gs_morgiana_revolver | mw_gs_morgiana_revolver | grimm_sons | 莫吉安娜左轮手枪 | Morgiana Revolver |
| weapons | mw_sr_banner_pike | short-rim_mw_hereward-integrated | short_rim | 战旗长矛 | Banner-Pike |
| weapons | mw_sr_vk1_vajra | short-rim_mw_hickok-integrated | short_rim | VK1 金刚杵 | VK1 Vajra |
| weapons | mw_sr_battery_cannon | short-rim_mw_battery-cannon | short_rim | 炮列加农炮 | Battery Cannon |
| weapons | mw_sr_marker_mortar | short-rim_mw_marker-mortar | short_rim | 标定迫击炮 | Marker Mortar |
| weapons | mw_sr_detonator_spike | short-rim_mw_detonator-spike | short_rim | 起爆钢钉 | Detonator Spike |
| weapons | mw_sr_piercer_nexus | short-rim_mw_piercer_nexus | short_rim | 穿刺巢房 | Piercer Nexus |
| weapons | mw_sr_repulsor_nexus | short-rim_mw_repulsor-nexus | short_rim | 斥力巢房 | Repulsor Nexus |
| weapons | mw_sr_corrosion_panels | short-rim_mw_corrosive-panels | short_rim | 腐蚀面板 | Corrosion Panels |
| weapons | mw_sr_grasper_tendrils | short-rim_mw_grasper-tendrils | short_rim | 抓握触须 | Grasper Tendrils |
| weapons | mw_sr_aura_projector | short-rim_mw_aura-projector | short_rim | 光环投射器 | Aura Projector |
| weapons | mw_sr_ripper_pistol | short-rim_mw_ripper-pistol | short_rim | 撕裂者手枪 | Ripper Pistol |
| weapons | mw_sr_shillelagh_cannon | short-rim_mw_shillelagh-cannon | short_rim | 橡木棍加农炮 | Shillelagh Cannon |
| weapons | mw_sr_pop_out_cannons | short-rim_mw_pop-out-cannons | short_rim | 弹出炮 | Pop-Out Cannons |
| weapons | mw_sr_heavy_revolver | short-rim_mw_heavy-revolver | short_rim | 重型左轮炮 | Heavy Revolver |
| weapons | mw_sr_coachgun | short-rim_mw_coachgun | short_rim | 马车霰弹枪 | Coachgun |
| weapons | mw_sr_marker_nexus | short-rim_mw_marker-nexus | short_rim | 标记巢房 | Marker Nexus |
| weapons | mw_sr_swarmer_missiles | short-rim_mw_swarmer-missiles | short_rim | 蜂群飞弹 | Swarmer Missiles |
| weapons | mw_sr_knuckle_repulsors | short-rim_mw_knuckle-repulsors | short_rim | 指节斥力器 | Knuckle Repulsors |
| weapons | mw_sr_bushranger_shotgun | short-rim_mw_bushranger-shotgun | short_rim | 丛林游侠霰弹枪 | Bushranger Shotgun |
| weapons | mw_sr_retractable_urumi | short-rim_mw_retractable-urumi | short_rim | 伸缩乌鲁米软剑 | Retractable Urumi |
| weapons | mw_sr_guided_kukri | short-rim_mw_guided-kukri | short_rim | 制导廓尔喀弯刀 | Guided Kukri |
| weapons | mw_sr_v21_derringer | short-rim_mw_v21-derringer | short_rim | V21 德林杰短枪 | V21 Derringer |
| weapons | mw_sr_trapper_dmr | short-rim_mw_trapper-dmr | short_rim | 捕兽人 DMR | Trapper DMR |
| weapons | mw_sr_rebound_rifle | short-rim_mw_rebound-rifle | short_rim | 跳弹步枪 | Rebound Rifle |
| weapons | mw_sr_weaponized_jumpers | short-rim_mw_weaponized-jumpers | short_rim | 武装搭电缆 | Weaponized Jumpers |
| weapons | mw_ic_blade_sending | mw_acastus_integrated | intercorp | 飞刃投送 | Blade Sending |
| weapons | mw_ic_duelist_blade | interpoint_duelist_blade | intercorp | 决斗者之刃 | DUELIST'S BLADE |
| weapons | mw_ic_null_matter_blade | mw_null_matter_blade | intercorp | 虚无物质之刃 | NULL MATTER BLADE |
| weapons | mw_ic_stratus_hpr | interpoint_stratus_high_penetration_rifle | intercorp | 层云高穿甲步枪 | STRATUS HIGH PENETRATION RIFLE |
| weapons | mw_ic_marker_spike | interpoint_marker_spike | intercorp | 标桩钉 | MARKER SPIKE |
| weapons | mw_ic_norn_emitter | mw_norn_emitter | intercorp | 诺伦发射器 | NORN EMITTER |
| weapons | mw_ic_aether_slug_charger | mw_aether_slug_charger | intercorp | 以太弹丸充能器 | AETHER SLUG CHARGER |
| weapons | mw_ic_probability_flayer | mw_probability_flayer | intercorp | 概率剥离炮 | PROBABILITY FLAYER |
| weapons | mw_ic_quantum_superposition_rifle | mw_quantum_superposition_rifle | intercorp | 量子叠加步枪 | QUANTUM SUPERPOSITION RIFLE |
| weapons | mw_ic_thermite_harpoon_cannon | mw_thermite_harpoon_cannon | intercorp | 铝热鱼叉炮 | THERMITE HARPOON CANNON |
| weapons | mw_ic_heavy_chain_mace | mw_heavy_chain_mace | intercorp | 重型链锯钉头锤 | HEAVY CHAIN MACE |
| weapons | mw_ic_serrated_machete | mw_serrated_machete | intercorp | 锯齿砍刀 | SERRATED MACHETE |
| weapons | mw_ic_ripjaw_particle_cannon | "Ripjaw" Particle Cannon | intercorp | 裂颚粒子炮 | "RIPJAW" PARTICLE CANNON |
| weapons | mw_ic_surgical_implements | mw_surgical_implements | intercorp | 外科器械 | SURGICAL IMPLEMENTS |
| weapons | mw_ic_apollon_converter_cannon | mw_apollon_converter_cannon | intercorp | 阿波罗转换炮 | APOLLON CONVERTER CANNON |
| weapons | mw_ic_shrapnel_spiker | mw_shard_launcher | intercorp | 破片钉射器 | SHRAPNEL SPIKER |
| weapons | mw_wfz_vistula_volley_howitzer | wz-vistula-volley-howitzer | waffenfabrik_zalewski | 维斯瓦齐射榴弹炮 | VISTULA VOLLEY HOWITZER |
| weapons | mw_wfz_arar | wz-automatic-range-assist-rifle | waffenfabrik_zalewski | 自动测距辅助步枪 | AUTOMATIC RANGE-ASSIST RIFLE |
| weapons | mw_wfz_gric_battery | wz-gric-artillery | waffenfabrik_zalewski | 格里奇炮组 | GRIč BATTERY |
| weapons | mw_wfz_pulkowski_cluster_mortar | wz-pulkowski-cluster-mortar | waffenfabrik_zalewski | 普尔科夫斯基集束迫击炮 | PULKOWSKI CLUSTER MORTAR |
| weapons | mw_wfz_ikonoklasta_melee_suite | wz-ikonoklasta-melee-suite | waffenfabrik_zalewski | 圣像破坏者近战套件 | Ikonoklasta Melee Suite |
| weapons | mw_wfz_incendiary_projector | wz-incendiary-projector | waffenfabrik_zalewski | 燃烧投射器 | Incendiary Projector |
| weapons | mw_wfz_grit_gun | wz-grit-gun | waffenfabrik_zalewski | 喷砂枪 | Grit Gun |
| weapons | mw_wfz_pneumatic_piledriver | wz-pneumatic-piledriver | waffenfabrik_zalewski | 气动打桩机 | Pneumatic Piledriver |
| weapons | mw_wfz_low_density_pneumocosh | wz-low-density-pneumocosh | waffenfabrik_zalewski | 低密度气动闷棍 | LOW-DENSITY PNEUMOCOSH |
| weapons | mw_wfz_waveguide_nexus | wz-waveguide-nexus | waffenfabrik_zalewski | 波导巢房 | WAVEGUIDE NEXUS |
| weapons | mw_wfz_wideband_microwave_cannon | wz-wideband-microwave-projection-cannon | waffenfabrik_zalewski | 宽频微波投射炮 | WIDEBAND MICROWAVE PROJECTION CANNON |
| weapons | mw_wfz_oberth_rocket_rifle | wz-oberth-rocket-rifle | waffenfabrik_zalewski | 奥伯特火箭步枪 | OBERTH ROCKET RIFLE |
| weapons | mw_wfz_hermaszewski_impactor | wz-hermaszewski-hypervelocity-impactor | waffenfabrik_zalewski | 赫尔马谢夫斯基超高速撞击器 | HERMASZEWSKI HYPERVELOCITY IMPACTOR |
| weapons | mw_wfz_pulsar_energy_projector | wz-TR8A_BS-INTEGRATED | waffenfabrik_zalewski | 脉冲星级能量投射器 | PULSAR-CLASS ENERGY PROJECTOR |
| weapons | mw_wfz_szabla_electrolaser | wz-szabla-electrolaser | waffenfabrik_zalewski | 沙布拉电激光器 | SZABLA ELECTROLASER |
| weapons | mw_wfz_flammenshwert_arc_discharger | wz-flammenshwert-arc-discharger | waffenfabrik_zalewski | 焰剑电弧放电器 | FLAMMENSHWERT ARC DISCHARGER |
| weapons | mw_wfz_nkm_autocannon | wz-nkm-autocannon | waffenfabrik_zalewski | NKM 机炮 | NKM AUTOCANNON |
| weapons | mw_wfz_klatte_device | wz-klatte-device | waffenfabrik_zalewski | 克拉特装置 | KLATTE DEVICE |
| weapons | mw_wfz_blinkspace_chain_rotor | wz-blinkspace-chain-rotor | waffenfabrik_zalewski | 瞬闪空间链式转子 | BLINKSPACE CHAIN ROTOR |
| weapons | mw_wfz_fluxion_bit | wz-fluxion-bit | waffenfabrik_zalewski | 流数浮游单元 | FLUXION BIT |
| weapons | mw_wfz_paracausal_form_projector | wz-paracausal-form-projector | waffenfabrik_zalewski | 副因果形态投射器 | PARACAUSAL FORM PROJECTOR |
| weapons | mw_mfc_unkulus_iwisa | mfc_amadlozi_integrated | mfecane | 乌库卢的伊维萨 | UNKULU'S IWISA |
| weapons | mw_mfc_isihlangu | mfc_isihlangu | mfecane | 伊西朗古战盾 | ISIHLANGU |
| weapons | mw_mfc_iklwa | mfc_iklwa | mfecane | 伊克尔瓦短矛 | IKLWA |
| weapons | mw_mfc_short_blast_terraforming_cannon | mfc_short_blast_terraforming_cannon | mfecane | 短爆地形改造炮 | SHORT BLAST TERRAFORMING CANNON |
| weapons | mw_mfc_assegai_umgodi_cannon | mfc_Assegai_umgodi_cannon | mfecane | 阿塞盖地裂炮 | ASSEGAI UMGODI CANNON |
| weapons | mw_mfc_adhesive_chaff_missiles | mfc_adhesive_chaff_missiles | mfecane | 黏着干扰箔导弹 | ADHESIVE CHAFF MISSILES |
| weapons | mw_mfc_inkemba_launcher | mfc_inkemba_Launcher | mfecane | 因肯巴发射器 | INKEMBA LAUNCHER |
| weapons | mw_mfc_umkhonto | mfc_umkhonto | mfecane | 乌姆孔托长矛发射器 | UMKHONTO |
| weapons | mw_mfc_mfecanes_hand | mfc_mfecane's_hand:_a_weapon_made_to_conquer | mfecane | 姆费卡内之手：为征服而生的武器 | MFECANE'S HAND: A WEAPON MADE TO CONQUER |
| weapons | mw_nww_junk_launcher | NWW_weapons_junk_launcher | new_wild_west | 废料发射炮 | Junk Launcher |
| weapons | mw_nww_raven_nexus | NWW_weapons_raven_nexus | new_wild_west | 渡鸦巢房 | RAVEN NEXUS |
| weapons | mw_nww_brood_cannisters | NWW_weapons_brood_cannisters | new_wild_west | 巢群弹筒 | Brood Cannisters |
| weapons | mw_nww_jackhammer | NWW_weapons_jackhammer | new_wild_west | 冲击风镐 | Jackhammer |
| weapons | mw_nww_georges_gun | NWW_weapons_george's_gun | new_wild_west | 乔治的枪 | George's Gun |
| weapons | mw_nww_undercut | NWW_weapons_undercut | new_wild_west | 扫底刃 | Undercut |
| weapons | mw_nww_uptick_knife | NWW_weapons_uptick_knife | new_wild_west | 上挑钩刃 | Uptick Knife |
| weapons | mw_nww_fledgling_nexus | NWW_weapons_fledgling_nexus | new_wild_west | 雏鸟巢房 | Fledgling Nexus |
| weapons | mw_nww_blyskawica_paixhans | NWW_weapons_błyskawica-paixhans | new_wild_west | 闪电-佩克桑炮 | Błyskawica-Paixhans |
| weapons | mw_nww_straight_8_chaingun | NWW_weapons_straight-8_chaingun | new_wild_west | 直列八缸链炮 | Straight-8 Chaingun |
| weapons | mw_nww_rc_bomber_racks | NWW_weapons_rc_bomber_racks | new_wild_west | 遥控轰炸机架 | RC BOMBER RACKS |
| weapons | mw_nww_rocket_hammer | NWW_weapons_rocket_hammer | new_wild_west | 火箭战锤 | Rocket Hammer |
| weapons | mw_nww_barrel_cycling_machine_laser | NWW_weapons_barrel-cycling_machine_laser | new_wild_west | 轮换管激光机炮 | Barrel-Cycling Machine Laser |
| weapons | mw_nww_imrl_twister | NWW_weapons_imrl_"twister" | new_wild_west | IMRL“龙卷风” | IMRL "Twister" |
| weapons | mw_nww_shiv | NWW_weapons_shiv | new_wild_west | 暗刺 | Shiv |
| weapons | mw_nww_hunting_rifles | NWW_weapons_hunting_rifles | new_wild_west | 联装猎枪 | Hunting Rifles |
| weapons | mw_nww_safety_shotgun | NWW_weapons_safety_shotgun | new_wild_west | 安全霰弹枪 | Safety Shotgun |
| weapons | mw_nww_jackpot_pile_bunker | NWW_weapons_"jackpot"_pile_bunker | new_wild_west | “头奖”打桩机 | "Jackpot" Pile Bunker |
| weapons | mw_nww_bucket_arm | NWW_weapons_bucket_arm | new_wild_west | 铲斗臂 | Bucket Arm |
| weapons | mw_nww_zf3_solidcore | NWW_weapons_zf3_solidcore | new_wild_west | ZF3 实心核炮 | ZF3 Solidcore |
| weapons | mw_nww_fireball_cannon | NWW_weapons_"fireball"_cannon | new_wild_west | “火球”大炮 | "FIREBALL" Cannon |
| weapons | mw_nww_impulse_cannon | NWW_weapons_impulse_cannon | new_wild_west | 脉冲大炮 | Impulse Cannon |
| weapons | mw_nww_modular_gun | NWW_weapons_modular_gun | new_wild_west | 模块化枪械 | Modular Gun |
| weapons | mw_nww_slugger | NWW_weapons_slugger | new_wild_west | 强击棒 | SLUGGER |
| weapons | mw_nww_losat | NWW_weapons_losat | new_wild_west | LOSAT 反坦克导弹 | LOSAT |
| weapons | mw_nww_starstream_lod | NWW_weapons_starstream_lod | new_wild_west | 星流 LOD | Starstream LOD |
| weapons | mw_nww_crane_arm | NWW_weapons_crane_arm | new_wild_west | 起重机臂 | Crane Arm |
| weapons | mw_dr_skysplitter_tesla_cannon | DeadRings_weapons_skysplitter_tesla_cannon | dead_rings | 裂空特斯拉炮 | SKYSPLITTER Tesla Cannon |
| weapons | mw_dr_predator_nexus | DeadRings_weapons_predator_nexus | dead_rings | 捕食者巢房 | Predator Nexus |
| weapons | mw_dr_heavy_assault_shotgun | DeadRings_weapons_heavy_assault_shotgun | dead_rings | 重型突击霰弹枪 | Heavy Assault Shotgun |
| weapons | mw_dr_tactical_rifle | DeadRings_weapons_tactical_rifle | dead_rings | 战术步枪 | Tactical Rifle |
| weapons | mw_dr_tracer_carbine | DeadRings_weapons_tracer_carbine | dead_rings | 追踪卡宾枪 | Tracer Carbine |
| weapons | mw_dr_lever_action_kill_rod_rifle | DeadRings_weapons_lever-action_kill_rod_rifle | dead_rings | 杠杆式杀伤杆步枪 | Lever-Action Kill Rod Rifle |
| weapons | mw_dr_match_lok_twin_pistol | DeadRings_weapons_match-lok_twin_pistol | dead_rings | 契锁双生手枪 | Match-LOK Twin Pistol |
| weapons | mw_dr_luna_scatterbeam | DeadRings_weapons_luna_scatterbeam | dead_rings | 皎月散射光束 | LUNA Scatterbeam |
| weapons | mw_dr_auto_enervation_emitter | DeadRings_weapons_auto-enervation_emitter | dead_rings | 自动衰弱发射器 | Auto-Enervation Emitter |
| weapons | mw_dr_fractalblade_rapier | DeadRings_weapons_fractalblade_rapier | dead_rings | 分形刃细剑 | Fractalblade Rapier |
| weapons | mw_dr_masque_mozambique | DeadRings_weapons_masque_mozambique | dead_rings | 假面·莫桑比克 | MASQUE Mozambique |
| weapons | mw_dr_thermal_bore | DeadRings_weapons_thermal_bore | dead_rings | 热能钻孔机 | Thermal Bore |
| weapons | mw_dr_splintershell_projector | DeadRings_weapons_splintershell_projector | dead_rings | 裂壳投射器 | Splintershell Projector |
| weapons | mw_dr_28_rattler | DeadRings_weapons_28’_rattler | dead_rings | 28’ 响尾蛇 | 28’ Rattler |
| weapons | mw_dr_hailstorm_carbine | DeadRings_weapons_hailstorm_carbine | dead_rings | 冰雹卡宾枪 | Hailstorm Carbine |
| weapons | mw_dr_hullcracker | DeadRings_weapons_hullcracker | dead_rings | 破舰者 | HULLCRACKER |
| weapons | mw_dr_sledgehammer_cannon | DeadRings_weapons_sledgehammer_cannon | dead_rings | 重锤加农炮 | SLEDGEHAMMER Cannon |
| weapons | mw_dr_spurn_micromissiles | DeadRings_weapons_spurn_micromissiles | dead_rings | 拒斥微型导弹 | SPURN Micromissiles |
| weapons | mw_dr_hbh_242_blackhand | DeadRings_weapons_hbh-242_blackhand | dead_rings | HBH-242 黑手 | HBH-242 BLACKHAND |
| weapons | mw_dr_tomahawk | DeadRings_weapons_tomahawk | dead_rings | 战斧 | Tomahawk |
| weapons | mw_dr_kingslayer_broadaxe | DeadRings_weapons_kingslayer_broadaxe | dead_rings | 弑君阔斧 | KINGSLAYER Broadaxe |
| weapons | bnw_caestus | bnw_caestus | tmt | 角斗拳甲 | Caestus |
| weapons | bnw_arc_suppressor | bnw_arc_suppressor | tmt | 电弧压制器 | Arc Suppressor |
| weapons | bnw_detonator | bnw_detonator | tmt | 起爆器 | Detonator |
| weapons | bnw_angler_missile | bnw_angler_missile | tmt | “琵琶鱼”导弹 | ANGLER Missile |
| weapons | bnw_chaingun | bnw_chaingun | tmt | 链式机炮 | Chaingun |
| weapons | bnw_ember_thermobaric_nexus | bnw_ember_thermobaric_nexus | tmt | “余烬”温压巢房 | EMBER Thermobaric Nexus |
| weapons | bnw_flak_cannon | bnw_flak_cannon | tmt | 高射炮 | Flak Cannon |
| weapons | bnw_flintlock_disposable_cannon | bnw_flintlock_disposable_cannon | tmt | “燧发枪”抛弃式大炮 | "Flintlock" Disposable Cannon |
| weapons | bnw_jaywalker_shotgun | bnw_jaywalker_shotgun | tmt | HSS-025“横行客”霰弹枪 | HSS-025 "Jaywalker" Shotgun |
| weapons | bnw_hss_reaver_shotgun | bnw_hss_reaver_shotgun | tmt | HSS-100“掠夺者”霰弹枪 | HSS-100 "Reaver" Shotgun |
| weapons | bnw_chain_claws | bnw_chain_claws | tmt | 链爪 | Chain Claws |
| weapons | bnw_chain_blades | bnw_chain_blades | tmt | 链刃 | Chain Blades |
| weapons | bnw_chain_glaive | bnw_chain_glaive | tmt | 链锯长刀 | Chain Glaive |
| weapons | bnw_thresher | bnw_thresher | tmt | 脱粒机 | Thresher |
| weapons | bnw_y898_icebreaker_salvager_array | bnw_y898_icebreaker_salvager_array | tmt | Y-898“破冰船”打捞阵列 | Y-898 "Icebreaker" Salvager Array |
| weapons | bnw_kinetic_pick | bnw_kinetic_pick | tmt | 动能镐 | Kinetic Pick |
| weapons | bnw_heavy_fusion_cutter | bnw_heavy_fusion_cutter | tmt | 重型聚变切割器 | Heavy Fusion Cutter |
| weapons | bnw_thermobaric_cloud_deployment_rail | bnw_thermobaric_cloud_deployment_rail | tmt | 温压云团布撒导轨 | Thermobaric Cloud Deployment Rail |
| weapons | bnw_flare_gun | bnw_flare_gun | tmt | 信号枪 | Flare Gun |
| weapons | bnw_hou_yi_gauss_crossbow | bnw_hou_yi_gauss_crossbow | tmt | “后羿”高斯弩 | Hou Yi Gauss Crossbow |
| weapons | bnw_redrose_guided_javelin_array | bnw_redrose_guided_javelin_array | tmt | “红玫瑰”制导标枪阵列 | "RedRose" Guided Javelin Array |
| weapons | bnw_blackjack_cabled_dagger | bnw_blackjack_cabled_dagger | tmt | “黑杰克”系缆匕首 | Blackjack Cabled Dagger |
| weapons | bnw_th2_tomahawk | bnw_th2_tomahawk | tmt | TH2 战斧 | TH2 Tomahawk |
| weapons | bnw_blade_mantle | bnw_blade_mantle | tmt | 刀刃披风 | Blade Mantle |
| weapons | bnw_phase_tear | bnw_phase_tear | tmt | 相位裂痕 | Phase Tear |
| weapons | bnw_behold | bnw_behold | tmt | 谛视 | Behold |
| weapons | bnw_sacrificial_spear | bnw_sacrificial_spear | tmt | 献祭之枪 | Sacrificial Spear |
| weapons | bnw_serrated_sun_wormhole_stabilizer | bnw_serrated_sun_wormhole_stabilizer | tmt | “锯齿太阳”虫洞稳定器 | "Serrated Sun" Wormhole Stabilizer |
| weapons | bnw_cosmic_knife | bnw_cosmic_knife | tmt | 宇宙短刀 | Cosmic Knife |
| weapons | bnw_fusion_lance | bnw_fusion_lance | tmt | 聚变长枪 | Fusion Lance |
| weapons | bnw_dharmachakra | bnw_dharmachakra | tmt | 法轮 | Dharmachakra |
| weapons | bnw_flechette_shotgun | bnw_flechette_shotgun | tmt | 箭霰弹枪 | Flechette Shotgun |
| weapons | bnw_x_caliber_plasmacore | bnw_x_caliber_plasmacore | tmt | X-口径等离子堆芯 | X-Caliber Plasmacore |
| weapons | bnw_clarent | bnw_clarent | tmt | 克拉伦特 | Clarent |
| weapons | bnw_reverse_guillotine | bnw_reverse_guillotine | tmt | 逆向断头台 | Reverse Guillotine |
| weapons | bnw_chicxulub_heavy_shock_gauntlet | bnw_chicxulub_heavy_shock_gauntlet | tmt | “希克苏鲁伯”重型冲击臂铠 | Chicxulub Heavy Shock Gauntlet |
| weapons | bnw_fusion_pike | bnw_fusion_pike | tmt | 聚变长枪 | Fusion Pike |
| weapons | bnw_zweihander | bnw_zweihander | tmt | 双手巨剑 | Zweihander |
| weapons | bnw_saturation_bombardier | bnw_saturation_bombardier | tmt | 饱和轰炸炮 | Saturation Bombardier |
| weapons | bnw_near_light_rail | bnw_near_light_rail | tmt | 近光速磁轨炮 | Near-light Rail |
| weapons | bnw_karpov_shortwave_ads | bnw_karpov_shortwave_ads | tmt | “卡尔波夫”短波区域拒止系统 | Karpov Shortwave Area-Denial System |
| weapons | mw_ode_entourage_nexus | cb_entourage_nexus | odeon | 随行集群 | Entourage Nexus |
| weapons | mw_ode_ripjaw_tomahawk | PPMC_ripjaw_tomahawk | odeon | 裂颚战斧 | Ripjaw Tomahawk |
| weapons | mw_ode_redline_carbine | PPMC_redline_carbine | odeon | 红线卡宾枪 | Redline Carbine |
| weapons | mw_ode_cold_core_coffin | PPMC_cold_core_coffin | odeon | 冷核灵柩 | Cold Core Coffin |
| weapons | mw_ode_stapes_sub_machine_gun | PPMC_stapes_smg | odeon | 镫骨冲锋枪 | Stapes Sub Machine Gun |
| weapons | mw_ode_malleus | PPMC_malleus_maul | odeon | 锤骨 | Malleus |
| weapons | mw_ode_incus_mk5_cannon | PPMC_mk5_incus_cannon | odeon | 砧骨 MK5 大炮 | Incus MK5 Cannon |
| weapons | mw_ode_revolution_piledriver | PPMC_revolution_piledriver | odeon | 革命打桩机 | Revolution Piledriver |
| weapons | mw_ode_duality_gauss_shotgun | PPMC_duality_gauss_shotgun | odeon | 双态高斯霰弹枪 | Duality Gauss Shotgun |
| weapons | mw_ode_shademaker_missiles | PPMC_shademakers | odeon | 蔽日飞弹 | Shademaker Missiles |
| weapons | mw_ode_vulture_rockets | PPMC_vulture_rockets | odeon | 秃鹫火箭弹 | Vulture Rockets |
| weapons | mw_ode_dive_pike | PPMC_dive_pike | odeon | 俯冲长矛 | Dive Pike |
| weapons | mw_ode_helix_ballista | PPMC_helix_ballista | odeon | 螺旋弩炮 | Helix Ballista |
| weapons | mw_ode_black_bow_dmr | PPMC_black_bow_dmr | odeon | 黑弓精准射手步枪 | Black Bow DMR |
| weapons | mw_ode_cauterizer | fgto_cauterizer | odeon | 炙灼器 | Cauterizer |
| weapons | mw_ode_fulmination_axe | fgto_fulmination_axe | odeon | 烈爆战斧 | Fulmination Axe |
| weapons | mw_ode_nexus_flail | fgto_nexus_flail | odeon | 巢房连枷 | Nexus Flail |
| weapons | mw_ode_bespoke_blade | azai_clio_integrated | odeon | 定制之刃 | Bespoke Blade |
| weapons | mw_ode_cherrybomb_capsule_deployer | cherybomb_capsule_deployer | odeon | “樱桃炸弹”胶囊发射器 | "CHERRYBOMB" Capsule Deployer |
| weapons | mw_ode_verve_nexus | verve_nexus | odeon | VERVE 巢房 | VERVE Nexus |
| weapons | mw_ode_taikoblarer_alphorn | azai_taikoblarer_alphorn | odeon | 太鼓鸣号炮“阿尔卑斯长号” | Taikoblarer "ALPHORN" |
| weapons | mw_ode_drops_of_jupiter | azai_drops_of_jupiter | odeon | 木星雨滴 | Drops of Jupiter |
| weapons | mw_ode_love_gun | azai_love_gun | odeon | 爱之枪 | Love Gun |
| weapons | mw_ode_clearcutter_laser_platform | azai_clearcutter_laser_platform | odeon | 清伐激光“平台” | Clearcutter Laser “PLATFORM” |
| weapons | mw_ode_heavy_subwoofer_sunblotter | azai_heavy_subwoofer_sunblotter | odeon | 重型低音炮“蔽日者” | Heavy Subwoofer “SUNBLOTTER” |
| weapons | mw_ode_taikobooster_aria | azai_taikobooster_aria | odeon | 太鼓增压炮“咏叹调” | Taikobooster “ARIA” |
| weapons | mw_ode_taikobanger_harp | azai_unrania_integrated | odeon | 太鼓轰鸣电激光竖琴 | Taikobanger Electrolaser Harp |
| weapons | mw_ode_idol_glow_baton | azai_idol_glow_baton | odeon | “偶像”荧光棍 | "IDOL" Glow Baton |
| weapons | mw_ode_taikoblaster | azai_taikoblaster | odeon | 太鼓爆裂炮 | Taikoblaster |
| weapons | mw_ode_pep_nexus | azai_pep_nexus | odeon | PEP 巢房 | PEP Nexus |
| weapons | mw_ode_taikobeamer_lament | azai_taikobeamer_lament | odeon | 太鼓光束炮“哀歌” | Taikobeamer “LAMENT” |
| weapons | mw_ode_taikoboxer_banjo | azai_taikoboxer_banjo | odeon | 太鼓拳手“班卓琴” | Taikoboxer “BANJO” |
| weapons | mw_ode_taikobiter_plasma_oscillator | azai_taikobiter_plasma_oscillator | odeon | 太鼓噬咬者等离子振荡器 | Taikobiter Plasma Oscillator |
| weapons | mw_ode_hands_of_steel | fgto_stetind_integrated | odeon | 钢铁之手 | Hands of Steel |
| weapons | mw_ode_line_driver_slug_shotgun | fgto_sine-Driver_slug_shotgun | odeon | 线驱独头霰弹枪 | Line-Driver Slug Shotgun |
| weapons | mw_ode_hecatoncheires_smg | fgto_hecatoncheires_smg | odeon | 百臂巨人冲锋枪 | Hecatoncheires SMG |
| weapons | mw_ode_sphaerospermum_nexi | fgto_sphaerospermum_nexi | odeon | 球孢巢房 | Sphaerospermum Nexi |
| weapons | mw_ode_thermite_launcher | fgto_thermite_launcher | odeon | 铝热剂发射器 | Thermite Launcher |
| weapons | mw_ode_tide_nexus | fgto_tide_nexus | odeon | 潮汐巢房 | Tide Nexus |
| weapons | mw_ode_munchkin_pattern_simulated_weapon | fgto_munchkin-pattern_simulated_weapon | odeon | 强卡党式模拟武器 | Munchkin-Pattern Simulated Weapon |
| weapons | mw_ls_bracketing_bomblets | liminal_downfall_acedia_bracketbomb | liminal_space | 夹叉子母弹 | Bracketing Bomblets |
| weapons | mw_ls_sunrise | liminal_downfall_acedia_sunrise | liminal_space | 旭日 | Sunrise |
| weapons | mw_ls_unstoppable_force | liminal_downfall_acedia_unstoppableforce | liminal_space | 不可阻挡之“力” | Unstoppable FORCE |
| weapons | mw_ls_territorial_pulse | liminal_downfall_avarice_territorypulse | liminal_space | 领地脉冲 | Territorial Pulse |
| weapons | mw_ls_micromissile_launcher | liminal_downfall_avarice_micromissilelauncher | liminal_space | 微型导弹发射器 | Micromissile Launcher |
| weapons | mw_ls_lashback_whip | liminal_downfall_envy_lashbackwhip | liminal_space | 反抽鞭 | Lashback Whip |
| weapons | mw_ls_tenderizer | liminal_downfall_gluttony_tenderizer | liminal_space | 嫩肉锤 | Tenderizer |
| weapons | mw_ls_heartburn_cannon | liminal_downfall_gluttony_heartburn | liminal_space | 灼心加农炮 | Heartburn Cannon |
| weapons | mw_ls_annihilator_cannon | liminal_downfall_gluttony_annihilatorcannon | liminal_space | 湮灭加农炮 | Annihilator Cannon |
| weapons | mw_ls_trace_pistol | liminal_downfall_lust_tracepistol | liminal_space | 曳光手枪 | Trace Pistol |
| weapons | mw_ls_arc_rifle | liminal_downfall_lust_arcrifle | liminal_space | 电弧步枪 | Arc Rifle |
| weapons | mw_ls_impulse_launcher | liminal_downfall_pride_impulselauncher | liminal_space | 脉冲发射器 | Impulse Launcher |
| weapons | mw_ls_microwave_projector | liminal_downfall_pride_microwaveprojector | liminal_space | 微波投射器 | Microwave Projector |
| weapons | mw_ls_brightburn_blasters | liminal_downfall_pride_brightburnblasters | liminal_space | 耀灼爆能枪 | Brightburn Blasters |
| weapons | mw_ls_nanite_focus | liminal_downfall_sloth_nanitefocus | liminal_space | 纳米聚焦巢房 | Nanite Focus |
| weapons | mw_ls_grand_hammer | liminal_downfall_sloth_grandhammer | liminal_space | 巨锤 | Grand Hammer |
| weapons | mw_ls_whirlwind_blade | liminal_downfall_wrath_whirlwindblade | liminal_space | 旋风刃 | Whirlwind Blade |
| weapons | mw_ls_firebrand | liminal_downfall_wrath_firebrand | liminal_space | 火炬激光 | Firebrand |
| weapons | mw_ls_shockwave_cannon | liminal_downfall_wrath_shockwavecannon | liminal_space | 冲击波加农炮 | Shockwave Cannon |
| weapons | mw_ls_aggression | liminal_downfall_wrath_aggression | liminal_space | 侵攻 | Aggression |
| weapons | mw_ls_magicians_cane | liminalspace_moi_houdini_magicianscane | liminal_space | 魔术师手杖 | Magician's Cane |
| weapons | mw_ls_flauros_turret | liminalspace_moi_solomon_flaurosturret | liminal_space | 佛劳洛斯炮塔 | Flauros Turret |
| weapons | mw_ls_binding_ring | liminalspace_moi_solomon_bindingring | liminal_space | 束缚之环 | Binding Ring |
| weapons | mw_ls_sticky_charges | liminalspace_moi_zouyan_stickycharges | liminal_space | 粘性装药 | Sticky Charges |
| weapons | mw_ls_leigong_rifle | liminalspace_moi_zouyan_leigongrifle | liminal_space | 雷公步枪 | Leigong Rifle |
| weapons | mw_ls_servo_gauntlet | liminalspace_moi_amakusa_servogauntlet | liminal_space | 伺服臂铠 | Servo Gauntlet |
| weapons | mw_ls_plasma_wakizashi | liminalspace_moi_amakusa_plasmawakizashi | liminal_space | 等离子胁差 | Plasma Wakizashi |
| weapons | mw_ls_flare_naginata | liminalspace_moi_amakusa_flarenaginata | liminal_space | 耀斑薙刀 | Flare Naginata |
| weapons | mw_ls_spartoi_blade | liminalspace_moi_medea_spartoiblade | liminal_space | 龙牙兵刃 | Spartoi Blade |
| weapons | mw_ls_jasons_love | liminalspace_moi_medea_jasonslove | liminal_space | 伊阿宋之爱 | Jason's Love |
| weapons | mw_ls_precognitive_scimitar | liminalspace_moi_nimue_precognitivescimitar | liminal_space | 预知弯刀 | Precognitive Scimitar |
| weapons | mw_ls_paragon_blade | liminalspace_moi_nimue_paragonblade | liminal_space | 典范飞刃 | Paragon Blade |
| weapons | mw_ls_claiomh_solais | liminalspace_moi_nimue_claiomhsolais | liminal_space | 光之剑 | Claíomh Solais |
| weapons | mw_ls_precision_plasma_channel | liminalspace_moi_ptolemy_precisionplasmachannel | liminal_space | 精密等离子通道 | Precision Plasma Channel |
| weapons | mw_ls_orbital_strike | liminalspace_moi_ptolemy_orbitalstrike | liminal_space | 轨道打击 | Orbital Strike |
| weapons | mw_ls_blazer_smg | liminalspace_moi_morgana_blazersmg | liminal_space | 烈焰冲锋枪 | Blazer SMG |
| weapons | mw_ls_potentia_cane | liminalspace_mk1houdini_potentiacane | liminal_space | 势能手杖 | Potentia Cane |
| weapons | mw_ls_goetia | liminalspace_moi_solomon_goetia | liminal_space | 盖提亚 | Goetia |
| weapons | mw_ls_match_grade_gauss_rifle | liminalspace_mos_carmilla_matchgradegaussrifle | liminal_space | 竞赛级高斯步枪 | Match-Grade Gauss Rifle |
| weapons | mw_ls_terror_class_scattergun | liminalspace_mos_celeste_scattergun | liminal_space | 惊恐级霰弹枪 | Terror-Class Scattergun |
| weapons | mw_ls_erebus_hand_cannon | liminalspace_mos_celeste_erebushandcannon | liminal_space | 厄瑞玻斯手炮 | EREBUS Hand Cannon |
| weapons | mw_ls_helsing_class_combat_piton | liminalspace_mos_donner_helsingcombatpiton | liminal_space | 赫尔辛级战斗岩钉 | Helsing-Class Combat Piton |
| weapons | mw_ls_threaded_climbing_axe | liminalspace_mos_frankenstein_threadedaxe | liminal_space | 缆绳攀冰斧 | Threaded Climbing Axe |
| weapons | mw_ls_exacerbator_gauntlet | liminalspace_mos_frankenstein_exacerbatorgauntlet | liminal_space | 恶化臂铠 | Exacerbator Gauntlet |
| weapons | mw_ls_wristgun | liminalspace_mos_holiday_wristgun | liminal_space | 腕炮 | Wristgun |
| weapons | mw_ls_huckleberry_revolver_carbine | liminalspace_mos_holiday_huckleberry | liminal_space | 越橘转轮卡宾枪 | Huckleberry Revolver-Carbine |
| weapons | mw_ls_silvernoose_lasso | liminalspace_mos_holiday_silvernoose | liminal_space | “银绞索”套索 | “Silvernoose” Lasso |
| weapons | mw_ls_helen_class_rail_cannon | liminalspace_mos_phoenix_helenclassrailcannon | liminal_space | 海伦级磁轨炮 | Helen-Class Rail Cannon |
| weapons | mw_ls_yellowstone_reactor_cannon | liminalspace_mos_phoenix_yellowstonecannon | liminal_space | 黄石反应堆加农炮 | YELLOWSTONE Reactor Cannon |
| weapons | mw_ls_vulcan_gauss_cannon | liminalspace_mos_phoenix_vulcangausscannon | liminal_space | 火神高斯加农炮 | VULCAN Gauss Cannon |
| weapons | mw_ls_oversized_targeting_laser | liminalspace_mos_rasputin_oversizedlaser | liminal_space | 超大号激光指示器 | Oversized Targeting Laser |
| weapons | mw_ls_grandmother_autogun | liminalspace_mos_rasputin_grandmotherautogun | liminal_space | 祖母自动枪 | Grandmother Autogun |
| weapons | mw_ls_mantle_rifle_system | liminalspace_mos_zahhak_mantlerifle | liminal_space | 地幔步枪系统 | MANTLE Rifle System |
| weapons | mw_ls_viper_class_mech_taser | liminalspace_mos_zahhak_vipertaser | liminal_space | 毒蛇级机甲泰瑟 | Viper-Class Mech Taser |
| weapons | mw_ls_carrion_chirurgeon_claws | liminalspace_mos_donner_integrated | liminal_space | 食腐/外科关节利爪 | Carrion/Chirurgeon Articulated Claws |
| weapons | mw_exo_mfc_iwisa | mfc_iwisa | mfecane | 伊维萨战锤 | IWISA |
| weapons | mw_exo_mfc_zulu_shotgun | mfc_zulu_shotgun | mfecane | 祖鲁霰弹枪 | ZULU SHOTGUN |
| weapons | mw_exo_dr_pressurized_shot_sword | c1048c70-07cd-4d96-8b92-09d1b474980c | dead_rings | 加压射剑 | Pressurized Shot-Sword |
| weapons | mw_exo_dr_pulse_wave_cannon | c5d93ceb-25e4-491d-84c4-f5f505ee85d8 | dead_rings | 脉冲波大炮 | Pulse Wave Cannon |
| weapons | mw_exo_dr_verta_terric_skewer | c0fa4195-fde0-4646-95b6-64e40c93edd9 | dead_rings | 大地穿刺发射器 | Verta-Terric Skewer |
| weapons | mw_exo_dr_rupture_thermal_rifle | 788d0afc-d8e7-4034-929f-c82312e4e247 | dead_rings | “破裂”增幅热能步枪 | “Rupture” Amplified Thermal Rifle |
| weapons | mw_exo_dr_core_crusher | DeadRings_weapons_core_crusher | dead_rings | 破核步枪（LCP 附带） | Core Crusher |
| weapons | mw_exo_dr_oil_drinker_nanite_blade | DeadRings_weapons_“oil_drinker”_nanite_blade | dead_rings | “饮油者”纳米刃（LCP 附带） | “Oil Drinker” Nanite Blade |
| systems | ms_gmscc_pattern_b_concussion_charges | GMSC_systems_pattern-b_concussion_charges | gms_crisis_core | B型震荡装药 | PATTERN-B CONCUSSION CHARGES |
| systems | ms_gmscc_pattern_b_shock_charges | GMSC_systems_pattern-b_shock_charges | gms_crisis_core | B型电击装药 | Pattern-B Shock Charges |
| systems | ms_gmscc_micro_maintenance_suite | GMSC_systems_micro-maintenance_suite | gms_crisis_core | 微型维护套件 | MICRO-MAINTENANCE SUITE |
| systems | ms_gmscc_systems_override | GMSC_systems_systems_override_ | gms_crisis_core | 系统覆写 | SYSTEMS OVERRIDE  |
| systems | ms_sv_the_morrigan_class_nhp | 016 | sixth_voice | 莫瑞甘级NHP | The Morrígan-class NHP |
| systems | ms_sv_o_trickery | 020 | sixth_voice | 诡计作祟 | O' Trickery |
| systems | ms_sv_twilight_swarm | 021 | sixth_voice | 暮光集群 | Twilight Swarm |
| systems | ms_sv_bleakshadow_gate | 027 | sixth_voice | 苍影之门 | Bleakshadow Gate |
| systems | ms_sv_superpositional_profile | 512 | sixth_voice | 叠加态轮廓 | Superpositonal Profile |
| systems | ms_sv_pinpoint_mark | 309 | sixth_voice | 精准标记 | Pinpoint Mark |
| systems | ms_sv_w_i_n_g | 507 | sixth_voice | W.I.N.G | W.I.N.G |
| systems | ms_sv_jormungandr_class_nhp | 596 | sixth_voice | 耶梦加得级 NHP | Jörmungandr-Class NHP |
| systems | ms_sv_zip_type_engine | 580 | sixth_voice | ZIP 型引擎 | ZIP TYPE ENGINE |
| systems | ms_sv_hyper_engineered_munitions | 638 | sixth_voice | 超精工弹药 | HYPER ENGINEERED MUNITIONS |
| systems | ms_sv_trajectory_arc_mapper | 354 | sixth_voice | 弹道弧线测绘仪 | Trajectory Arc Mapper |
| systems | ms_sv_grit_latch_magnets | 17a5ccd2-48de-435b-a42e-9652e4e68ce8 | sixth_voice | 砂砾磁锁 | Grit Latch Magnets |
| systems | ms_sv_heaer | 31d03542-28ae-4221-a1df-58185ffa9d61 | sixth_voice | 高爆反万物弹 | HEAER |
| systems | ms_sv_hull_break_thrusters | 69cb8b16-300f-43be-b539-2d42003447a0 | sixth_voice | 破壳推进器 | Hull-break Thrusters |
| systems | ms_sv_flourishing_twirl | 02893472344 | sixth_voice | 华丽旋舞 | Flourishing Twirl |
| systems | ms_sv_dazzling_wind | 2302852093852 | sixth_voice | 炫风 | Dazzling Wind |
| systems | ms_sv_makibishi_magnets | 3479255 | sixth_voice | 磁力铁蒺藜 | Makibishi Magnets |
| systems | ms_sv_blinkblade_slice | 139248713204 | sixth_voice | 霎刃斩切 | Blinkblade Slice |
| systems | ms_sv_phase_cloud | 10948234923 | sixth_voice | 相位烟云 | Phase Cloud |
| systems | ms_sv_brigid_class_nhp | 3423423890423 | sixth_voice | 布里吉德级 NHP | Brigid-Class NHP |
| systems | ms_sv_emergency_armature | 09187310 | sixth_voice | 应急护甲 | Emergency Armature  |
| systems | ms_sv_wide_gaze_networks | 12474356534 | sixth_voice | 广视网络 | Wide Gaze Networks |
| systems | ms_sv_green_tide | 759887587598 | sixth_voice | 绿潮 | Green Tide |
| systems | ms_gs_myomuscular_reinforcement | ms_gs_myomuscular_reinforcement | grimm_sons | 肌束强化 | Myomuscular Reinforcement |
| systems | ms_gs_impact_harness | ms_gs_impact_harness | grimm_sons | 冲击挽具 | Impact Harness |
| systems | ms_gs_hyperimpact_brachial_mods | ms_gs_hyperimpact_brachial_mods | grimm_sons | 超冲击臂部模块 | Hyperimpact Brachial Mods |
| systems | ms_gs_dynamite_drive_system | ms_gs_dynamite_drive_system | grimm_sons | 炸药驱动系统 | Dynamite Drive System |
| systems | ms_gs_utility_saws | ms_gs_utility_saws | grimm_sons | 工用锯 | Utility Saws |
| systems | ms_gs_burst_coat | ms_gs_burst_coat | grimm_sons | 骤爆涂层 | Burst Coat |
| systems | ms_gs_boarkiller_reflex_module | ms_gs_boarkiller_reflex_module | grimm_sons | “野猪杀手”反射模块 | “Boarkiller” Reflex Module |
| systems | ms_gs_short_life_shielder | ms_gs_short-life_shielder_systems | grimm_sons | 短效护盾系统 | Short-Life Shielder Systems |
| systems | ms_gs_pontchartrain_entrenchment_tool | ms_gs_pontchartrain_entrenchment_tool | grimm_sons | “庞恰特雷恩”掘壕工具 | “Pontchartrain” Entrenchment Tool |
| systems | ms_gs_bulk_plating | ms_gs_bulk_plating | grimm_sons | 厚重镀层 | Bulk Plating |
| systems | ms_gs_rocky_mountain_defense_drone | ms_gs_rocky_mountain_defense_drone | grimm_sons | 落基山脉防御无人机 | Rocky Mountain Defense Drone |
| systems | ms_gs_full_mobility_rig | ms_gs_full_mobility_rig | grimm_sons | 全向机动装具 | Full Mobility Rig |
| systems | ms_gs_landspinner_mobility_mods | ms_gs_landspinner_secondary_mobility_modifications | grimm_sons | “陆旋轮”辅助机动改装 | “Landspinner” Secondary Mobility Modifications |
| systems | ms_gs_predictive_hunting_beacon | ms_gs_predictive_hunting_beacon | grimm_sons | 预测狩猎信标 | Predictive Hunting Beacon |
| systems | ms_gs_scathach_demi_intellect | ms_gs_scathach_class_demi-intellect | grimm_sons | 斯卡哈级半智体 | SCATHACH Class Demi-Intellect |
| systems | ms_gs_jump_drone | ms_gs_jump_drone | grimm_sons | 跳跃无人机 | Jump Drone |
| systems | ms_gs_armorer_drone | ms_gs_armorer_drone | grimm_sons | 军械师无人机 | Armorer Drone |
| systems | ms_gs_nanite_bolt | ms_gs_nanite_bolt | grimm_sons | 纳米矢 | Nanite Bolt |
| systems | ms_gs_ardent_charges | ms_gs_ardent_charges | grimm_sons | 炽烈装药 | Ardent Charges |
| systems | ms_gs_armorcladding_foundry | ms_gs_armorcladding_foundry | grimm_sons | 覆甲铸造炉 | Armorcladding Foundry |
| systems | ms_gs_overboost_drone | ms_gs_overboost_drone | grimm_sons | 超推无人机 | Overboost Drone |
| systems | ms_gs_overdress_drone | ms_gs_overdress_drone | grimm_sons | 外覆装甲无人机 | Overdress Drone |
| systems | ms_gs_iron_will | ms_gs_iron_will | grimm_sons | 钢铁意志 | Iron Will |
| systems | ms_gs_octocamo_ghillie | ms_gs_octocamo_ghillie | grimm_sons | 章鱼迷彩吉利服 | Octocamo Ghillie |
| systems | ms_gs_trick_charges | ms_gs_trick_charges | grimm_sons | 诡计装药 | Trick Charges |
| systems | ms_gs_gumdoll_holocaster | ms_gs_gumdoll-class_holocaster | grimm_sons | 胶偶级全息投射器 | Gumdoll-Class Holocaster |
| systems | ms_gs_ascalon_engines | ms_gs_ascalon_engines | grimm_sons | 阿斯卡隆引擎 | Ascalon Engines |
| systems | ms_gs_furioso_myomusculature | ms_gs_furioso_myomusculature | grimm_sons | “狂怒”拟肌束 | “Furioso” Myomusculature |
| systems | ms_gs_dogfighting_beacon | ms_gs_dogfighting_beacon | grimm_sons | 缠斗信标 | Dogfighting Beacon |
| systems | ms_gs_wild_bronco_reflex | ms_gs_wild_bronco_reflex_module | grimm_sons | “野马”反射模块 | “Wild Bronco” Reflex Module |
| systems | ms_gs_brawler_caging | ms_gs_brawler_caging | grimm_sons | 斗殴防滚架 | Brawler Caging |
| systems | ms_gs_wild_child_reflex | ms_gs_wild_child_reflex_booster | grimm_sons | “野孩子”反射记录仪 | “Wild Child” Reflex Recorder |
| systems | ms_gs_nitro_charger | ms_gs_nitro_charger | grimm_sons | 氮气增压器 | Nitro Charger |
| systems | ms_gs_foundational_mirror_logic | ms_gs_foundational_mirror_logic | grimm_sons | 基础镜逻辑 | Foundational Mirror Logic |
| systems | ms_gs_sandstorm_charges | ms_gs_sandstorm_charges | grimm_sons | 沙暴装药 | Sandstorm Charges |
| systems | ms_gs_displacement_mirrors | ms_gs_displacement_mirrors | grimm_sons | 位移镜 | Displacement Mirrors |
| systems | ms_gs_mirror_logic_charges | ms_gs_mirror-logic_charges | grimm_sons | 镜逻辑装药 | Mirror-Logic Charges |
| systems | ms_gs_dinazade_nhp | ms_gs_dinazade_class_nhp | grimm_sons | 迪纳扎德级 NHP | DINAZADE Class NHP |
| systems | ms_sr_rubblemaker_cannonade | short-rim_ms_rubblemaker-cannonade | short_rim | 碎垣炮击 | Rubblemaker Cannonade |
| systems | ms_sr_battery_configuration | short-rim_ms_battery-configuration | short_rim | 炮列构型 | Battery Configuration |
| systems | ms_sr_lightsout_suite | short-rim_ms_lightsout-suite | short_rim | 熄灯套件 | Lightsout Suite |
| systems | ms_sr_siren_drone | short-rim_ms_siren-drone | short_rim | 塞壬无人机 | Siren Drone |
| systems | ms_sr_blackout_drone | short-rim_ms_blackout-drone | short_rim | 黑幕无人机 | BLACKOUT Drone |
| systems | ms_sr_selene_class_nhp | short-rim_ms_SELENE-class-nhp | short_rim | 塞勒涅级 NHP | SELENE-Class NHP |
| systems | ms_sr_ironseeker_armor | short-rim_ms_ironseeker-armor | short_rim | 寻铁装甲 | Ironseeker Armor |
| systems | ms_sr_10destone_suite | short-rim_ms_10destone-suite | short_rim | 10destone 磁石套件 | 10destone Suite |
| systems | ms_sr_override_aura | short-rim_ms_override-aura | short_rim | 覆写灵光 | Override Aura |
| systems | ms_sr_ozymandias_class_nhp | short-rim_ms_ozymandias-class-nhp | short_rim | 奥斯曼狄斯级 NHP | OZYMANDIAS-Class NHP |
| systems | ms_sr_coolant_shield_infusion | short-rim_ms_coolant-shield-infusion | short_rim | 冷却护盾灌注 | Coolant-Shield Infusion |
| systems | ms_sr_cooperative_shield | short-rim_ms_cooperative-shield | short_rim | 协同护盾 | Cooperative Shield |
| systems | ms_sr_brilliant_aegis | short-rim_ms_brilliant-aegis | short_rim | 辉煌圣盾 | Brilliant Aegis |
| systems | ms_sr_guardian_engagement_suite | short-rim_ms_guardian-engagement-suite | short_rim | 守卫接战套件 | Guardian Engagement Suite |
| systems | ms_sr_brynhildr_class_nhp | short-rim_ms_brynhildr-class-nhp | short_rim | 布伦希尔德级 NHP | BRYNHILDR-Class NHP |
| systems | ms_sr_marshal_module | short-rim_ms_marshal-module | short_rim | 元帅模块 | Marshal Module |
| systems | ms_sr_phalanx_auto_coordinator | short-rim_ms_phalanx-auto-coordinator | short_rim | 方阵自动协调器 | Phalanx Auto-Coordinator |
| systems | ms_sr_linebreaker_pulse | short-rim_ms_linebreaker-pulse | short_rim | 破阵脉冲 | Linebreaker Pulse |
| systems | ms_sr_pinata_drone | short-rim_ms_pinata-drone | short_rim | 皮纳塔无人机 | Piñata Drone |
| systems | ms_sr_corrective_positioning_suite | short-rim_ms_corrective-positioning-suite | short_rim | 纠偏定位套件 | Corrective Positioning Suite |
| systems | ms_sr_ullr_class_nhp | short-rim_ms_ullr-class-nhp | short_rim | 乌勒尔级 NHP | ULLR-Class NHP |
| systems | ms_sr_adaptive_shroud | short-rim_ms_adaptive-shroud | short_rim | 自适应帷幕 | Adaptive Shroud |
| systems | ms_sr_nanite_charges | short-rim_ms_nanite-charges | short_rim | 纳米装药 | Nanite Charges |
| systems | ms_sr_seismic_sensors | short-rim_ms_seismic-sensors | short_rim | 地震感应器 | Seismic Sensors |
| systems | ms_sr_signal_scrambler_field | short-rim_ms_signal-scrambler-field | short_rim | 信号扰频场 | Signal Scrambler Field |
| systems | ms_sr_recursive_thermoreceptive_ping | short-rim_ms_recursive-thermoreceptive-ping | short_rim | 递归热感脉冲 | Recursive Thermoreceptive Ping |
| systems | ms_sr_fatigue_field | short-rim_ms_fatigue-field | short_rim | 疲劳力场 | Fatigue Field |
| systems | ms_sr_unyielding_combat_sheathe | short-rim_ms_unyielding-combat-sheathe | short_rim | “不屈”战斗外鞘 | "Unyielding" Combat Sheathe |
| systems | ms_sr_redistributable_plating | short-rim_ms_redistributable-plating | short_rim | 可再分配装甲板 | Redistributable Plating |
| systems | ms_sr_slide_hide_routines | short-rim_ms_slide-hide-subroutines | short_rim | 滑步/隐蔽程序 | Slide/Hide Subroutines |
| systems | ms_sr_springboard_module | short-rim_ms_springboard-module | short_rim | 跳板模块 | Springboard Module |
| systems | ms_sr_automatic_escape_subsystems | short-rim_ms_automatic-escape-subsystems | short_rim | 自动脱逃子系统 | Automatic Escape Subsystems |
| systems | ms_sr_lighthouse_drone | short-rim_ms_lighthouse-drone | short_rim | 灯塔无人机 | Lighthouse Drone |
| systems | ms_sr_trickshot_suite | short-rim_ms_trickshot-suite | short_rim | 花式射击套件 | Trickshot Suite |
| systems | ms_sr_electrified_razorwire | short-rim_ms_electrified-razorwire | short_rim | 通电刀片铁丝网 | Electrified Razorwire |
| systems | ms_sr_sympathetic_mag_lock | short-rim_ms_sympathetic-mag-lock | short_rim | 共振磁锁 | Sympathetic Mag-Lock |
| systems | ms_sr_emergency_shock | short-rim_ms_emergency-shock | short_rim | 紧急电击 | Emergency Shock |
| systems | ms_sr_magnetic_fracture_induction | short-rim_ms_magnetic-fracture-induction | short_rim | 磁致断裂诱导 | Magnetic Fracture Induction |
| systems | ms_sr_hephaestus_class_nhp | short-rim_ms_HEPHAESTUS-class-nhp | short_rim | 赫菲斯托斯级 NHP | HEPHAESTUS-Class NHP |
| systems | ms_ic_wall_of_blades | ms_wall_of_blades | intercorp | 剑刃之墙 | WALL OF BLADES |
| systems | ms_ic_reaper_stride | ms_reaper_stride | intercorp | 死神步态 | REAPER STRIDE |
| systems | ms_ic_pseudo_vault | ms_pseudo_vault | intercorp | 伪穹库 | PSEUDO VAULT |
| systems | ms_ic_field_maintenance_suite | ms_field_maintenance_suite | intercorp | 战地维护套件 | FIELD MAINTENANCE SUITE |
| systems | ms_ic_telescopic_stilts | ms_telescopic_stilts | intercorp | 伸缩高跷 | TELESCOPIC STILTS |
| systems | ms_ic_advanced_drone_upgrade | ms_advanced_drone_upgrade | intercorp | 先进无人机升级 | ADVANCED DRONE UPGRADE |
| systems | ms_ic_chrono_anchor | ms_chrono_anchor | intercorp | 时空锚点 | CHRONO ANCHOR |
| systems | ms_ic_stasis_trauma_response | ms_stasis_trauma_response | intercorp | 静滞创伤响应 | STASIS TRAUMA RESPONSE |
| systems | ms_ic_timestream_shredder | ms_timestream_shredder | intercorp | 时间流撕裂器 | TIME STREAM SHREDDER |
| systems | ms_ic_kairos_nhp | ms_kairos_class_nhp | intercorp | 凯洛斯级 NHP | KAIROS-CLASS NHP |
| systems | ms_ic_anticipatory_reactor_shielding | ms_anticipatory_reactor_shielding | intercorp | 预判式反应炉屏蔽 | ANTICIPATORY REACTOR SHIELDING |
| systems | ms_ic_misfortune_casino_suite | ms_misfortune_casino_suite | intercorp | 厄运赌场套件 | MISFORTUNE CASINO SUITE |
| systems | ms_ic_last_gamble | ms_last_gamble | intercorp | 最后一搏 | LAST GAMBLE |
| systems | ms_ic_reflex_booster | ms_reflex_booster | intercorp | 反射助推器 | REFLEX BOOSTER |
| systems | ms_ic_system_ripper | ms_system_ripper | intercorp | 系统撕裂器 | SYSTEM RIPPER |
| systems | ms_ic_vamp_coolant_siphon | ms_vamp_coolant_siphon | intercorp | “吸血鬼”冷却液虹吸器 | "VAMP" COOLANT SIPHON |
| systems | ms_ic_adonis_exo_plating | ms_adonis_exo_plating | intercorp | 阿多尼斯外骨骼镀层 | ADONIS EXO PLATING |
| systems | ms_ic_cushioned_cockpit | ms_cushioned_cockpit | intercorp | 缓冲驾驶舱 | CUSHIONED COCKPIT |
| systems | ms_ic_trajectory_reconstruction_matrix | ms_trajectory_reconstruction_matrix | intercorp | 弹道重构矩阵 | TRAJECTORY RECONSTRUCTION MATRIX |
| systems | ms_ic_pylos_nhp | ms_pylos_class_nhp | intercorp | 皮洛斯级 NHP | PYLOS-CLASS NHP |
| systems | ms_ic_overarching_principles | ms_overarching_principles | intercorp | 统御准则 | OVERARCHING PRINCIPLES |
| systems | ms_ic_systemic_ambivalence | ms_systemic_ambivalence | intercorp | 系统性矛盾 | SYSTEMIC AMBIVALENCE |
| systems | ms_ic_near_threat_spring_actuators | ms_near_threat_spring_actuators | intercorp | 近胁弹簧促动器 | NEAR-THREAT SPRING ACTUATORS |
| systems | ms_ic_crowning_ceremony | ms_crowning_ceremony | intercorp | 加冕仪式 | CROWNING CEREMONY |
| systems | ms_ic_cube_injection | ms_cube_injection | intercorp | CUBE 注入 | CUBE INJECTION |
| systems | ms_ic_reactor_failsafe | ms_reactor_failsafe | intercorp | 反应炉安全阀 | REACTOR FAILSAFE |
| systems | ms_ic_external_coolant_ports | ms_external_coolant_ports | intercorp | 外置冷却液接口 | EXTERNAL COOLANT PORTS |
| systems | ms_ic_solstice_shield | ms_solstice_shield | intercorp | 至日之盾 | SOLSTICE SHIELD |
| systems | ms_ic_refractor_drone | ms_refractor_drone | intercorp | 折射无人机 | REFRACTOR DRONE |
| systems | ms_ic_castor_nhp | ms_castor_class_nhp | intercorp | 卡斯托耳级 NHP | CASTOR-CLASS NHP |
| systems | ms_ic_resonance_shard_charges | ms_resonance_shard_charges | intercorp | 共振晶簇炸药 | RESONANCE SHARD CHARGES |
| systems | ms_ic_static_conductor_coils | ms_satic_conductor_coils | intercorp | 静电传导线圈 | STATIC CONDUCTOR COILS |
| systems | ms_ic_integrated_latticework | ms_integrated_latticework | intercorp | 集成晶格结构 | INTEGRATED LATTICEWORK |
| systems | ms_ic_helios_prism_array | ms_helios_prism_array | intercorp | 赫利俄斯棱镜阵列 | HELIOS PRISM ARRAY |
| systems | ms_ic_hoplon_nhp | ms_hoplon_class_nhp | intercorp | 霍普隆级 NHP | HOPLON-CLASS NHP |
| systems | ms_wfz_fireports | wz-fireports | waffenfabrik_zalewski | 射击孔 | FIREPORTS |
| systems | ms_wfz_deflection_plating | wz-deflection-plating | waffenfabrik_zalewski | 偏转装甲板 | DEFLECTION PLATING |
| systems | ms_wfz_schurzen | wz-schurzen | waffenfabrik_zalewski | 侧裙装甲 | SCHURZEN |
| systems | ms_wfz_multispectral_iff | wz-multispectral-iff-processors | waffenfabrik_zalewski | 多光谱敌我识别处理器 | MULTISPECTRAL IFF PROCESSORS |
| systems | ms_wfz_babka_comp_con | wz-babka-compcon | waffenfabrik_zalewski | “巴布卡级”伙伴/礼宾单元 | BABKA CLASS COMP/CON |
| systems | ms_wfz_casing_thermal_sinks | wz-casing-thermal-sinks | waffenfabrik_zalewski | 弹壳散热槽 | CASING THERMAL SINKS |
| systems | ms_wfz_mewa_rangefinder_uplink | wz-mewa-rangefinder-uplink | waffenfabrik_zalewski | “海鸥”测距上行链路 | MEWA RANGEFINDER UPLINK |
| systems | ms_wfz_bruchmuller_fire_control | wz-brunchmuller-fire-control | waffenfabrik_zalewski | 布鲁赫米勒火控系统 | BRUCHMULLER FIRE CONTROL |
| systems | ms_wfz_uprising_circuits | wz-uc | waffenfabrik_zalewski | 起义回路 | UPRISING CIRCUITS |
| systems | ms_wfz_integrated_ammo_printers | wz-itegrated-ammo-printers | waffenfabrik_zalewski | 集成弹药打印机 | INTEGRATED AMMO PRINTERS |
| systems | ms_wfz_integrated_weapon_printer | wz-integrated-weapon-printer | waffenfabrik_zalewski | 集成武器打印机 | INTEGRATED WEAPON PRINTER |
| systems | ms_wfz_mob_ruler | wz-mob-ruler | waffenfabrik_zalewski | 暴民统领 | MOB RULER |
| systems | ms_wfz_electrostatic_purge | wz-electrostatic-purge | waffenfabrik_zalewski | 静电清除 | ELECTROSTATIC PURGE |
| systems | ms_wfz_electrostatic_inverter | wz-electrostatic-inverter | waffenfabrik_zalewski | 静电逆变器 | ELECTROSTATIC INVERTER |
| systems | ms_wfz_carbine_halny | wz-carbide-halny | waffenfabrik_zalewski | 卡宾焚风 | CARBINE HALNY |
| systems | ms_wfz_electrostatic_blitz | wz-electrostatic-blitz | waffenfabrik_zalewski | 静电闪击 | ELECTROSTATIC BLITZ |
| systems | ms_wfz_wurtzite_seeding_system | wz-wurtzite-seeding-system | waffenfabrik_zalewski | 纤锌矿播撒系统 | WURTZITE SEEDING SYSTEM |
| systems | ms_wfz_blister_charges | wz-blister-charges | waffenfabrik_zalewski | 囊泡装药 | BLISTER CHARGES |
| systems | ms_wfz_extensible_armatures | wz-extensible-armatures | waffenfabrik_zalewski | 可伸缩臂架 | EXTENSIBLE ARMATURES |
| systems | ms_wfz_polewnik_shock_array | wz-polewnik-shock-absorption-array | waffenfabrik_zalewski | 波莱夫尼克减震阵列 | POLEWNIK SHOCK ABSORPTION ARRAY |
| systems | ms_wfz_polewnik_boost_launcher | wz-polewnik-boost-launcher | waffenfabrik_zalewski | 波莱夫尼克推进发射器 | POLEWNIK BOOST LAUNCHER |
| systems | ms_wfz_chamiec_ux_scrambler | wz-chamiec-ux-scrambler | waffenfabrik_zalewski | 哈米茨 UX 扰乱器 | CHAMIEC UX SCRAMBLER |
| systems | ms_wfz_sulowski_hardware_overload | wz-shos | waffenfabrik_zalewski | 苏沃夫斯基硬件过载系统 | Sułowski Hardware Overload System |
| systems | ms_wfz_distributed_processor_tap | wz-distributed-processor-tap | waffenfabrik_zalewski | 分布式处理器分接 | DISTRIBUTED PROCESSOR TAP |
| systems | ms_wfz_woodpecker_algorithms | wz-cs-woodpecker-algorithms | waffenfabrik_zalewski | C-S“啄木鸟”算法 | C-S “WOODPECKER” ALGORITHMS |
| systems | ms_wfz_collapsible_magazine | wz-collapsible-magazine | waffenfabrik_zalewski | 折叠弹匣 | COLLAPSIBLE MAGAZINE |
| systems | ms_wfz_ceramic_microcapacitor | wz-ceramic-microcapacitor | waffenfabrik_zalewski | 陶瓷微电容 | CERAMIC MICROCAPACITOR |
| systems | ms_wfz_magnetic_arc_plating | wz-magnetic-arc-plating | waffenfabrik_zalewski | 磁弧装甲板 | MAGNETIC ARC PLATING |
| systems | ms_wfz_vaporizer_engine | wz-vaporizer-engine | waffenfabrik_zalewski | 汽化引擎 | VAPORIZER ENGINE |
| systems | ms_wfz_fence_drones | wz-fence-drones | waffenfabrik_zalewski | 栅栏无人机 | FENCE DRONES |
| systems | ms_wfz_heavy_drone_frames | wz-heavy-drone-frames | waffenfabrik_zalewski | 重型无人机骨架 | HEAVY DRONE FRAMES |
| systems | ms_wfz_beam_drones | wz-beam-drones | waffenfabrik_zalewski | 光束无人机 | BEAM DRONES |
| systems | ms_wfz_harmonic_inductor | wz-harmonic-inductor | waffenfabrik_zalewski | 谐振电感器 | Harmonic Inductor |
| systems | ms_wfz_mole_miner_turret | wz-mole-miner-turret | waffenfabrik_zalewski | 鼹鼠采矿炮塔 | MOLE MINER TURRET |
| systems | ms_wfz_seismic_microcharges | wz-seismic-microcharges | waffenfabrik_zalewski | 地震微装药 | SEISMIC MICROCHARGES |
| systems | ms_wfz_shift_gears | wz-shift-gears | waffenfabrik_zalewski | 换挡 | SHIFT GEARS |
| systems | ms_wfz_road_warrior | wz-road-warrior | waffenfabrik_zalewski | 公路勇士 | ROAD WARRIOR |
| systems | ms_wfz_torque_convertors | wz-torque-convertors | waffenfabrik_zalewski | 液力变矩器 | TORQUE CONVERTORS |
| systems | ms_wfz_stosstaktik | wz-stosstaktik | waffenfabrik_zalewski | 冲击战术 | STOSSTAKTIK |
| systems | ms_wfz_spineless_construction | wz-spineless-construction | waffenfabrik_zalewski | 无脊结构 | SPINELESS CONSTRUCTION |
| systems | ms_wfz_zischagge_plating | wz-zischagge-plate | waffenfabrik_zalewski | 齐舍格护板 | Zischägge Plating |
| systems | ms_wfz_countermeasure_analytics | wz-countermeasure-analytics | waffenfabrik_zalewski | 反制分析系统 | COUNTERMEASURE ANALYTICS |
| systems | ms_wfz_concussion_hydraulics | wz-concussion-hydraulics | waffenfabrik_zalewski | 震荡液压 | Concussion Hydraulics |
| systems | ms_wfz_ablative_teleporter | wz-ablative-teleporter | waffenfabrik_zalewski | 烧蚀传送器 | ABLATIVE TELEPORTER |
| systems | ms_wfz_ideal_romantic_scrapcode | wz-ideal-romantic-scrapcode | waffenfabrik_zalewski | 唯心/浪漫残码 | IDEAL/ROMANTIC SCRAPCODE |
| systems | ms_wfz_svejk_nhp | wz-svejk | waffenfabrik_zalewski | 帅克级 NHP | SVEJK-CLASS NHP |
| systems | ms_mfc_reinforced_sub_dermal_plating | reinforced_sub-dermal_plating | mfecane | 强化皮下装甲板 | REINFORCED SUB-DERMAL PLATING |
| systems | ms_mfc_ingoma | ingoma | mfecane | 因戈马战歌 | INGOMA |
| systems | ms_mfc_the_crushing | the_crushing | mfecane | 碾压之势 | THE CRUSHING |
| systems | ms_mfc_project_the_ikanda | project_the_ikanda | mfecane | 投射因坎达 | PROJECT THE IKANDA |
| systems | ms_mfc_pillar_of_mfecane | mfc_pillars_of_mfecane | mfecane | 姆费卡内之柱 | PILLARS OF MFECANE |
| systems | ms_mfc_terraforming_engines | mfc_terraforming_engines | mfecane | 地形改造引擎 | TERRAFORMING ENGINES |
| systems | ms_mfc_creation_directive_gravity_isolation | mfc_creation_directive:Gravity Isolation | mfecane | 创生指令：重力隔离 | CREATION DIRECTIVE: GRAVITY ISOLATION |
| systems | ms_mfc_beckon_emva_kwempilo | mfc_beckon_emva_kwempilo | mfecane | 召唤死后彼岸 | BECKON EMVA KWEMPILO |
| systems | ms_mfc_bend_the_knee | mfc_bend_the_knee | mfecane | 屈膝臣服 | BEND THE KNEE |
| systems | ms_mfc_release_the_bull | mfc_release_the_bulls | mfecane | 释放狂牛 | RELEASE THE BULLS |
| systems | ms_mfc_reactionary_reposition_thrusters | mfc_reactionry_reposition_thrusters | mfecane | 反应式换位推进器 | REACTIONARY REPOSTION THRUSTERS |
| systems | ms_mfc_self_guiding_combat_shielding | mfc_self_guiding_combat_shielding | mfecane | 自导战斗护盾 | SELF GUIDING COMBAT SHIELDING |
| systems | ms_mfc_glitch_pulse_wave | mfc_glitch_pulse_wave | mfecane | 故障脉冲波 | GLITCH PULSE WAVE |
| systems | ms_mfc_mfecanes_stamina | mfc_mfecane's_stamina:_continue_till_they_break | mfecane | 姆费卡内的耐力：战至其崩毁 | MFECANE'S STAMINA: CONTINUE TILL THEY BREAK |
| systems | ms_nww_glimmer_in_your_eye | NWW_systems_glimmer_in_your_eye | new_wild_west | 眼中微光 | Glimmer In Your Eye |
| systems | ms_nww_oxidation_virus | NWW_systems_oxidation_virus | new_wild_west | 氧化病毒 | Oxidation Virus |
| systems | ms_nww_reinforced_personal_drone | NWW_systems_reinforced_personal_drone | new_wild_west | 强化个人无人机 | Reinforced Personal Drone |
| systems | ms_nww_business_judgement | NWW_systems_business_judgement | new_wild_west | 商业判断 | Business Judgement |
| systems | ms_nww_artaud_class_nhp | NWW_systems_artaud-class_nhp | new_wild_west | 阿尔托级 NHP | Artaud-Class NHP |
| systems | ms_nww_jury_rigging | NWW_systems_jury_rigging | new_wild_west | 应急拼装 | Jury Rigging |
| systems | ms_nww_smartfire_intercept_drone | NWW_systems_smartfire_intercept_drone | new_wild_west | 智火拦截无人机 | Smartfire Intercept Drone |
| systems | ms_nww_nietzsche_class_nhp | NWW_systems_nietzsche-class_nhp | new_wild_west | 尼采级 NHP | NIETZSCHE-Class NHP |
| systems | ms_nww_targeting_swarm | NWW_systems_targeting_swarm | new_wild_west | 瞄准蜂群 | Targeting Swarm |
| systems | ms_nww_botfly_drone | NWW_systems_botfly_drone | new_wild_west | 肤蝇无人机 | Botfly Drone |
| systems | ms_nww_hand_bomb | NWW_systems_hand_bomb | new_wild_west | 手置爆弹 | Hand Bomb |
| systems | ms_nww_backpacker_drone | NWW_systems_backpacker_drone | new_wild_west | 背包客无人机 | Backpacker Drone |
| systems | ms_nww_emplacement_shovel | NWW_systems_emplacement_shovel | new_wild_west | 阵地掘进铲 | Emplacement Shovel |
| systems | ms_nww_rc_spotter | NWW_systems_rc_spotter | new_wild_west | 遥控观测机 | RC Spotter |
| systems | ms_nww_rhea_supply_system | NWW_systems_rhea_supply_system | new_wild_west | 瑞亚补给系统 | Rhea Supply System |
| systems | ms_nww_crossup | NWW_systems_crossup | new_wild_west | 跨位突袭 | Crossup |
| systems | ms_nww_whirlwind | NWW_systems_whirlwind | new_wild_west | 旋风 | Whirlwind |
| systems | ms_nww_nanite_thrower | NWW_systems_nanite_thrower | new_wild_west | 纳米抛射器 | Nanite Thrower |
| systems | ms_nww_rigged_fuel_injection | NWW_systems_rigged_fuel_injection | new_wild_west | 私改燃料喷注 | Rigged Fuel Injection |
| systems | ms_nww_snaptrap | NWW_systems_snaptrap | new_wild_west | 捕兽夹 | Snaptrap |
| systems | ms_nww_manual_failsafes | NWW_systems_manual_failsafes | new_wild_west | 手动失效保护 | Manual Failsafes |
| systems | ms_nww_skeleton_crew_subalterns | NWW_systems_"skeleton_crew"_subalterns | new_wild_west | “骷髅班底”次级体 | "Skeleton Crew" Subalterns |
| systems | ms_nww_ranger_links | NWW_systems_ranger_links | new_wild_west | 游骑兵链路 | Ranger Links |
| systems | ms_nww_friendship_core | NWW_systems_friendship_core | new_wild_west | 友谊核心 | Friendship Core |
| systems | ms_nww_ten_ton_systems | NWW_systems_ten_ton_systems | new_wild_west | 十吨级系统 | Ten Ton Systems |
| systems | ms_nww_sharpshooter_links | NWW_systems_sharpshooter_links | new_wild_west | 神枪手链路 | Sharpshooter Links |
| systems | ms_nww_upcycle | NWW_systems_upcycle | new_wild_west | 循环再造 | Upcycle |
| systems | ms_nww_hypertextual_linkages | NWW_systems_hypertextual_linkages | new_wild_west | 超文本链接 | Hypertextual Linkages |
| systems | ms_nww_juliette_missiles | NWW_systems_juliette_missiles | new_wild_west | 朱丽叶导弹 | Juliette Missiles |
| systems | ms_nww_overtures | NWW_systems_overtures | new_wild_west | 序曲 | Overtures |
| systems | ms_nww_ready_for_anything | NWW_systems_ready_for_anything | new_wild_west | 万全准备 | Ready For Anything |
| systems | ms_nww_rapid_reboot | NWW_systems_rapid_reboot | new_wild_west | 快速开机 | Rapid Reboot |
| systems | ms_nww_cerberus_reactor | NWW_systems_cerberus_reactor | new_wild_west | 刻耳柏洛斯反应堆 | CERBERUS Reactor |
| systems | ms_nww_schematic_charges | NWW_systems_schematic_charges | new_wild_west | 蓝图装药 | SCHEMATIC CHARGES |
| systems | ms_nww_safety_threshold | NWW_systems_safety_threshold | new_wild_west | 安全阈值 | SAFETY THRESHOLD |
| systems | ms_nww_base_charges | NWW_systems_base_charges | new_wild_west | 基础装药 | BASE CHARGES |
| systems | ms_nww_explosive_printers | NWW_systems_explosive_printers | new_wild_west | 炸药打印机 | EXPLOSIVE PRINTERS |
| systems | ms_nww_gravity_latch | NWW_systems_gravity_latch | new_wild_west | 引力栓锁 | GRAVITY LATCH |
| systems | ms_nww_flak_bombs | NWW_systems_flak_bombs | new_wild_west | 破片炸弹 | Flak Bombs |
| systems | ms_nww_pep_talk | NWW_systems_pep_talk | new_wild_west | 鼓劲打气 | Pep Talk |
| systems | ms_nww_angular_facing_support | NWW_systems_angular_facing_support | new_wild_west | 倾角朝向支援 | Angular Facing Support |
| systems | ms_nww_sonar_charges | NWW_systems_sonar_charges | new_wild_west | 声呐装药 | SONAR Charges |
| systems | ms_nww_targeted_fire | NWW_systems_targeted_fire | new_wild_west | 集火打击 | Targeted Fire |
| systems | ms_dr_hardlight_parrying_shield | DeadRings_systems_hardlight_parrying_shield | dead_rings | 硬光招架护盾 | Hardlight Parrying Shield |
| systems | ms_dr_type_1_repair_shielding | DeadRings_systems_type-1_repair_shielding | dead_rings | 一型维修护盾 | Type-1 Repair Shielding |
| systems | ms_dr_fire_at_will | DeadRings_systems_fire_at_will | dead_rings | 自由开火 | FIRE AT WILL |
| systems | ms_dr_advance_retreat_module | DeadRings_systems_advance/retreat_module | dead_rings | 前进/撤退模块 | ADVANCE/RETREAT Module |
| systems | ms_dr_amaterasu_comp_con | DeadRings_systems_amaterasu-class_comp/con | dead_rings | 天照级礼宾单元 | AMATERASU-Class COMP/CON |
| systems | ms_dr_burnout_signal_amplifier | DeadRings_systems_burnout_signal_amplifier | dead_rings | 燃尽信号放大器 | Burnout Signal Amplifier |
| systems | ms_dr_searing_gaze | DeadRings_systems_searing_gaze_sensor_array | dead_rings | 灼目凝视传感器阵列 | SEARING GAZE Sensor Array |
| systems | ms_dr_reticence_logic_suite | DeadRings_systems_reticence_logic_suite | dead_rings | 缄默逻辑套件 | RETICENCE Logic Suite |
| systems | ms_dr_sol_parable | DeadRings_systems_sol_parable | dead_rings | 烈日寓言 | SOL Parable |
| systems | ms_dr_equinox_reflection_pools | DeadRings_systems_equinox_reflection_pools | dead_rings | 分点映池 | EQUINOX Reflection Pools |
| systems | ms_dr_eclipse_umbral_membrane | DeadRings_systems_eclipse_umbral_membrane | dead_rings | 日蚀本影膜 | ECLIPSE Umbral Membrane |
| systems | ms_dr_nebulous_omen | DeadRings_systems_nebulous_omen | dead_rings | 迷蒙征兆 | Nebulous Omen |
| systems | ms_dr_frija_nhp | DeadRings_systems_frija-class_nhp | dead_rings | 弗丽雅级 NHP | FRIJA-Class NHP |
| systems | ms_dr_disruption_field_generator | DeadRings_systems_disruption_field_generator | dead_rings | 扰乱力场发生器 | Disruption Field Generator |
| systems | ms_dr_barbed_autosweeper | DeadRings_systems_barbed_autosweeper | dead_rings | 倒刺自动清扫机 | Barbed Autosweeper |
| systems | ms_dr_architect_exe | DeadRings_systems_architect.exe | dead_rings | 建筑师.exe | ARCHITECT.exe |
| systems | ms_dr_enki_nhp | DeadRings_systems_enki-class_nhp | dead_rings | 恩基级 NHP | ENKI-Class NHP |
| systems | ms_dr_titan_drone | DeadRings_systems_titan_drone | dead_rings | 泰坦无人机 | TITAN Drone |
| systems | ms_dr_exigence_inertia_field | DeadRings_systems_exigence_inertia_field | dead_rings | 急迫惯性力场 | EXIGENCE Inertia Field |
| systems | ms_dr_catalytic_statute | DeadRings_systems_catalytic_statute | dead_rings | 催化法令 | CATALYTIC Statute |
| systems | ms_dr_graviton_mandate | DeadRings_systems_graviton_mandate | dead_rings | 引力子敕令 | GRAVITON Mandate |
| systems | ms_dr_guiding_hand | DeadRings_systems_guiding_hand_support_platform | dead_rings | 引导之手支援平台 | GUIDING HAND Support Platform |
| systems | ms_dr_hierophantic_divestiture | DeadRings_systems_hierophantic_divestiture | dead_rings | 圣司剥夺 | HIEROPHANTIC DIVESTITURE |
| systems | ms_dr_lockdown_bulwarks | DeadRings_systems_“lockdown”_bulwarks | dead_rings | “封锁”壁垒 | “Lockdown” Bulwarks |
| systems | ms_dr_chassis_mounted_supercharger | DeadRings_systems_chassis-mounted_supercharger | dead_rings | 机架挂载式增压器 | Chassis-Mounted Supercharger |
| systems | ms_dr_ricochet_mods | DeadRings_systems_ricochet_mods | dead_rings | 反弹改装 | Ricochet Mods |
| systems | ms_dr_knuckleduster_missile_pods | DeadRings_systems_knuckleduster_missile_pods | dead_rings | 指虎导弹巢 | KNUCKLEDUSTER Missile Pods |
| systems | ms_dr_bloodhound_chaser_suite | DeadRings_systems_bloodhound_chaser_suite | dead_rings | 寻血猎犬追击套件 | BLOODHOUND Chaser Suite |
| systems | ms_dr_executioner_rigging | DeadRings_systems_executioner_rigging | dead_rings | 处刑官索具 | EXECUTIONER Rigging |
| systems | ms_dr_nazir_nhp | DeadRings_systems_nazir-class_nhp | dead_rings | 纳齐尔级 NHP | NAZIR-Class NHP |
| systems | bns_total_shutdown | bns_total_shutdown | tmt | 全面宕机 | Total Shutdown |
| systems | bnp_breach_protocol | bnp_breach_protocol | tmt | “突入”协定 | BREACH Protocol |
| systems | bnai_legion_compcon | bnai_legion_compcon | tmt | “军团级”伙伴/礼宾单元 | LEGION-Class COMP/CON |
| systems | bns_active_scanner | bns_active_scanner | tmt | 主动扫描仪 | Active Scanner |
| systems | bnr_spotter_array | bnr_spotter_array | tmt | 观测阵列 | Spotter Array |
| systems | bns_sapper_kit | bns_sapper_kit | tmt | 工兵套件 | Sapper Kit |
| systems | bns_core_spike | bns_core_spike | tmt | 核心楔钉 | Core Spike |
| systems | bns_hostile_takeover | bns_hostile_takeover | tmt | 强行接管 | Hostile Takeover |
| systems | bns_aerosolized_whitewash | bns_aerosolized_whitewash | tmt | 气溶胶白浴喷雾 | Aerosolized Whitewash |
| systems | bns_targeting_beacon | bns_targeting_beacon | tmt | 目标指示信标 | Targeting Beacon |
| systems | bns_phoenix_flare | bns_phoenix_flare | tmt | “凤凰”热焰弹 | Phoenix Flare |
| systems | bnd_claptrap | bnd_claptrap | tmt | 响板陷阱 | Claptrap |
| systems | bnd_osun_subaltern_squad | bnd_osun_subaltern_squad | tmt | OS-Un 次级体班组 | OS-Un Subaltern Squad |
| systems | bnd_powder_monkey_ammo_depot | bnd_powder_monkey_ammo_depot | tmt | “火药猴”弹药库 | "Powder Monkey" Ammo Depot |
| systems | bns_magma_carapace | bns_magma_carapace | tmt | 熔岩甲壳 | Magma Carapace |
| systems | bns_glancing_blow | bns_glancing_blow | tmt | 偏斜顺劈 | Glancing Blow |
| systems | bns_thermoregulator | bns_thermoregulator | tmt | 热力调节器 | Thermoregulator |
| systems | bns_material_scanner | bns_material_scanner | tmt | 材质扫描仪 | Material Scanner |
| systems | bns_magnetic_claw | bns_magnetic_claw | tmt | 磁力抓爪 | Magnetic Claw |
| systems | bnai_svarog_nhp | bnai_svarog_nhp | tmt | 斯瓦罗格级 NHP | SVAROG-Class NHP |
| systems | bns_thermal_shock | bns_thermal_shock | tmt | 热冲击 | Thermal Shock |
| systems | bns_catalyst_charges | bns_catalyst_charges | tmt | 催化装药 | Catalyst Charges |
| systems | bnt_moths_to_a_flame | bnt_moths_to_a_flame | tmt | 飞蛾扑火 | Moths to a Flame |
| systems | bns_ring_of_fire | bns_ring_of_fire | tmt | 烈焰之环 | Ring of Fire |
| systems | bnt_iff_spoof | bnt_iff_spoof | tmt | 敌我识别欺骗 | IFF Spoof |
| systems | bnp_rail_accelerator | bnp_rail_accelerator | tmt | 导轨加速器 | Rail Accelerator |
| systems | bns_data_cloak | bns_data_cloak | tmt | 数据披风 | Data Cloak |
| systems | bnai_change_nhp | bnai_change_nhp | tmt | 嫦娥级 NHP | Chang'e-Class NHP |
| systems | bns_articulation_sync | bns_articulation_sync | tmt | 关节同步机构 | Articulation Sync |
| systems | bns_interjection_weave | bns_interjection_weave | tmt | 间插织网 | Interjection Weave |
| systems | bns_phase_charges | bns_phase_charges | tmt | 相位装药 | Phase Charges |
| systems | bnai_cliodhna_nhp | bnai_cliodhna_nhp | tmt | 克莉奥娜级 NHP | Cliodhna-Class NHP |
| systems | bns_data_lash | bns_data_lash | tmt | 数据鞭笞 | Data Lash |
| systems | bns_meta_altar | bns_meta_altar | tmt | 元祭坛 | Meta-Altar |
| systems | bns_enthrall | bns_enthrall | tmt | 慑魂 | Enthrall |
| systems | bnt_ur_packet | bnt_ur_packet | tmt | #_乌尔数据包 | #_Ur Packet |
| systems | bnt_relativistic_gate | bnt_relativistic_gate | tmt | 相对论界门 | Relativistic Gate |
| systems | bnt_gravitic_crush | bnt_gravitic_crush | tmt | 引力碾压 | Gravitic Crush |
| systems | bnt_ashes_to_ashes | bnt_ashes_to_ashes | tmt | 尘归尘 | Ashes to Ashes |
| systems | bnai_astraeus_nhp | bnai_astraeus_nhp | tmt | 阿斯特赖俄斯级 NHP | ASTRAEUS-Class NHP |
| systems | bns_dual_fist | bns_dual_fist | tmt | 双拳连击 | Dual Fist |
| systems | bnt_seven_stars_suite | bnt_seven_stars_suite | tmt | 七星套件 | Seven Stars Suite |
| systems | bns_blade_breaker | bns_blade_breaker | tmt | 破刃术 | Blade Breaker |
| systems | bnp_ten_thousand_arms | bnp_ten_thousand_arms | tmt | 万臂神通 | Ten Thousand Arms |
| systems | bnai_ravana_nhp | bnai_ravana_nhp | tmt | 罗波那级 NHP | RAVANA-Class NHP |
| systems | bnd_salvager_drone | bnd_salvager_drone | tmt | 打捞无人机 | Salvager Drone |
| systems | bns_flash_combat_data | bns_flash_combat_data | tmt | 闪存战斗数据 | Flash Combat Data |
| systems | bns_corrosive_charges | bns_corrosive_charges | tmt | 腐蚀装药 | Corrosive Charges |
| systems | bnd_shackle_drone | bnd_shackle_drone | tmt | 枷锁无人机 | Shackle Drone |
| systems | bnt_kingslayer | bnt_kingslayer | tmt | 弑王者 | Kingslayer |
| systems | bns_ultracharger | bns_ultracharger | tmt | 极限超充器 | Ultracharger |
| systems | bns_full_chassis_reinforcement | bns_full_chassis_reinforcement | tmt | 全底盘加固 | Full-Chassis Reinforcement |
| systems | bnd_charging_nexus | bnd_charging_nexus | tmt | 充能中枢 | Charging Nexus |
| systems | bns_avalon_generator | bns_avalon_generator | tmt | 阿瓦隆发生器 | Avalon Generator |
| systems | bns_breach_shield | bns_breach_shield | tmt | 破障盾 | Breach Shield |
| systems | bns_joint_mobility_recalibration | bns_joint_mobility_recalibration | tmt | 关节机动再校准 | Joint Mobility Recalibration |
| systems | bnp_hellfire_thrusters | bnp_hellfire_thrusters | tmt | 地狱火推进器 | Hellfire Thrusters |
| systems | bns_blade_guard | bns_blade_guard | tmt | 横刃格挡 | Blade Guard |
| systems | bnp_iron_hand_heat_shunt | bnp_iron_hand_heat_shunt | tmt | “铁手”导热分流器 | "Iron Hand" Heat Shunt |
| systems | bnai_thor_nhp | bnai_thor_nhp | tmt | 索尔级 NHP | THOR-Class NHP |
| systems | bnd_turul_drone | bnd_turul_drone | tmt | 图鲁尔无人机 | Turul Drone |
| systems | bnt_reactor_overcrank | bnt_reactor_overcrank | tmt | 反应炉超频强驱 | Reactor Overcrank |
| systems | bns_conquerors_path | bns_conquerors_path | tmt | 征服者坦途 | Conqueror's Path |
| systems | bns_static_link | bns_static_link | tmt | 静电链接 | Static Link |
| systems | bns_era | bns_era | tmt | 爆炸反应装甲（E.R.A.） | E.R.A. |
| systems | bns_carrying_handle | bns_carrying_handle | tmt | 便携提手 | Carrying Handle |
| systems | bnd_thumper | bnd_thumper | tmt | 震地桩 | Thumper |
| systems | bnt_hardlight_containment_kit | bnt_hardlight_containment_kit | tmt | 硬光收容套件 | Hardlight Containment Kit |
| systems | bns_mehmeds_revenge | bns_mehmeds_revenge | tmt | 穆罕默德之复仇 | Mehmed's Revenge |
| systems | bns_quake_generator | bns_quake_generator | tmt | 震波发生器 | Quake Generator |
| systems | bns_malware_delivery_pack | bns_malware_delivery_pack | tmt | 恶意软件投送包 | Malware Delivery Pack |
| systems | bns_firewall_signal_shield | bns_firewall_signal_shield | tmt | “防火墙”信号盾 | "Firewall" Signal Shield |
| systems | bnt_signal_hijack_suite | bnt_signal_hijack_suite | tmt | 信号劫持套件 | Signal Hijack Suite |
| systems | bnt_maskirovka_suite | bnt_maskirovka_suite | tmt | “军事欺骗”战术套件 | Maskirovka Suite |
| systems | bnai_veles_nhp | bnai_veles_nhp | tmt | 韦莱斯级 NHP | VELES-Class NHP |
| systems | ms_ode_cognitive_perceptual_narrowing_suite | PPMC_CPNS | odeon | 认知与感知窄化套件 | Cognitive & Perceptual Narrowing Suite |
| systems | ms_ode_neurocognitive_failsafes | PPMC_Neurocognitive_failsafes | odeon | 神经认知保险装置 | Neurocognitive Failsafes |
| systems | ms_ode_impairment_accentuator | PPMC_impairment_accentuator | odeon | 受损增幅器 | Impairment Accentuator |
| systems | ms_ode_echolocation_beacon | PPMC_echolocation_beacon | odeon | 回声定位信标 | Echolocation Beacon |
| systems | ms_ode_tremor_resonance | PPMC_tremor_resonance | odeon | 震颤共振 | Tremor Resonance |
| systems | ms_ode_blink_space_holster | PPMC_blink_space_holster | odeon | 霎间枪套 | Blink Space Holster |
| systems | ms_ode_reactor_clash | PPMC_reactor_clash | odeon | 反应堆对撞 | Reactor Clash |
| systems | ms_ode_servo_redistribution_protocols | PPMC_servo-redistribution_protocols | odeon | 伺服再分配协定 | Servo-redistribution Protocols |
| systems | ms_ode_femoral_tibial_servo_shunt | PPMC_femoral-tibial_Servo Shunt | odeon | 股胫伺服分流器 | Femoral-Tibial Servo Shunt |
| systems | ms_ode_pneumatic_charges | PPMC_pneumatic_charges | odeon | 气动装药 | Pneumatic Charges |
| systems | ms_ode_sky_burial | PPMC_sky_burrial | odeon | 天葬 | Sky Burial |
| systems | ms_ode_icarus_fall_configuration | PPMC_icarus_fall | odeon | 伊卡洛斯坠落构型 | Icarus Fall Configuration |
| systems | ms_ode_th13f_5u1te_i | PPMC_thief_suite_1 | odeon | 窃贼套件 Ⅰ | Th13f_Suite_I |
| systems | ms_ode_pest_drone | PPMC_pest_drone | odeon | 害虫无人机 | Pest Drone |
| systems | ms_ode_martyrs_shield | PPMC_martyr's_shield | odeon | 殉道者之盾 | Martyr's Shield |
| systems | ms_ode_redrum_stims | PPMC_redrum_stims | odeon | REDRUM 兴奋剂 | REDRUM Stims |
| systems | ms_ode_th13f_5u1te_ii | PPMC_thief_suite_2 | odeon | 窃贼套件 Ⅰ | Th13f_5u1te_II |
| systems | ms_ode_call_of_the_dead | PPMC_call_of_the_dead | odeon | 亡者呼唤 | Call of the Dead |
| systems | ms_ode_wreck_manipulators | PPMC_wreck_manipulators | odeon | 残骸操纵臂 | Wreck Manipulators |
| systems | ms_ode_wreck_salience_spoofer | PPMC_wreck_salience_spoofer | odeon | 残骸显著性欺骗器 | Wreck Salience Spoofer |
| systems | ms_ode_charon_class_nhp | PPMC_charon-class_NHP | odeon | 卡戎级 NHP | CHARON-Class NHP |
| systems | ms_ode_reflexive_tibial_servo_shunt | PPMC_reflexive_tibial_servo_shunt | odeon | 反射性胫骨伺服分流套件 | Reflexive Tibial Servo Shunt |
| systems | ms_ode_forced_combustion | fgto_forced_combustion | odeon | 强制爆燃 | Forced Combustion |
| systems | ms_ode_conflagration_of_purpose | fgto_conflagration_of_purpose | odeon | 信念烈焰 | Conflagration of Purpose |
| systems | ms_ode_phlegethon_class_nhp | PPMC_phlegethon_class_nhp | odeon | 弗莱格顿级 NHP | PHLEGETHON-Class NHP |
| systems | ms_ode_dirty_dncr_charges | azai_dirty_dncr_charges | odeon | “脏舞”DNCR 装药 | "DIRTY" DNCR Charges |
| systems | ms_ode_a_mood_effector | azai_a*_mood_effector | odeon | A* 情绪效应器 | A* Mood Effector |
| systems | ms_ode_elvis_class_nhp | azai_elvis_class_nhp | odeon | 埃尔维斯级 NHP | ELVIS-Class NHP |
| systems | ms_ode_cupid_draw_back_your_bow | azai_cupid_draw_back_your_bow | odeon | 丘比特，拉开你的弓 | Cupid, Draw Back Your Bow |
| systems | ms_ode_let_me_love_you | azai_let_me_love_you | odeon | 让我爱你 | Let Me Love You |
| systems | ms_ode_diana_class_nhp | azai_diana_class_nhp | odeon | 戴安娜级 NHP | DIANA-Class NHP |
| systems | ms_ode_love_shack | azai_love_shack | odeon | 爱之小屋 | Love Shack |
| systems | ms_ode_breath_compensators | azai_breath_compensators | odeon | BREATh 补偿器 | BREATh Compensators |
| systems | ms_ode_ode_to_victory | azai_ode_to_victory | odeon | 胜利颂歌 | Ode to Victory |
| systems | ms_ode_gwar_class_nhp | azai_gwar_class_nhp | odeon | GWAR 级 NHP | GWAR-Class NHP |
| systems | ms_ode_vangelis_tightbeam_overrides | azai_vangelis_tightbeam_overrrides | odeon | 范吉利斯紧束覆写 | Vangelis Tightbeam Overrides |
| systems | ms_ode_synchrotron_pyrotechnics | azai_synchrotron_pyrotechnics | odeon | 同步辐射烟火 | Synchrotron Pyrotechnics |
| systems | ms_ode_shielded_by_the_art_of_noise | azai_shielded_by_the_art_of_noise | odeon | 噪音艺术之盾 | Shielded by the Art of Noise |
| systems | ms_ode_active_dazzle_camouflage | azai_active_dazzle_camouflage | odeon | 主动炫目迷彩 | Active Dazzle Camouflage |
| systems | ms_ode_jarre_class_nhp | azai_jarre_class_nhp | odeon | 雅尔级 NHP | JARRE-Class HNP |
| systems | ms_ode_osu_stack | azai_osu_stack | odeon | OSU 共鸣堆栈 | OSU Stack |
| systems | ms_ode_pompom_relays | azai_pompom_relays | odeon | 花球中继器 | Pompom Relays |
| systems | ms_ode_master_of_ceremonies | azai_master_of_ceremonies | odeon | 全场司仪 | Master of Ceremonies |
| systems | ms_ode_meatloaf_class_nhp | azai_meatloaf_class_nhp | odeon | 肉块级 NHP | MEATLOAF-Class NHP |
| systems | ms_ode_heart_tap | azai_heart_tap | odeon | 心弦探听 | Heart Tap |
| systems | ms_ode_wall_of_rain | azai_wall_of_rain | odeon | 雨幕之墙 | Wall of Rain |
| systems | ms_ode_cathartic_link | azai_cathartic_link | odeon | 宣泄链路 | Cathartic Link |
| systems | ms_ode_tower_of_song | azai_tower_of_song | odeon | 歌之高塔 | Tower of Song |
| systems | ms_ode_midnight_class_nhp | azai_midnight_class_nhp | odeon | 午夜级 NHP | MIDNIGHT-Class NHP |
| systems | ms_ode_brave_little_soldier | azai_brave_little_solider | odeon | 勇敢小兵 | Brave Little Solider |
| systems | ms_ode_put_the_hammer_down | azai_put_the_hammer_down | odeon | 砸下重锤 | Put the Hammer Down |
| systems | ms_ode_acoustic_reinforcement | azai_acoustic_reinforcement | odeon | 声学增幅 | Acoustic Reinforcement |
| systems | ms_ode_frankie_class_nhp | azai_frankie_class_nhp | odeon | 弗兰基级 NHP | FRANKIE-Class NHP |
| systems | ms_ode_rapid_deploy_ceramics | fgto_rapid_deploy_ceramics | odeon | 速展陶瓷板 | Rapid Deploy Ceramics |
| systems | ms_ode_lachryma_nanite_canisters | fgto_lachryma_nanite_canisters | odeon | 催泪纳米微粒罐 | Lachryma Nanite Canisters |
| systems | ms_ode_hellbreacher_bunker | fgto_hellbreacher_bunker | odeon | 破狱堡垒 | Hellbreacher Bunker |
| systems | ms_ode_heartspike_v2 | fgto_heartspike_v2 | odeon | 心刺 v2 | Heartspike v2 |
| systems | ms_ode_beauty_of_form | fgto_beauty_of_form | odeon | 形体之美 | Beauty of Form |
| systems | ms_ode_fracton_barrier | fgto_fracton_barrier | odeon | 分形子屏障 | Fracton Barrier |
| systems | ms_ode_saraswati_class_nhp | fgto_saraswati-class_nhp | odeon | 萨拉斯瓦蒂级 NHP | Saraswati-Class NHP |
| systems | ms_ode_hypnospangle_weave | fgto_hypnospangle_weave | odeon | 催眠亮片织层 | Hypnospangle Weave |
| systems | ms_ode_fungal_overgrowth | fgto_fungal_overgrowth | odeon | 真菌疯长 | Fungal Overgrowth |
| systems | ms_ode_directed_mycelial_barriers | fgto_directed_mycelial_barriers | odeon | 定向菌丝屏障 | Directed Mycelial Barriers |
| systems | ms_ode_fungal_infestation_primers | fgto_fungal_infestation_primers | odeon | 真菌侵染引剂 | Fungal Infestation Primers |
| systems | ms_ode_fudge_reality_exe | fgto_fudge_reality.exe | odeon | 暗箱_现实.exe | FUDGE_Reality.exe |
| systems | ms_ode_serene_eminence | fgto_serene_eminence | odeon | 静谧高阁 | Serene Eminence |
| systems | ms_ode_dimensional_squash | fgto_dimensional_squash | odeon | 维度挤压 | Dimensional Squash |
| systems | ms_ode_dimensional_torus | fgto_dimensional_torus | odeon | 维度环面 | Dimensional Torus |
| systems | ms_ode_worldgen | fgto_worldgen | odeon | 世界生成 | Worldgen |
| systems | ms_ls_inertial_field | liminal_downfall_acedia_inertialfield | liminal_space | 惯性力场 | Inertial Field |
| systems | ms_ls_claymore | liminal_downfall_avarice_claymore | liminal_space | 阔剑地雷 | Claymore |
| systems | ms_ls_impulse_charge | liminal_downfall_avarice_impulsecharge | liminal_space | 脉冲装药 | Impulse Charge |
| systems | ms_ls_remote_detonator_system | liminal_downfall_avarice_remotedetonator | liminal_space | 遥控起爆系统 | Remote Detonator System |
| systems | ms_ls_legion_class_nhp | liminal_downfall_avarice_legionnhp | liminal_space | 军团级 NHP | LEGION-Class NHP |
| systems | ms_ls_passive_receivers | liminal_downfall_envy_passivereceivers | liminal_space | 被动接收器 | Passive Receivers |
| systems | ms_ls_wide_area_lidar_emitters | liminal_downfall_envy_lidaremitters | liminal_space | 广域激光雷达发射器 | Wide-Area LIDAR Emitters |
| systems | ms_ls_jealousy_lockout_code_set | liminal_downfall_envy_jealousylockout | liminal_space | 妒忌封锁代码集 | Jealousy Lockout Code Set |
| systems | ms_ls_iff_overrides | liminal_downfall_envy_iffoverrides | liminal_space | 敌我识别覆写 | IFF Overrides |
| systems | ms_ls_munin_class_nhp | liminal_downfall_envy_muninnhp | liminal_space | 穆宁级 NHP | MUNIN-Class NHP |
| systems | ms_ls_blast_plating | liminal_downfall_gluttony_blastplating | liminal_space | 爆轰护板 | Blast Plating |
| systems | ms_ls_reuptake_chamber | liminal_downfall_gluttony_reuptakechamber | liminal_space | 再摄取舱 | Reuptake Chamber |
| systems | ms_ls_carrion_system | liminal_downfall_gluttony_carrionsystem | liminal_space | 腐肉系统 | CARRION System |
| systems | ms_ls_scramble | liminal_downfall_lust_scramble | liminal_space | 神经扰乱 | Scramble |
| systems | ms_ls_monomania | liminal_downfall_lust_monomania | liminal_space | 偏执狂热 | Monomania |
| systems | ms_ls_desire_suite | liminal_downfall_lust_desiresuite | liminal_space | 欲望套件 | DESIRE Suite |
| systems | ms_ls_camera_drone | liminal_downfall_pride_cameradrone | liminal_space | 摄像无人机 | Camera Drone |
| systems | ms_ls_chromite_core_detonators | liminal_downfall_pride_chromite | liminal_space | 铬铁核心起爆器 | CHROMITE Core Detonators |
| systems | ms_ls_uplink_array | liminal_downfall_pride_uplinkarray | liminal_space | 上行阵列 | Uplink Array |
| systems | ms_ls_earthshaker_module | liminal_downfall_sloth_earthshakermodule | liminal_space | 撼地模块 | Earthshaker Module |
| systems | ms_ls_guardian_impulse | liminal_downfall_sloth_guardianimpulse | liminal_space | 守护脉冲 | Guardian Impulse |
| systems | ms_ls_naptime | liminal_downfall_sloth_naptime | liminal_space | 午憩引擎 | NAPTIME |
| systems | ms_ls_chess_system | liminal_downfall_wrath_chesssystem | liminal_space | 连续热交换系统 | CHESS System |
| systems | ms_ls_expansion_inclusion_module | liminal_downfall_wrath_expansioninclusionmodule | liminal_space | 扩张/包容模块 | Expansion/Inclusion Module |
| systems | ms_ls_momentum_crash | liminal_downfall_wrath_momentumcrash | liminal_space | 动量冲撞 | Momentum Crash |
| systems | ms_ls_charity_expanded_compartment | liminalspace_charity_compartment | liminal_space | 扩容隔舱（护航挂架） | Expanded Compartment |
| systems | ms_ls_blackstone_system_upgrade | liminalspace_moi_houdini_blackstoneupgrade | liminal_space | 布莱克斯通系统升级 | Blackstone Systems Upgrade |
| systems | ms_ls_illusion_charges | liminalspace_moi_houdini_illusioncharges | liminal_space | 幻象装药 | Illusion Charges |
| systems | ms_ls_devant_system_upgrade | liminalspace_moi_houdini_devantupgrade | liminal_space | 德旺系统升级 | Devant System Upgrade |
| systems | ms_ls_showstopper | liminalspace_moi_houdini_showstopper | liminal_space | 压轴绝技 | Showstopper |
| systems | ms_ls_copperfield_system_upgrade | liminalspace_moi_houdini_copperfieldupgrade | liminal_space | 科波菲尔系统升级 | Copperfield System Upgrade |
| systems | ms_ls_malphas_drone | liminalspace_moi_solomon_malphasdrone | liminal_space | 玛帕斯无人机 | Malphas Drone |
| systems | ms_ls_phenex_drone | liminalspace_moi_solomon_phenexdrone | liminal_space | 菲尼克斯无人机 | Phenex Drone |
| systems | ms_ls_holy_wisdom | liminalspace_moi_solomon_holywisdom | liminal_space | 神圣智慧 | Holy Wisdom |
| systems | ms_ls_andromalius_drone | liminalspace_moi_solomon_andromaliusdrone | liminal_space | 安杜马利乌士无人机 | Andromalius Drone |
| systems | ms_ls_tainted_elixirs | liminalspace_moi_zouyan_taintedelixirs | liminal_space | 污浊灵药 | Tainted Elixirs |
| systems | ms_ls_tudigong_terraformer | liminalspace_moi_zouyan_tudigongterraformer | liminal_space | 土地公地形改造器 | Tudigong Terraformer |
| systems | ms_ls_waidan_repair_hives | liminalspace_moi_zouyan_waidanrepairhives | liminal_space | 外丹维修蜂巢 | Waidan Repair Hives |
| systems | ms_ls_change_class_nhp | liminalspace_moi_zouyan_changenhp | liminal_space | 嫦娥级 NHP | Chang'e-Class NHP |
| systems | ms_ls_savior_module | liminalspace_moi_amakusa_saviormodule | liminal_space | 救主模块 | Savior Module |
| systems | ms_ls_hypostasis_banner | liminalspace_moi_amakusa_hypostasisbanner | liminal_space | 位格旗帜 | Hypostasis Banner |
| systems | ms_ls_kannon_class_nhp | liminalspace_moi_amakusa_kannonnhp | liminal_space | 观音级 NHP | KANNON-Class NHP |
| systems | ms_ls_golden_fleece | liminalspace_moi_medea_goldenfleece | liminal_space | 金羊毛 | Golden Fleece |
| systems | ms_ls_aeos_drone | liminalspace_moi_medea_aeosdrone | liminal_space | 黎明无人机 | Aeos Drone |
| systems | ms_ls_last_dance_module | liminalspace_moi_medea_lastdancemodule | liminal_space | 终曲之舞模块 | Last Dance Module |
| systems | ms_ls_theseus_harassment_pattern | liminalspace_moi_medea_theseusharassmentpattern | liminal_space | “忒修斯”骚扰模式 | “Theseus” Harassment Pattern |
| systems | ms_ls_kip_up_gyro_enhancements | liminalspace_moi_nimue_kipupgyroenhancements | liminal_space | “鲤鱼打挺”陀螺强化 | “Kip-Up” Gyro Enhancements |
| systems | ms_ls_feth_fiada | liminalspace_moi_nimue_fethfiada | liminal_space | 隐形迷雾 | Féth Fíada |
| systems | ms_ls_hydromancy_blinkspace_inundator | liminalspace_moi_nimue_hydromancyblinkspaceinundator | liminal_space | “水占术”跃迁空间漫灌器 | “Hydromancy” Blinkspace Inundator |
| systems | ms_ls_akashic_charges | liminalspace_moi_ptolemy_akashiccharges | liminal_space | 阿卡西装药 | Akashic Charges |
| systems | ms_ls_interdiction_lasers | liminalspace_moi_ptolemy_interdictionlasers | liminal_space | 拦截激光 | Interdiction Lasers |
| systems | ms_ls_timaeus_system_refinement | liminalspace_moi_ptolemy_timaeussystemrefinement | liminal_space | 蒂迈欧系统精修 | Timaeus System Refinement |
| systems | ms_ls_critias_system_upgrade | liminalspace_moi_ptolemy_critiassystemupgrade | liminal_space | 克里底亚系统升级 | Critias System Upgrade |
| systems | ms_ls_agravain_quarantine_module | liminalspace_moi_morgana_agravainquarantinemodule | liminal_space | 阿格规文隔离模块 | Agravain Quarantine Module |
| systems | ms_ls_le_fey_system_refinement | liminalspace_moi_morgana_lefeysystemrefinement | liminal_space | 勒菲系统精修 | Le Fey System Refinement |
| systems | ms_ls_vulgate_virus_vault | liminalspace_moi_morgana_vulgatevirusvault | liminal_space | 拉丁通俗病毒库 | Vulgate Virus Vault |
| systems | ms_ls_mordred_class_nhp | liminalspace_moi_morgana_mordredclassnhp | liminal_space | 莫德雷德级 NHP | MORDRED-Class NHP |
| systems | ms_ls_clarent_grade_hereticode | liminalspace_moi_morgana_clarentgradehereticode | liminal_space | 克拉伦特级异端代码 | Clarent-Grade Hereticode |
| systems | ms_ls_renfield_disruption_algorithms | liminalspace_mos_carmilla_renfield | liminal_space | 伦菲尔德扰乱算法 | Renfield Disruption Algorithms |
| systems | ms_ls_arithmomania_protocols | liminalspace_mos_carmilla_arithmomania | liminal_space | 数算癖协定 | Arithmomania Protocols |
| systems | ms_ls_safety_overrides | liminalspace_mos_carmilla_safetyoverrides | liminal_space | 安全超控 | Safety Overrides |
| systems | ms_ls_batswarm_overload_directives | liminalspace_mos_carmilla_batswarmoverload | liminal_space | 蝠群过载指令 | BatSwarm Overload Directives |
| systems | ms_ls_mircalla_class_multitask_module | liminalspace_mos_carmilla_mircallamultitasker | liminal_space | 米卡拉级多任务模块 | Mircalla-Class Multitask Module |
| systems | ms_ls_mutiny_targeting_system | liminalspace_mos_celeste_mutinytargeting | liminal_space | 哗变瞄准系统 | MUTINY Targeting System |
| systems | ms_ls_bermuda_propulsion_system | liminalspace_mos_celeste_bermudapropulsion | liminal_space | 百慕大推进系统 | Bermuda Propulsion System |
| systems | ms_ls_assault_battery_disengagement_routines | liminalspace_mos_celeste_assaultandbattery | liminal_space | 殴打/脱离例程 | Assault/Battery Disengagement Routines |
| systems | ms_ls_jackal_targeting_suite | liminalspace_mos_donner_jackaltargeting | liminal_space | 胡狼瞄准套件 | JACKAL Targeting Suite |
| systems | ms_ls_distraction_interdiction_engagement_directives | liminalspace_mos_donner_distractioninterdictiondirectives | liminal_space | 牵制/阻滞交战指令 | Distraction/Interdiction Engagement Directives |
| systems | ms_ls_emergency_vent_repair_standards | liminalspace_mos_donner_ventrepairstandards | liminal_space | 紧急排气维修标准 | Emergency-Vent Repair Standards |
| systems | ms_ls_fenris_signal_burst | liminalspace_mos_donner_fenrissignalburst | liminal_space | 芬里尔信号爆发 | FENRIS Signal Burst |
| systems | ms_ls_troll_reflex_mod | liminalspace_mos_donner_trollreflexmod | liminal_space | 巨魔反射改装 | TROLL Reflex Mod |
| systems | ms_ls_meteor_jump_jets | liminalspace_mos_frankenstein_meteorjumpjets | liminal_space | 流星跳跃喷口 | METEOR Jump Jets |
| systems | ms_ls_persecution_drive | liminalspace_mos_frankenstein_persecutiondrive | liminal_space | 追猎驱动 | Persecution Drive |
| systems | ms_ls_meatshield_protocol | liminalspace_mos_frankenstein_meatshieldprotocol | liminal_space | 肉盾协定 | Meatshield Protocol |
| systems | ms_ls_ripper_reflex | liminalspace_mos_frankenstein_ripperreflex | liminal_space | 开膛手反射 | RIPPER Reflex |
| systems | ms_ls_backoff_propellant_additive | liminalspace_mos_holiday_backoffpropellant | liminal_space | 退散推进剂添加剂 | BACKOFF Propellant Additive |
| systems | ms_ls_bellringer | liminalspace_mos_holiday_bellringer | liminal_space | 鸣钟重击 | BELLRINGER |
| systems | ms_ls_oz_silver_shuffle | liminalspace_mos_holiday_ozsilvershuffle | liminal_space | 奥兹/西尔弗滑步射击 | Oz/Silver Shuffle |
| systems | ms_ls_nero_firing_solutions | liminalspace_mos_phoenix_nerosolutions | liminal_space | 尼禄火控方案 | NERO Firing Solutions |
| systems | ms_ls_backfire_failsafe | liminalspace_mos_phoenix_backfirefailsafe | liminal_space | 回火故障保护 | BACKFIRE Failsafe |
| systems | ms_ls_advisor_suite | liminalspace_mos_rasputin_advisorsuite | liminal_space | 顾问套件 | ADVISOR Suite |
| systems | ms_ls_general_winter | liminalspace_mos_rasputin_generalwinter | liminal_space | 冬将军 | GENERAL WINTER |
| systems | ms_ls_redoubt_chassis_mod | liminalspace_mos_rasputin_redoubtchassis | liminal_space | 棱堡底盘改装 | Redoubt Chassis Mod |
| systems | ms_ls_eggshell_storm_generator | liminalspace_mos_rasputin_eggshellgenerator | liminal_space | 蛋壳风暴发生器 | EGGSHELL Storm Generator |
| systems | ms_ls_constriction_stabilizers | liminalspace_mos_zahhak_constrictionstabilizer | liminal_space | 绞紧稳定器 | Constriction Stabilizers |
| systems | ms_ls_pandora_intercept_targeting | liminalspace_mos_zahhak_pandoratargeting | liminal_space | 潘多拉拦截瞄准 | PANDORA Intercept Targeting |
| systems | ms_ls_shrug_motivators | liminalspace_mos_zahhak_shrugmotivators | liminal_space | “耸肩”驱动器 | “Shrug” Motivators |
| systems | ms_ls_persephone_class_nhp | liminalspace_mos_zahhak_persephonenhp | liminal_space | 珀耳塞福涅级 NHP | PERSEPHONE-Class NHP |
| systems | ms_exo_mfc_ignition_nades | mfc_exo_ignition_nades | mfecane | 引燃手雷 | IGNITION NADES |
| systems | ms_exo_mfc_sajambok | mfc_exo_sajambok | mfecane | 萨詹博克电鞭 | SAJAMBOK |
| systems | ms_exo_mfc_baobab_boost_line | mfc_exo_baobab_boost_line | mfecane | 猴面包树滑索 | BAOBAB BOOST LINE |
| systems | ms_exo_dr_sensor_sweep_drone | 8cb02b70-6654-4e53-8752-e23983036ec3 | dead_rings | 感应扫描无人机 | Sensor-Sweep Drone |
| systems | ms_exo_dr_adherent_comp_con | 83b8d2ba-50d4-47a9-9fe6-2d9f96f8d23c | dead_rings | “信徒级”伙伴/礼宾单元 | ADHERENT-Class COMP/CON |
| systems | ms_exo_dr_detritus_plating | d0e8d943-843a-4377-841d-fad56fc1fcf9 | dead_rings | 碎屑重甲板 | Detritus Plating |
| systems | ms_exo_ode_inhumation | inhumation | odeon | 土葬 | Inhumation |
| mods | mm_sv_greenlight_projection | 569 | sixth_voice | 绿光投射 | GreenLight Projection |
| mods | mm_sv_ripper_mod | 215423bf-0bda-454a-a08b-b48eada4efc7 | sixth_voice | 撕裂者改装 | RIPPER MOD |
| mods | mm_sv_ddmr | 147388907123489712890 | sixth_voice | DDMR | DDMR |
| mods | mm_sv_juxtaposition_augments | 1123431252254 | sixth_voice | 并置增幅模组 | Juxtaposition Augments |
| mods | mm_sv_statistical_compensator | 103948723042 | sixth_voice | 统计学补偿器 | Statistical Compensator |
| mods | mm_sv_bounded_automatic_targeting_systems | 23525723 | sixth_voice | 限域自动瞄准系统 | Bounded Automatic Targeting Systems |
| mods | wm_gs_bushwhacker_underhook | wm_gs_bushwhacker_underhook | grimm_sons | “开林者”下挂钩刃 | “Bushwhacker” Underhook |
| mods | wm_gs_labyrinth_bore_silencer | wm_gs_silencer | grimm_sons | 迷宫膛消音器 | Silencer |
| mods | wm_gs_radar_shot | wm_gs_radar_shot | grimm_sons | 雷达射击 | Radar Shot |
| mods | wm_gs_belt_of_roland | wm_gs_the_belt_of_roland | grimm_sons | 罗兰之带 | The Belt of Roland |
| mods | wm_sr_shattershot_submunitions | short-rim_wm_scattershot-submunitions | short_rim | 破片子母弹 | Scattershot Submunitions |
| mods | wm_sr_booster_rocklets | short-rim_wm_booster-rocklets | short_rim | 助推小火箭 | Booster Rocklets |
| mods | wm_sr_jaunt_key | short-rim_wm_jaunt-key | short_rim | 瞬跃密钥 | Jaunt Key |
| mods | wm_sr_overcharger_rifling | short-rim_wm_overcharger-rifling | short_rim | 超压膛线 | Overcharger Rifling |
| mods | wm_ic_broken_blade_mod | wm_broken_blade_mod | intercorp | 断刃改装 | BROKEN BLADE MOD |
| mods | wm_ic_swarm_beacon_mod | wm_swarm_beacon_rounds | intercorp | 蜂群信标改装 | SWARM BEACON ROUNDS |
| mods | wm_ic_jackpot_mod | wm_jackpot_mod | intercorp | 头奖改装 | JACKPOT MOD |
| mods | wm_ic_underslung_attachment | wm_underslung_attachment | intercorp | 下挂式挂载组件 | UNDERSLUNG ATTACHMENT |
| mods | wm_ic_weaponsmith_1 | wm_weaponsmith_mod_1 | intercorp | 武器匠改装 I（基础改装） | WEAPONSMITH MOD RANK 1 |
| mods | wm_ic_weaponsmith_2 | wm_weaponsmith_mod_2 | intercorp | 武器匠改装 II（专家校准） | WEAPONSMITH MOD RANK 2 |
| mods | wm_ic_weaponsmith_3 | wm_weaponsmith_mod_3 | intercorp | 武器匠改装 III（智核整合） | WEAPONSMITH MOD RANK 3 |
| mods | wm_wfz_shrapnel_shells | wz-shrapnel-shells | waffenfabrik_zalewski | 榴霰弹 | SHRAPNEL SHELLS |
| mods | wm_wfz_dual_charge_warheads | wz-dual-charge-warheads | waffenfabrik_zalewski | 双装药弹头 | DUAL-CHARGE WARHEADS |
| mods | wm_wfz_wire_guide_systems | wz-wire-guide-systems | waffenfabrik_zalewski | 线导系统 | Wire-Guide Systems |
| mods | wm_wfz_top_attack_targeting | wz-top-attack-targeting | waffenfabrik_zalewski | 攻顶制导 | TOP ATTACK TARGETING |
| mods | wm_wfz_basebleed_rounds | wz-bb-rounds | waffenfabrik_zalewski | 底排弹药 | BASEBLEED ROUNDS |
| mods | wm_wfz_multispectral_suppressor | wz-multispectral-supps | waffenfabrik_zalewski | 多光谱抑制器（橙虫专属） | MULTISPECTRAL SUPPRESSOR |
| mods | wm_wfz_paint_warheads | wz-paint-warheads | waffenfabrik_zalewski | 标定弹头（橙虫专属） | PAINT WARHEADS |
| mods | wm_wfz_hesh_rounds | wz-hesh | waffenfabrik_zalewski | 碎甲弹 | HESH ROUNDS |
| mods | wm_wfz_sawn_off | wz-sawnoff | waffenfabrik_zalewski | 锯短枪管 | SAWN-OFF |
| mods | wm_mfc_assegai_of_the_king | mfc_Assagai of the King | mfecane | 王者阿塞盖 | ASSAGAI OF THE KING |
| mods | wm_mfc_mfecanes_retribution | mfc_mfecane's_retribution:_abolish the colonizers | mfecane | 姆费卡内的惩戒：废除殖民者 | MFECANE'S RETRIBUTION: ABOLISH THE COLONIZERS |
| mods | mm_nww_protective_padding | NWW_mods_protective_padding | new_wild_west | 防护衬垫 | Protective Padding |
| mods | mm_nww_reliability_refit | NWW_mods_reliability_refit | new_wild_west | 可靠化改装 | Reliability Refit |
| mods | wm_dr_probability_stabilizer | DeadRings_mods_probability_stabilizer | dead_rings | 概率稳定器 | Probability Stabilizer |
| mods | wm_dr_overclock_receiver | DeadRings_mods_overclock_receiver | dead_rings | 超频机匣 | Overclock Receiver |
| mods | wm_dr_behemoth_modifications | DeadRings_mods_behemoth_modifications | dead_rings | 巨兽改装 | BEHEMOTH Modifications |
| mods | wm_dr_guillotine_bladefall_mod | DeadRings_mods_guillotine_bladefall_mod | dead_rings | 断头台落刃改装 | GUILLOTINE Bladefall Mod |
| mods | bnm_carbine_conversion_kit | bnm_carbine_conversion_kit | tmt | 卡宾枪改装套件 | Carbine Conversion Kit |
| mods | bnm_mk3_beam_diffuser | bnm_mk3_beam_diffuser | tmt | MK3 光束扩散器 | MK3 Beam Diffuser |
| mods | bnm_autonomous_edge_alignment | bnm_autonomous_edge_alignment | tmt | 自主刃向校准 | Autonomous Edge Alignment |
| mods | bnm_rocket_attachment | bnm_rocket_attachment | tmt | 火箭推进挂件 | Rocket Attachment |
| mods | bnm_unbalancing_blow | bnm_unbalancing_blow | tmt | 失衡重击 | Unbalancing Blow |
| mods | mm_ode_prometheus_sheath | PPMC_prometheus_sheath | odeon | 普罗米修斯剑鞘 | Prometheus Sheath |
| mods | mm_ode_can_opener_concussive_rounds | fgto_can_opener_concussive_rounds | odeon | “开罐器”震荡弹 | “Can Opener” Concussive Rounds |
| mods | mm_ode_beauty_of_function | fgto_beauty_of_function | odeon | 机能之美 | Beauty of Function |
| mods | wm_ls_white_phosphorus_rounds | liminal_downfall_acedia_whitephosphorous | liminal_space | 白磷弹药 | White Phosphorous Rounds |
| mods | wm_ls_overwhelm_inhibitors | liminal_downfall_acedia_overwhelminhibitors | liminal_space | 超载抑制器 | Overwhelm Inhibitors |
| mods | wm_ls_cupid_mod | liminal_downfall_lust_cupidmod | liminal_space | 丘比特改装 | CUPID Mod |
| mods | wm_ls_concussive_composites | liminal_downfall_sloth_concussivecomposites | liminal_space | 震荡复合材料 | Concussive Composites |
| mods | wm_ls_hydrostatic_induction_mod | liminalspace_mos_celeste_hydrostaticmod | liminal_space | 静水压诱导改装 | Hydrostatic Induction Mod |
| mods | wm_ls_conduction_rounds | liminalspace_mos_phoenix_conductionrounds | liminal_space | 导热弹药 | Conduction Rounds |
| core_bonuses | cb_gs_clanners_pride | cb_gs_clanner's_pride | grimm_sons | 氏族之傲 | Clanner's Pride |
| core_bonuses | cb_gs_reactor_reinforcement_rebuild | cb_gs_reactor_reinforcement_rebuild | grimm_sons | 反应堆强化重构 | Reactor Reinforcement Rebuild |
| core_bonuses | cb_gs_rockstansky_bulk | cb_gs_rockstansky_bulk | grimm_sons | 罗克斯坦斯基厚重改装 | Rockstansky Bulk |
| core_bonuses | cb_gs_david_gianthunter_rig | cb_gs_david_gianthunter_rig | grimm_sons | “大卫”猎巨索具 | DAVID Gianthunter Rig |
| core_bonuses | cb_gs_bigfoot_impact_bracing | cb_gs_bigfoot_impact_bracing | grimm_sons | “大脚怪”冲击加固 | BIGFOOT Impact Bracing |
| core_bonuses | cb_sr_catalogue_scanner | short-rim_cb_catalogue-scanner | short_rim | 编目扫描仪 | Catalogue Scanner |
| core_bonuses | cb_sr_scrambler_beacon | short-rim_cb_scrambler-beacon | short_rim | 扰频信标 | Scrambler Beacon |
| core_bonuses | cb_sr_expedition_harness | short-rim_cb_expedition-harness | short_rim | 远征背负架 | Expedition Harness |
| core_bonuses | cb_sr_disposable_printer | short-rim_cb_disposable-printer | short_rim | 一次性打印机 | Disposable Printer |
| core_bonuses | cb_sr_expedition_mentality_subsystems | short-rim_cb_expedition-mentality-subsystems | short_rim | 远征心态子系统 | Expedition Mentality Subsystems |
| core_bonuses | cb_sr_mackenzie_modifications | short-rim_cb_mackenzie-modifications | short_rim | 麦肯齐改装套件 | Mackenzie Modifications |
| core_bonuses | cb_ic_broadband_scanners | cb_broadband_scanners | intercorp | 宽频扫描仪™ | BROADBAND SCANNERS™️ |
| core_bonuses | cb_ic_adaptive_solutions | cb_adaptive_solutions | intercorp | 自适应方案™ | ADAPTIVE SOLUTIONS™️ |
| core_bonuses | cb_ic_interblink | cb_interblink | intercorp | 星际跃迁™ | INTERBLINK™️ |
| core_bonuses | cb_ic_inter_vat_cloning_suite | cb_interclone | intercorp | 星际培养舱克隆套件™ | INTER-VAT CLONING SUITE™️ |
| core_bonuses | cb_ic_truestrike_stabilizers | cb_truestrike_stabilizers | intercorp | 真击稳定器™ | TRUESTRIKE STABILIZERS™ |
| core_bonuses | cb_ic_farfield_exploration_suite | cb_farfield_exploration_suite | intercorp | 远场探索套件™ | FARFIELD EXPLORATION SUITE™ |
| core_bonuses | cb_wfz_aftermarket_upgrades | wz_cb_aftermarket_upgrades | waffenfabrik_zalewski | 售后改装 | Aftermarket Upgrades |
| core_bonuses | cb_wfz_explosive_reactive_armour | wz_cb_explosive_reactive_armour | waffenfabrik_zalewski | 爆炸反应装甲 | EXPLOSIVE REACTIVE ARMOUR |
| core_bonuses | cb_wfz_simplified_systems | wz_cb_simplified_systems | waffenfabrik_zalewski | 简化系统 | Simplified Systems |
| core_bonuses | cb_wfz_depleted_uranium_components | wz_cb_depleted_uranium_components | waffenfabrik_zalewski | 贫铀组件 | DEPLETED URANIUM COMPONENTS |
| core_bonuses | cb_wfz_electrostatic_discharge_scrambler | wz_cb_electrostatic_discharge_scrambler | waffenfabrik_zalewski | 静电放电干扰器 | Electrostatic Discharge Scrambler |
| core_bonuses | cb_wfz_inflatable_kinetic_shielding | wz_cb_inflatable_kinetic_shielding | waffenfabrik_zalewski | 充气动能护盾 | Inflatable Kinetic Shielding |
| core_bonuses | cb_mfc_chest_formation | chest_formation_intergrated_shield | mfecane | 胸阵集成护盾 | CHEST FORMATION INTERGRATED SHIELD |
| core_bonuses | cb_mfc_left_horn_formation | left_horn_formation_enhanced_combat_system | mfecane | 左角阵强化战斗系统 | LEFT HORN FORMATION ENHANCED COMBAT SYSTEM |
| core_bonuses | cb_mfc_right_horn_formation | right_horn_formation_tactical_reactor_cloak | mfecane | 右角阵战术反应炉隐匿 | RIGHT HORN FORMATION TACTICAL REACTOR CLOAK |
| core_bonuses | cb_mfc_loins_formation | loins_formation_overlimiter_release | mfecane | 腰阵超限释放 | LOINS FORMATION OVERLIMITER RELEASE |
| core_bonuses | cb_nww_foil_cladding | NWW_core_bonuses_foil_cladding | new_wild_west | 箔片覆层 | FOIL CLADDING |
| core_bonuses | cb_nww_junk_rounds | NWW_core_bonuses_junk_rounds | new_wild_west | 废料弹药 | Junk Rounds |
| core_bonuses | cb_nww_rustproof | NWW_core_bonuses_rustproof | new_wild_west | 防锈处理 | Rustproof |
| core_bonuses | cb_nww_broken_smartfire | NWW_core_bonuses_broken_smartfire_targeting_suite | new_wild_west | 残损智火瞄准套件 | BROKEN SMARTFIRE TARGETING SUITE |
| core_bonuses | cb_nww_external_rigging | NWW_core_bonuses_external_rigging | new_wild_west | 外挂索具 | EXTERNAL RIGGING |
| core_bonuses | cb_nww_ballistics_oriented_design | NWW_core_bonuses_ballistics-oriented_design | new_wild_west | 弹道导向设计 | Ballistics-Oriented Design |
| core_bonuses | cb_dr_extra_storage | DeadRings_core_bonuses_extra_storage | dead_rings | 扩容存储 | Extra Storage |
| core_bonuses | cb_dr_overclocked_ram | DeadRings_core_bonuses_overclocked_ram | dead_rings | 超频内存 | Overclocked RAM |
| core_bonuses | cb_dr_hundred_eyes | DeadRings_core_bonuses_hundred-eyes_vigilance_suite | dead_rings | 百眼警戒套件 | Hundred-Eyes Vigilance Suite |
| core_bonuses | cb_dr_khryseos_template | DeadRings_core_bonuses_khryseos_template | dead_rings | 黄金律模板 | Khryseos Template |
| core_bonuses | cb_dr_golden_eye_array | DeadRings_core_bonuses_golden_eye_array | dead_rings | 黄金眼阵列 | Golden Eye Array |
| core_bonuses | cb_dr_adaptive_nanoweave | DeadRings_core_bonuses_adaptive_nanoweave | dead_rings | 自适应纳米织网 | Adaptive Nanoweave |
| core_bonuses | cb_dr_lesson_of_the_blind_eye | DeadRings_core_bonuses_lesson_of_the_blind_eye | dead_rings | 盲眼之课 | Lesson of the Blind Eye |
| core_bonuses | cb_dr_lesson_of_diffusion | DeadRings_core_bonuses_lesson_of_diffusion | dead_rings | 弥散之课 | Lesson of Diffusion |
| core_bonuses | cb_dr_redeye_bulwarks | DeadRings_core_bonuses_redeye_bulwarks | dead_rings | 红眼壁垒 | Redeye Bulwarks |
| core_bonuses | cb_dr_redundant_subsystems | DeadRings_core_bonuses_redundant_subsystems | dead_rings | 冗余子系统 | Redundant Subsystems |
| core_bonuses | cb_dr_the_ends_and_the_means | DeadRings_core_bonuses_the_ends_and_the_means | dead_rings | 不择手段 | The Ends and The Means |
| core_bonuses | cb_dr_two_birds_with_one_stone | DeadRings_core_bonuses_two_birds_with_one_stone | dead_rings | 一石二鸟 | Two Birds with One Stone |
| core_bonuses | cb_dr_lightning_in_a_bottle | DeadRings_core_bonuses_lightning_in_a_bottle | dead_rings | 瓶中闪电 | Lightning In A Bottle |
| core_bonuses | cb_dr_an_eye_for_an_eye | DeadRings_core_bonuses_an_eye_for_an_eye | dead_rings | 以眼还眼 | An Eye For An Eye |
| core_bonuses | cb_dr_weight_of_the_world | DeadRings_core_bonuses_weight_of_the_world | dead_rings | 苍穹之重 | Weight of the World |
| core_bonuses | cb_dr_drink_of_the_gods | DeadRings_core_bonuses_drink_of_the_gods | dead_rings | 诸神甘露 | Drink of the Gods |
| core_bonuses | cb_ode_baleyg_ocular_implant | PPMC_cb_Baleyg_Occular_Implant | odeon | 巴莱格义眼植入体 | Baleyg Occular Implant |
| core_bonuses | cb_ode_squad_training | PPMC_cb_Advanced_Mechanized_Chasis_Squad_Training | odeon | 进阶机械底盘小队训练 | Advance Mechanized Chasis Squad Training |
| core_bonuses | cb_ode_pain_is_power | PPMC_cb_pain_is_power | odeon | 苦痛即力量 | Pain Is Power |
| core_bonuses | cb_ode_disposable_heat_sinks | PPMC_cb_disposable_heat_sinks | odeon | 抛弃式散热槽 | Disposable Heat Sinks |
| core_bonuses | cb_ode_blinkspace_arsenal | PPMC_cb_blinkspace_arsenal | odeon | 霎间军械库 | Blinkspace Arsenal |
| core_bonuses | cb_ode_expanded_sensory_suite | PPMC_cb_expeanded_sensory_suite | odeon | 扩展感官套件 | Expanded Sensory Suite |
| core_bonuses | cb_ode_dncftr_coils | azai_dncftr_coils | odeon | DNCFTR 线圈 | DNCFTr Coils |
| core_bonuses | cb_ode_phononic_gain_enhancers | azai_phononic_gain_nhancers | odeon | 声子增益强化器 | Phononic Gain Enhancers |
| core_bonuses | cb_ode_entourage | azai_entourage | odeon | 随行团队 | Entourage |
| core_bonuses | cb_ode_dancing_queen | azai_dancing_queen | odeon | 舞池女王 | Dancing Queen |
| core_bonuses | cb_ode_burning_soul | azai_burning_soul_of_a_musician | odeon | 乐手之燃魂 | Burning Soul of a Musician |
| core_bonuses | cb_ode_swan_song | azai_swan_song | odeon | 天鹅绝唱 | Swan Song |
| core_bonuses | cb_ls_additional_device_rails | downfall_cb_devicerails | liminal_space | 附加设备导轨 | Additional Device Rails |
| core_bonuses | cb_ls_elf_sensor_array | downfall_cb_elfsensors | liminal_space | 极低频感应阵列 | ELF Sensor Array |
| core_bonuses | cb_ls_miniaturization | downfall_cb_miniaturization | liminal_space | 小型化 | Miniaturization |
| core_bonuses | cb_ls_narrowband_targeting | downfall_cb_narrowbandtargeting | liminal_space | 窄带瞄准 | Narrowband Targeting |
| core_bonuses | cb_ls_reconnaissance | downfall_cb_recon | liminal_space | 战术侦察 | Reconnaissance |
| core_bonuses | cb_ls_unknown_actor | downfall_cb_unknownactor | liminal_space | 未知行动者 | Unknown Actor |
| core_bonuses | cb_ls_environmental_analysis_module | liminalspace_moi_cb_environmentalanalysismodule | liminal_space | 环境分析模块 | Environmental Analysis Module |
| core_bonuses | cb_ls_exogenesis_contract | liminalspace_moi_cb_exogenesiscontract | liminal_space | 外源创生契约 | Exogenesis Contract |
| core_bonuses | cb_ls_sibyl_analysis_suite | liminalspace_moi_cb_sibylanalysissuite | liminal_space | 西比尔分析套件 | Sibyl Analysis Suite |
| core_bonuses | cb_ls_soulstone | liminalspace_moi_cb_soulstone | liminal_space | 灵魂石 | Soulstone |
| core_bonuses | cb_ls_supply_line_optimization | liminalspace_moi_cb_supplylineoptimization | liminal_space | 供应链优化 | Supply Line Optimization |
| core_bonuses | cb_ls_hygromanteia | liminalspace_moi_cb_hygromanteia | liminal_space | 水占灵仪 | Hygromanteia |
| core_bonuses | cb_ls_partial_phase_occultation | liminalspace_moi_cb_partialphaseoccultation | liminal_space | 局部相位遮蔽 | Partial Phase Occultation |
| core_bonuses | cb_ls_curst_class_fail_forward_targeting | liminalspace_mos_cb_curstclasstargeting | liminal_space | 诅咒级前倾失能瞄准 | Curst-Class Fail-Forward Targeting |
| core_bonuses | cb_ls_malice_override | liminalspace_mos_cb_maliceoverride | liminal_space | 恶意超控 | MALICE Override |
| core_bonuses | cb_ls_ouroboros_resupply_system | liminalspace_mos_cb_ouroborosresupply | liminal_space | 衔尾蛇补给系统 | OUROBOROS Resupply System |
| core_bonuses | cb_ls_reinforced_backup_systems | liminalspace_mos_cb_reinforcedbackups | liminal_space | 强化备用系统 | Reinforced Backup Systems |
| core_bonuses | cb_ls_slasher_sustainability_suite | liminalspace_mos_cb_slashersuite | liminal_space | 狂杀续航套件 | SLASHER Sustainability Suite |
| core_bonuses | cb_ls_ultra_hardened_chassis | liminalspace_mos_cb_ultrahardenedchassis | liminal_space | 超硬化底盘 | Ultra-Hardened Chassis |
| talents | t_sr_arsonist | short-rim_t_arsonist | short_rim | 纵火犯 | Arsonist |
| talents | t_sr_petardier | short-rim_t_petardier | short_rim | 爆破手 | Petardier |
| talents | t_ic_antiquarian | t_antiquarian | intercorp | 古董收藏家 | ANTIQUARIAN |
| talents | t_ic_bounty_hunter | t_bounty_hunter | intercorp | 赏金猎人 | BOUNTY HUNTER |
| talents | t_ic_corpse_collector | t_corpse_collector | intercorp | 拾尸人 | CORPSE COLLECTOR |
| talents | t_ic_reactor_criminal | t_reactor_criminal | intercorp | 反应炉狂徒 | REACTOR CRIMINAL |
| talents | t_ic_weaponsmith | t_weaponsmith | intercorp | 武器匠 | WEAPONSMITH |
| talents | t_wfz_serjeant | t_wz_serjeant | waffenfabrik_zalewski | 军士长 | Serjeant |
| talents | t_mfc_ubuntu | mfc_Ubuntu | mfecane | 乌班图 | Ubuntu |
| talents | t_mfc_lintonga | mfc_Lintonga | mfecane | 林通加棍术 | Lintonga |
| talents | t_nww_fine_tuned | NWW_talents_fine_tuned | new_wild_west | 精细调校 | Fine Tuned |
| talents | t_nww_pen_testing | NWW_talents_pen_testing | new_wild_west | 渗透测试 | PEN TESTING |
| talents | t_nww_sacrifice | NWW_talents_sacrifice | new_wild_west | 舍身赴义 | SACRIFICE |
| talents | t_dr_breacher | DeadRings_talents_breacher | dead_rings | 破门手 | Breacher |
| talents | t_dr_sentinel | DeadRings_talents_sentinel | dead_rings | 哨卫 | Sentinel |
| talents | t_dr_black_hat | DeadRings_talents_black_hat | dead_rings | 黑帽黑客 | Black Hat |
| talents | t_dr_analog | DeadRings_talents_analog | dead_rings | 模拟派 | Analog |
| talents | t_dr_artificer | DeadRings_talents_artificer | dead_rings | 巧匠 | Artificer |
| talents | t_ode_raider | fgtot_Raider | odeon | 劫掠者 | RAIDER |
| talents | t_ode_performer | fgto_performer | odeon | 演艺家 | PERFORMER |
| pilot_gear | pg_mfc_dlala_beads | mfc_Dlala_Beads | mfecane_compendium | 德拉拉记事珠 | Dlala Beads |
| pilot_gear | pg_mfc_isihlangu | mfc_Isihlangu | mfecane_compendium | 伊西朗古战盾 | Isihlangu |
| pilot_gear | pg_mfc_iklwa | mfc_Iklwa | mfecane_compendium | 伊克尔瓦短矛 | Iklwa |
| pilot_gear | pg_mfc_umbumbuluzo | mfc_Umbumuluzo | mfecane_compendium | 乌姆本布卢佐突击防护服 | Umbumuluzo |
| pilot_gear | pg_dr_scrapcaster_hardsuit | DeadRings_pilot_gear_scrapcaster_hardsuit | dead_rings | 铸废硬甲 | Scrapcaster Hardsuit |
| pilot_gear | pg_dr_shuttle_raider_hardsuit | DeadRings_pilot_gear_shuttle_raider_hardsuit | dead_rings | 穿梭艇劫掠硬甲 | Shuttle Raider Hardsuit |
| pilot_gear | pg_dr_repeater_rifle | 67eb9a8f-6ab9-4211-b7fc-2aa6e8485a4a | dead_rings | 连发步枪 | Repeater Rifle |
| pilot_gear | pg_dr_trenchsweeper | 22915b2e-a3af-4c98-a105-ad9fe6cc9dc3 | dead_rings | 清壕枪 | Trenchsweeper |
| pilot_gear | pg_dr_shotblade | 63880323-8f3f-4750-a348-658f16747530 | dead_rings | 霰弹刃 | Shotblade |
| pilot_gear | pg_dr_scrapcrafter_tools | 80efe430-db61-41c0-b56c-df79712fd08b | dead_rings | 废料工匠工具组 | Scrapcrafter Tools |
| pilot_gear | pg_dr_short_range_signal_booster | f4d08d1e-4a6e-437d-b907-1016956cf98e | dead_rings | 短程信号增强器 | Short-Range Signal Booster |
| pilot_gear | pg_dr_booster_board | 8f088786-19b9-4528-a3f9-2032cf795c68 | dead_rings | 推进滑板 | Booster Board |
| pilot_gear | pg_dr_flashflare_lens | ae4c7a76-d05c-4568-abfc-c949587150cd | dead_rings | 爆闪透镜 | Flashflare Lens |
| pilot_gear | pg_dr_emergency_shielding | edf90cad-b8df-47dd-995f-f28a2d4f581a | dead_rings | 紧急护盾 | Emergency Shielding |
| pilot_gear | pg_ode_ostenflage_jacket | fgto_ostenflage_jacket | odeon | 炫彩伪装夹克 | Ostenflage Jacket |
| pilot_gear | pg_ode_phononic_microphone | fgto_phononic_microphone | odeon | 声子麦克风 | Phononic Microphone |
| pilot_gear | pg_ode_multiprojector_spectacle | fgto_multiprojector | odeon | “奇观（SPECTACLE）”多重掷影仪 | Multiprojector “SPECTACLE” |
| pilot_gear | pg_ode_glam | fgto_glam | odeon | 魅光剂 | Glam |
| pilot_gear | pg_ode_apollo_glow_baton | fgto_apollo_glow_batton | odeon | “阿波罗（APOLLO）”荧光棒 | “APOLLO” Glow Baton |
| pilot_gear | pg_ode_background_holorig | fgto_background_holorig | odeon | “背景板（BACKGROUND）”全息装具 | “BACKGROUND” Holorig |
| pilot_gear | pg_ode_spectacle_skin_sigvaldi | fgto_spectacle_skin_sigvaldi | odeon | “西格瓦尔迪（SIGVALDI）”演艺拟肤衣 | Spectacle Skin “SIGVALDI” |
| pilot_gear | pg_exo_ode_swarm_limb | fgto_swarm_limb | odeon | 集群义肢 | Swarm Limb |
| pilot_gear | pg_exo_ode_integrated_weapon | ftgo_integrated_weapon | odeon | 内置武器 | Integrated Weapon |
| pilot_gear | pg_exo_ode_motuserpens | ftgo_motuserpens | odeon | 游蛇义体 | Motuserpens |
| pilot_gear | pg_exo_ode_bileygr_engineering_implant | fgto_BEI | odeon | 比莱格工程植入体 | Bileygr Engineering Implant |
| pilot_gear | pg_exo_ode_kamazotz_echolocator | fgto_kamazotz_echolocator | odeon | 卡马佐茨回声定位器 | Kamazotz Echolocator |
| pilot_gear | pg_exo_ode_schrodinger_phasic_body | fgto_schrodinger_phasic_body | odeon | 薛定谔相位躯体 | Schrodinger Phasic Body |
| pilot_gear | pg_exo_ode_ionthos_defence_system | fgto_ionthos_defence_system | odeon | 伊昂索斯防御系统 | Ionthos Defence System |
| pilot_gear | pg_exo_ode_tanngrisnir_egress_device | fgto_tanngrisnir_egress_device | odeon | 坦格里斯尼尔脱困装置 | Tanngrisnir Egress Device |
| pilot_gear | pg_exo_ode_mellos_piton_driver | fgto_mellos_pilton_driver | odeon | 梅洛斯岩钉发射器 | Mellos Piton Driver |
| pilot_gear | pg_exo_ode_sinusoidal_shunts | fgto_sinusoidal_shunts | odeon | 正弦分流管 | Sinusoidal Shunts |
| pilot_gear | pg_exo_ode_cerebral_ejection_system | fgto_cerbral_ejection_system | odeon | 脑部弹射系统 | Cerebral Ejection System |
| pilot_gear | pg_exo_ode_heimdall_predictor | fgto_heimdall_predictor | odeon | 海姆达尔预测仪 | Heimdall Predictor |
| pilot_gear | pg_exo_ode_bespoke_instrument | fgto_bespoke_instrument | odeon | 定制乐器 | Bespoke Instrument |
| pilot_gear | pg_exo_ode_rapid_costume_deployer_henshin | fgto_rapid_costume_deployer | odeon | “变身（HENSHIN）”快速换装展开器 | Rapid Costume Deployer “HENSHIN” |
| pilot_gear | pg_exo_ode_chroia_neural_bypasses | fgto_chroia_neural_bypasses | odeon | “色音（CHROIA）”神经旁路 | “CHROIA” Neural Bypasses |
| pilot_gear | pg_exo_ode_audio_counterbatteries | fgto_audio_counterbatteries | odeon | 声学反制阵列 | Audio/Counterbatteries |
| pilot_gear | pg_exo_ode_awe_effector | fgto_awe_effector | odeon | 敬畏效应器 | Awe Effector |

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
| weapons | mw_gs_joyeuse_beam_saber | “咎瓦尤斯”光束军刀 |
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
| systems | ms_sr_grenade_toolkit | 榴弹工具包 |
| systems | ms_wfz_era | 爆炸反应装甲（ERA） |
| systems | ms_dr_prototype_drone_1 | 原型无人机 I |
| systems | ms_dr_prototype_drone_2 | 原型无人机 II |
| systems | ms_dr_prototype_drone_3 | 原型无人机 III |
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
| systems | ms_exo_seventh_lesson | 第七课 |
| systems | ms_exo_final_lesson | 最后一课 |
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
| core_bonuses | cb_gs_benimble_tread_system | “轻捷”履带系统 |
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
| tags | tg_gs_slide | 滑移 |
| tags | tg_gs_emplacement | 阵地架设 |
| tags | tg_dr_keen | 锐利{VAL} |
| tags | tg_dr_exceed | 过载{VAL} |
| tags | tg_dr_recoil | 后坐 |
| tags | tg_ode_rhythm | 节拍 |
| tags | tg_exo_heavy_weight | 重量{VAL} |
| weapons | liminal_downfall_wrath_alltheguns | 全部火力 |
| weapons | liminalspace_moi_solomon_infernalstrength | 地狱之力 |
| systems | DeadRings_systems_prototype_drone | 原型无人机（工匠） |
| systems | ms_weaponsmith_1A | 武器匠改装 1：击退 2 |
| systems | ms_weaponsmith_1B | 武器匠改装 1：杀绝 |
| systems | ms_weaponsmith_1C | 武器匠改装 1：会心一击：伏卧 |
| systems | ms_weaponsmith_2A | 武器匠改装 2：穿甲 |
| systems | ms_weaponsmith_2B | 武器匠改装 2：射程/威胁提升 |
| systems | ms_weaponsmith_2C | 武器匠改装 2：会心一击：19+ |
| systems | ms_weaponsmith_3A | 武器匠改装 3：+1 准度 |
| systems | ms_weaponsmith_3B | 武器匠改装 3：追踪 |
| systems | ms_weaponsmith_3C | 武器匠改装 3：+2 额外伤害 |
| systems | mos_frankenstein_personalizations | 弗兰肯斯坦个性化 |
| systems | liminalspace_flamel_personalizations | 弗拉梅尔个性化 |
| systems | mfc_shaka_class_nhp | 沙卡级 NHP |
| systems | short-rim_ms_petardier-II | 榴弹工具包 I |
| systems | short-rim_ms_petardier-III | 榴弹工具包 II |
| systems | wz-golden-egg-subaltern-printer | 金蛋下级机体打印机 |
| tags | tg_heavyweight | 超重稳射 {VAL} |
| tags | tg_spool | 蓄力 {VAL} |
| tags | tg_gs_exceed | 超越 {VAL} |
| weapons | mw_pl_underslung_data | 下挂式冲击器（附带武器） |
