import fs from "fs";
const name = fs.readdirSync(process.env.MAKEFUN_INPUT_DIR)[0];
fs.writeFileSync(process.env.MAKEFUN_OUTPUT_DIR + "/" + name.replace(".in", ".out"), fs.readFileSync(process.env.MAKEFUN_INPUT_DIR + "/" + name).toString().replace(/([^\n])([^\n])/gu, "$2$1"));
