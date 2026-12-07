let student = '{"name":"Ravi","age":24}';

// Convert JSON string into a JavaScript object
let studentObj = JSON.parse(student);

console.log("JavaScript Object:", studentObj);
console.log("Student Name:", studentObj.name);
