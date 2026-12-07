const fs = require("fs");
const path = require("path");

const jsonText = fs.readFileSync(path.join(__dirname, "q1_student.json"), "utf8");
const student = JSON.parse(jsonText);

console.log("Valid JSON Object:");
console.log(JSON.stringify(student, null, 2));
