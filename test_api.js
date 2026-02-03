
const axios = require('axios');

async function checkApi() {
    try {
        console.log("Fetching products from http://localhost:5000/api/products...");
        const response = await axios.get('http://localhost:5000/api/products');
        const data = response.data;
        console.log(`Status: ${response.status}`);
        console.log(`Is Array: ${Array.isArray(data)}`);
        console.log(`Count: ${data.length}`);
        if (data.length > 0) {
            console.log(`First Product ID: ${data[0]._id}`);
            console.log(`First Product Name: ${data[0].name}`);
        } else {
            console.log("No products found.");
        }
    } catch (error) {
        console.error("API Error:", error.message);
        if (error.response) {
            console.error("Data:", error.response.data);
            console.error("Status:", error.response.status);
        }
    }
}

checkApi();
