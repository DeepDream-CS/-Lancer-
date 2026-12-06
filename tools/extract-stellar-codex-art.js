"use strict";

// 从本地《星海法典 1.5.1》中文版 PDF 提取全部 20 台变体骨架的透明背景官方原画 PNG
// 输出至 assets/img/showcase/stellar-codex/<slug>.png（零外部依赖，纯 Node.js + zlib）。

const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const ROOT = path.resolve(__dirname, "..");
const PDF_PATH = process.argv[2] || "D:\\Unreal Project\\255 Project\\Lancer模组汉化\\已收录\\星海法典 1.5.1（Stellar Codex 1.5.1 中文版）.pdf";
const OUT_DIR = path.join(ROOT, "assets", "img", "showcase", "stellar-codex");

// 页码 → 骨架 slug 精确映射（对应 PDF 第 5, 7, ..., 43 页的 20 台骨架）
const PAGE_TO_SLUG = [
	[5, "bonny"],
	[7, "carmine"],
	[9, "cerulean"],
	[11, "asimov"],
	[13, "libra"],
	[15, "hummingbird"],
	[17, "azure"],
	[19, "sable"],
	[21, "arbutus"],
	[23, "verne"],
	[25, "unicorn"],
	[27, "viridian"],
	[29, "cerise"],
	[31, "virgo"],
	[33, "dove"],
	[35, "tomyris"],
	[37, "onyx"],
	[39, "ochre"],
	[41, "sakura"],
	[43, "nightingale"],
];

// CRC32 表用于生成标准 PNG 块
const CRC_TABLE = new Uint32Array(256);
for (let n = 0; n < 256; n++) {
	let c = n;
	for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
	CRC_TABLE[n] = c >>> 0;
}
function crc32(buf) {
	let c = 0xffffffff;
	for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
	return (c ^ 0xffffffff) >>> 0;
}
function pngChunk(type, data) {
	const t = Buffer.from(type, "ascii");
	const len = Buffer.alloc(4);
	len.writeUInt32BE(data.length, 0);
	const crcBuf = Buffer.alloc(4);
	crcBuf.writeUInt32BE(crc32(Buffer.concat([t, data])), 0);
	return Buffer.concat([len, t, data, crcBuf]);
}
function encodeRgbaPng(w, h, rgb, alpha) {
	const stride = w * 4;
	// 使用 PNG Sub 滤波（type 1）减小文件体积同时保持完全无损
	const raw = Buffer.alloc((stride + 1) * h);
	for (let y = 0; y < h; y++) {
		const rowOff = y * (stride + 1);
		raw[rowOff] = 1; // Sub filter
		const srcRgbRow = y * w * 3;
		const srcARow = y * w;
		let pr = 0, pg = 0, pb = 0, pa = 0;
		for (let x = 0; x < w; x++) {
			const r = rgb[srcRgbRow + x * 3];
			const g = rgb[srcRgbRow + x * 3 + 1];
			const b = rgb[srcRgbRow + x * 3 + 2];
			const a = alpha ? alpha[srcARow + x] : 255;
			const p = rowOff + 1 + x * 4;
			raw[p] = (r - pr) & 0xff;
			raw[p + 1] = (g - pg) & 0xff;
			raw[p + 2] = (b - pb) & 0xff;
			raw[p + 3] = (a - pa) & 0xff;
			pr = r; pg = g; pb = b; pa = a;
		}
	}
	const ihdr = Buffer.alloc(13);
	ihdr.writeUInt32BE(w, 0);
	ihdr.writeUInt32BE(h, 4);
	ihdr[8] = 8; // bit depth
	ihdr[9] = 6; // RGBA
	ihdr[10] = 0;
	ihdr[11] = 0;
	ihdr[12] = 0;
	const idat = zlib.deflateSync(raw, { level: 9 });
	return Buffer.concat([
		Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
		pngChunk("IHDR", ihdr),
		pngChunk("IDAT", idat),
		pngChunk("IEND", Buffer.alloc(0)),
	]);
}

function parsePdfObjects(buf) {
	const str = buf.toString("latin1");
	const re = /(?:^|[\r\n])(\d+)\s+0\s+obj\b/g;
	const starts = [];
	let m;
	while ((m = re.exec(str))) {
		const id = m[1];
		const offset = m.index + (m[0][0] === "\r" || m[0][0] === "\n" ? 1 : 0);
		starts.push({ id, offset });
	}
	const objs = new Map();
	for (let i = 0; i < starts.length; i++) {
		const s = starts[i].offset;
		const e = i + 1 < starts.length ? starts[i + 1].offset : buf.length;
		objs.set(starts[i].id, { id: starts[i].id, start: s, end: e, text: str.slice(s, Math.min(e, s + 2048)) });
	}
	return { objs, buf };
}

function extractStream(pdf, id) {
	const o = pdf.objs.get(String(id));
	if (!o) throw new Error(`Missing PDF object ${id}`);
	const headerText = o.text;
	const lenMatch = headerText.match(/\/Length\s+(\d+)/);
	if (!lenMatch) throw new Error(`No /Length in obj ${id}`);
	const length = parseInt(lenMatch[1], 10);
	const streamIdx = headerText.indexOf("stream");
	if (streamIdx < 0) throw new Error(`No stream keyword in obj ${id}`);
	let dataStart = o.start + streamIdx + 6;
	if (pdf.buf[dataStart] === 0x0d && pdf.buf[dataStart + 1] === 0x0a) dataStart += 2;
	else if (pdf.buf[dataStart] === 0x0a) dataStart += 1;
	const compressed = pdf.buf.subarray(dataStart, dataStart + length);
	return zlib.inflateSync(compressed);
}

function run() {
	if (!fs.existsSync(PDF_PATH)) {
		throw new Error(`PDF not found: ${PDF_PATH}`);
	}
	fs.mkdirSync(OUT_DIR, { recursive: true });
	const buf = fs.readFileSync(PDF_PATH);
	const pdf = parsePdfObjects(buf);

	// 定位所有 Page 对象（按出现顺序即页码 1..N）
	const pages = [];
	for (const [, o] of pdf.objs) {
		if (/\/Type\s*\/Page\b(?!s)/.test(o.text)) pages.push(o);
	}

	let totalBytes = 0;
	for (const [pageNum, slug] of PAGE_TO_SLUG) {
		const pObj = pages[pageNum - 1];
		if (!pObj) throw new Error(`Page ${pageNum} not found`);
		let resText = pObj.text;
		const resRef = resText.match(/\/Resources\s+(\d+)\s+0\s+R/);
		if (resRef) resText = pdf.objs.get(resRef[1])?.text || "";
		const xRef = resText.match(/\/XObject\s+(\d+)\s+0\s+R/);
		if (xRef) resText = pdf.objs.get(xRef[1])?.text || "";
		const imgMatch = [...resText.matchAll(/\/[A-Za-z0-9_]+\s+(\d+)\s+0\s+R/g)]
			.map(x => x[1])
			.find(id => /\/Subtype\s*\/Image/.test(pdf.objs.get(id)?.text || ""));
		if (!imgMatch) throw new Error(`No image found on page ${pageNum} (${slug})`);

		const imObj = pdf.objs.get(imgMatch);
		const w = parseInt(imObj.text.match(/\/Width\s+(\d+)/)[1], 10);
		const h = parseInt(imObj.text.match(/\/Height\s+(\d+)/)[1], 10);
		const smId = imObj.text.match(/\/SMask\s+(\d+)\s+0\s+R/)?.[1];

		const rgb = extractStream(pdf, imgMatch);
		const alpha = smId ? extractStream(pdf, smId) : null;
		if (rgb.length !== w * h * 3) throw new Error(`${slug}: RGB byte mismatch (${rgb.length} vs ${w * h * 3})`);
		if (alpha && alpha.length !== w * h) throw new Error(`${slug}: Alpha byte mismatch (${alpha.length} vs ${w * h})`);

		const png = encodeRgbaPng(w, h, rgb, alpha);
		const outPath = path.join(OUT_DIR, `${slug}.png`);
		fs.writeFileSync(outPath, png);
		totalBytes += png.length;
		console.log(`  [P${String(pageNum).padStart(2, "0")}] ${slug}.png  (${w}x${h}, ${(png.length / 1024).toFixed(1)} KB)`);
	}
	console.log(`Extracted ${PAGE_TO_SLUG.length} mech illustrations -> ${OUT_DIR} (${(totalBytes / 1024 / 1024).toFixed(2)} MB total)`);
}

run();
