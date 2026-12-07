// Demonstrating .catch() error handling with an unreachable/invalid endpoint
fetch("https://jsonplaceholder.typicode.com/users/9999")
  .then((response) => {
    if (!response.ok) {
      throw new Error(`HTTP Error! Status: ${response.status}`);
    }
    return response.json();
  })
  .then((user) => {
    console.log("Name:", user.name);
  })
  .catch((error) => {
    console.error("Error fetching user details:", error.message);
  });
