# 装备风味文本

[项目说明](../../README.md) · [核对表](../../docs/EQUIPMENT-LORE-AUDIT.md)

- `zh.json` 按装备稳定 ID 保存中文风味与页码；执行 `node tools/build-equipment-lore.js` 生成 `assets/js/equipment-lore.js` 与核对表。
- **录入边界**：缺失独立风味段落时保持留空，不得以规则效果、相邻装备或「由某天赋获得」替代。
