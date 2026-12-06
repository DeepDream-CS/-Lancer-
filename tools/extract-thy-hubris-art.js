"use strict";

// 从本地《荷鲁斯：傲慢显圣 2.0》中文版 PDF 提取封面与全部 5 台机甲的官方透明原画 PNG
// 输出至 assets/img/showcase/thy-hubris-manifest/（零外部依赖，纯 Node.js + zlib）。

const fs = require("fs");
const path = require("path");
const zlib = require("zlib");

const ROOT = path.resolve(__dirname, "..");
const PDF_PATH =
	process.argv[2] ||
	"D:\\Unreal Project\\255 Project\\Lancer模组汉化\\暂不考虑\\荷鲁斯：傲慢显圣 2.0（HORUS - Thy Hubris Manifest 2.0 中文版）.pdf";
const OUT_DIR = path.join(ROOT, "assets", "img", "showcase", "thy-hubris-manifest");

// PDF 实际页码 → 输出文件名映射（每页自动选取面积最大的主插图对象）
const PAGE_TO_SLUG = [
	[1, "cover"],
	[5, "draugr"],
	[8, "banshee"],
	[12, "erinyes"],
	[13, "kraken"],
	[16, "nuckelavee"],
];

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
function encodeRgbaPng(w, h, rgb, alpha, box) {
	const x0 = box ? box.x0 : 0;
	const y0 = box ? box.y0 : 0;
	const cw = box ? box.w : w;
	const ch = box ? box.h : h;
	const stride = cw * 4;
	const raw = Buffer.alloc((stride + 1) * ch);
	for (let y = 0; y < ch; y++) {
		const rowOff = y * (stride + 1);
		raw[rowOff] = 1; // Sub filter
		const srcY = y0 + y;
		const srcRgbRow = srcY * w * 3;
		const srcARow = srcY * w;
		let pr = 0, pg = 0, pb = 0, pa = 0;
		for (let x = 0; x < cw; x++) {
			const srcX = x0 + x;
			const r = rgb[srcRgbRow + srcX * 3];
			const g = rgb[srcRgbRow + srcX * 3 + 1];
			const b = rgb[srcRgbRow + srcX * 3 + 2];
			const a = alpha ? alpha[srcARow + srcX] : 255;
			const p = rowOff + 1 + x * 4;
			raw[p] = (r - pr) & 0xff;
			raw[p + 1] = (g - pg) & 0xff;
			raw[p + 2] = (b - pb) & 0xff;
			raw[p + 3] = (a - pa) & 0xff;
			pr = r; pg = g; pb = b; pa = a;
		}
	}
	const ihdr = Buffer.alloc(13);
	ihdr.writeUInt32BE(cw, 0);
	ihdr.writeUInt32BE(ch, 4);
	ihdr[8] = 8;
	ihdr[9] = 6;
	const idat = zlib.deflateSync(raw, { level: 9 });
	return Buffer.concat([
		Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]),
		pngChunk("IHDR", ihdr),
		pngChunk("IDAT", idat),
		pngChunk("IEND", Buffer.alloc(0)),
	]);
}

function findAlphaBounds(w, h, alpha, pad = 16) {
	if (!alpha) return { x0: 0, y0: 0, w, h };
	let minX = w, minY = h, maxX = -1, maxY = -1;
	for (let y = 0; y < h; y++) {
		const row = y * w;
		for (let x = 0; x < w; x++) {
			if (alpha[row + x] > 4) {
				if (x < minX) minX = x;
				if (x > maxX) maxX = x;
				if (y < minY) minY = y;
				if (y > maxY) maxY = y;
			}
		}
	}
	if (maxX < minX || maxY < minY) return { x0: 0, y0: 0, w, h };
	const x0 = Math.max(0, minX - pad);
	const y0 = Math.max(0, minY - pad);
	const x1 = Math.min(w - 1, maxX + pad);
	const y1 = Math.min(h - 1, maxY + pad);
	return { x0, y0, w: x1 - x0 + 1, h: y1 - y0 + 1 };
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
		objs.set(starts[i].id, { id: starts[i].id, start: s, end: e, text: str.slice(s, Math.min(e, s + 4096)) });
	}
	return { objs, buf };
}

function extractRawStream(pdf, id) {
	const o = pdf.objs.get(String(id));
	if (!o) throw new Error(`Missing PDF object ${id}`);
	const lenMatch = o.text.match(/\/Length\s+(\d+)/);
	if (!lenMatch) throw new Error(`No /Length in obj ${id}`);
	const length = parseInt(lenMatch[1], 10);
	const streamIdx = o.text.indexOf("stream");
	if (streamIdx < 0) throw new Error(`No stream keyword in obj ${id}`);
	let dataStart = o.start + streamIdx + 6;
	if (pdf.buf[dataStart] === 0x0d && pdf.buf[dataStart + 1] === 0x0a) dataStart += 2;
	else if (pdf.buf[dataStart] === 0x0a) dataStart += 1;
	return pdf.buf.subarray(dataStart, dataStart + length);
}

function run() {
	if (!fs.existsSync(PDF_PATH)) throw new Error(`PDF not found: ${PDF_PATH}`);
	fs.mkdirSync(OUT_DIR, { recursive: true });
	const buf = fs.readFileSync(PDF_PATH);
	const pdf = parsePdfObjects(buf);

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

		// 该书部分页面含页眉/图标小图，按像素面积选取最大主立绘对象
		const candidates = [...resText.matchAll(/\/[A-Za-z0-9_]+\s+(\d+)\s+0\s+R/g)]
			.map(x => pdf.objs.get(x[1]))
			.filter(o => o && /\/Subtype\s*\/Image/.test(o.text))
			.map(o => {
				const w = parseInt(o.text.match(/\/Width\s+(\d+)/)?.[1] || "0", 10);
				const h = parseInt(o.text.match(/\/Height\s+(\d+)/)?.[1] || "0", 10);
				return { o, w, h, area: w * h };
			})
			.sort((a, b) => b.area - a.area);

		if (!candidates.length || candidates[0].w < 1000) {
			throw new Error(`No high-res artwork found on page ${pageNum} (${slug})`);
		}

		const { o: imObj, w, h } = candidates[0];
		const smId = imObj.text.match(/\/SMask\s+(\d+)\s+0\s+R/)?.[1];
		const rgb = zlib.inflateSync(extractRawStream(pdf, imObj.id));
		const alpha = smId ? zlib.inflateSync(extractRawStream(pdf, smId)) : null;
		if (rgb.length !== w * h * 3) throw new Error(`${slug}: RGB byte mismatch (${rgb.length} vs ${w * h * 3})`);
		if (alpha && alpha.length !== w * h) throw new Error(`${slug}: Alpha byte mismatch (${alpha.length} vs ${w * h})`);

		const box = findAlphaBounds(w, h, alpha, 16);
		const png = encodeRgbaPng(w, h, rgb, alpha, box);
		const outPath = path.join(OUT_DIR, `${slug}.png`);
		fs.writeFileSync(outPath, png);
		totalBytes += png.length;
		console.log(
			`  [P${String(pageNum).padStart(2, "0")}] ${slug}.png  (${w}x${h} -> trimmed ${box.w}x${box.h}, ${(png.length / 1024).toFixed(1)} KB)`
		);
	}
	console.log(`Extracted ${PAGE_TO_SLUG.length} artworks -> ${OUT_DIR} (${(totalBytes / 1024 / 1024).toFixed(2)} MB total)`);
}

run();
