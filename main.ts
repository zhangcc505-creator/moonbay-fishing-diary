// main.ts —— 《月亮湾钓鱼日记》打包脚本（Node.js 22 直接运行：node main.ts）
//
// 职责：
//   1. 检查游戏静态文件是否齐全（game/index.html 为单文件游戏本体）。
//   2. 把 game/ 下的静态文件复制到 dist/，作为可离线打开的发布目录。
//   3. 打印文件清单与大小，方便提交前核对。
//
// 游戏本身是单个 index.html（Canvas 手写绘制、无外部资源），
// 不需要构建步骤；本脚本只做校验与打包复制。
import { existsSync, mkdirSync, copyFileSync, readdirSync, statSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root: string = dirname(fileURLToPath(import.meta.url));
const gameDir: string = join(root, "game");
const distDir: string = join(root, "dist");
const entry: string = join(gameDir, "index.html");

if (!existsSync(entry)) {
  console.error("❌ 缺少游戏本体文件：game/index.html");
  process.exit(1);
}

mkdirSync(distDir, { recursive: true });

let total = 0;
for (const name of readdirSync(gameDir)) {
  const src = join(gameDir, name);
  if (!statSync(src).isFile()) continue;
  const dst = join(distDir, name);
  copyFileSync(src, dst);
  const size = statSync(dst).size;
  total += size;
  console.log(`📦 dist/${name}  ${(size / 1024).toFixed(1)} KB`);
}

const shotsDir = join(root, "screenshots");
if (existsSync(shotsDir)) {
  const shots = readdirSync(shotsDir).filter((f) => f.endsWith(".png"));
  console.log(`🖼️  截图 ${shots.length} 张：${shots.join(", ") || "（无）"}`);
}

console.log(`✅ 打包完成，共 ${(total / 1024).toFixed(1)} KB。打开 dist/index.html 即可离线游玩。`);
