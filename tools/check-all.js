#!/usr/bin/env node
"use strict";
// 统一自动化检验入口：替代 CLAUDE.md 中冗长的手工命令清单。
// 用法：
//   node tools/check-all.js         # 运行仓库 linter + 全部 24 项 Node 车卡/图鉴/展示库/NPC/FAQ 回归测试
//   node tools/check-all.js --fast  # 仅运行 lint-repo + 核心规则/v3.5/图鉴检查（秒级快检）
//   node tools/check-all.js --fvtt  # 额外运行 Foundry VTT 模组测试（test-fvtt-module.js）

const fs = require("fs");
const path = require("path");
const cp = require("child_process");

const ROOT = path.join(__dirname, "..");
const TOOLS = __dirname;
const args = new Set(process.argv.slice(2));

const FAST_LIST = [
	"lint-repo.js",
	"test-v35.js",
	"test-rules.js",
	"test-compendium.js",
	"test-short-rim.js",
];

// test-system-library.js 依赖本机 Playwright/Edge；test-lcp.js 校验 Foundry dist 包（仅改 LCP 时跑）
const SKIP_DEFAULT = new Set(["test-system-library.js", "test-lcp.js", "test-fvtt-module.js"]);

let queue;
if (args.has("--fast")) {
	queue = FAST_LIST;
} else {
	const tests = fs.readdirSync(TOOLS)
		.filter(f => f.startsWith("test-") && f.endsWith(".js") && !SKIP_DEFAULT.has(f))
		.sort();
	queue = ["lint-repo.js", ...tests];
	if (args.has("--fvtt")) queue.push("test-fvtt-module.js");
}

let failed = 0;
const t0 = Date.now();
for (const script of queue) {
	const r = cp.spawnSync(process.execPath, [path.join(TOOLS, script)], { cwd: ROOT, encoding: "utf8" });
	const lines = (r.stdout || "").trim().split(/\r?\n/).filter(Boolean);
	const tail = lines[lines.length - 1] || "(no output)";
	if (r.status !== 0) {
		failed++;
		console.error(`FAIL ${script}`);
		if (r.stdout) console.error(r.stdout.trim());
		if (r.stderr) console.error(r.stderr.trim());
	} else {
		console.log(`PASS ${script.padEnd(28)} ${tail}`);
	}
}
const sec = ((Date.now() - t0) / 1000).toFixed(1);
console.log(`\ncheck-all: ${queue.length - failed}/${queue.length} passed in ${sec}s`);
process.exit(failed ? 1 : 0);
