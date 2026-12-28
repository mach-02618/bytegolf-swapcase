import fs from"fs";
let i=process.env.MAKEFUN_INPUT_DIR,o=process.env.MAKEFUN_OUTPUT_DIR,f=fs.readdirSync(i)[0];
fs.writeFileSync(o+"/"+f.replace(".in",".out"),fs.readFileSync(i+"/"+f,"latin1").replace(/[a-z]/gi,c=>c<"["?c.toLowerCase():c.toUpperCase()),"latin1");
