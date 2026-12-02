const fs = require("fs");
const input = fs.readFileSync(0, "utf8").trim();
const n = Number(input);

if (n < 0) {
    console.log("ice");
}
else if (n < 100) {
    console.log("water");
}
else {
    console.log("vapor");
}