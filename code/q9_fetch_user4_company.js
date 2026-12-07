fetch("https://jsonplaceholder.typicode.com/users/4")
  .then((response) => response.json())
  .then((user) => {
    console.log("User Name:", user.name);
    console.log("Company Name:", user.company.name);
    console.log("Website:", user.website);
  })
  .catch((error) => {
    console.error("Error:", error.message);
  });
