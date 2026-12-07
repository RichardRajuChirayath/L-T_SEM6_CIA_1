fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((users) => {
    console.log("List of Users:");
    users.forEach((user, index) => {
      console.log(`${index + 1}. ${user.name}`);
    });
  })
  .catch((error) => {
    console.error("Error:", error.message);
  });
