const axios = require('axios');

// Task 13: Search by Title using Promises
function searchByTitle(title) {
    axios.get(`http://localhost:5000/title/${title}`)
        .then(response => {
            console.log("Books by Title:");
            console.log(response.data);
        })
        .catch(error => {
            console.log("Error fetching books:", error.message);
        });
}

// Call function
searchByTitle("Harry Potter");