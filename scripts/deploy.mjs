// 把 dist/ 推到 gh-pages 分支（GitHub Pages 來源）
import { execSync } from "node:child_process";
import { writeFileSync } from "node:fs";
const sh = (c, o = {}) => execSync(c, { stdio: "inherit", ...o });
const remote = execSync("git remote get-url origin").toString().trim();
writeFileSync("dist/.nojekyll", "");
sh("rm -rf dist/.git && git init -q -b gh-pages && git add -A && git commit -q -m \"Deploy $(date -u +%Y-%m-%dT%H:%M:%SZ)\"", { cwd: "dist" });
sh("git push -f " + remote + " gh-pages", { cwd: "dist" });
sh("rm -rf dist/.git");
