const fs = require("fs");
fs.writeFileSync("welcome.txt", "Welcome to Backend Development!");
const data = fs.readFileSync("welcome.txt", "utf-8");
console.log(data);