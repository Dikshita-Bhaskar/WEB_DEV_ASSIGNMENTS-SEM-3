const fs = require("fs");
fs.mkdirSync("data");
fs.writeFileSync(
  "data/notes.txt",
  "Note 1: Backend is fun"
);
fs.appendFileSync(
  "data/notes.txt",
  "\nNote 2: fs module learned\nNote 3: CRUD done"
);
const notes = fs.readFileSync("data/notes.txt", "utf-8");
console.log(notes);
const count = notes.split("\n").length;
console.log("Number of notes:", count);
fs.rmSync("data", { recursive: true });
console.log("Data folder deleted");