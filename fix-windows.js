const fs = require("fs");
const path = require("path");
function walk(dir) {
  for (let f of fs.readdirSync(dir)) {
    let p = path.join(dir, f);
    if (fs.statSync(p).isDirectory()) walk(p);
    else if (p.endsWith(".mjs") || p.endsWith(".js")) {
      let c = fs.readFileSync(p, "utf8");
      if (c.includes(".wasm?module")) {
        fs.writeFileSync(p, c.replace(/\.wasm\?module/g, ".wasm"), "utf8");
      }
    }
  }
}
walk(".open-next");
if (fs.existsSync("node_modules/next/dist/compiled")) {
  walk("node_modules/next/dist/compiled");
}
