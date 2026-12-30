import fs from "fs";
const n = fs.readdirSync(process.env.MAKEFUN_INPUT_DIR)[0];
fs.writeFileSync(process.env.MAKEFUN_OUTPUT_DIR + "/" + n.slice(0, -3) + ".out", fs.readFileSync(process.env.MAKEFUN_INPUT_DIR + "/" + n).toString().replace(/([^\n])([^\n])/gu, "$2$1"));
