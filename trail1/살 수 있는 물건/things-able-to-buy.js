const fs = require("fs");
const input = fs.readFileSync(0, "utf8").trim();
const n = Number(input);

if(n >= 3000) {
    console.log("book");
}
else if (n >= 1000) {
    console.log("mask");
}
else {
    console.log("no");
}