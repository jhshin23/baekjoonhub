const fs = require("fs");
const input = fs.readFileSync(0, "utf8").trim();
const a = Number(input);
if (a < 0.5) {
    console.log("Low");
}
else if (a < 1.0) {
    console.log("Middle");
}
else {
    console.log("High");
}