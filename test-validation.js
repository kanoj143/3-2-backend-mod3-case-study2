const axios = require('axios');

const BASE_URL = 'http://localhost:5000/api/users';

async function testValidation() {
    console.log('--- Starting Validation Tests ---\n');

    // Test Case 1: All valid
    try {
        console.log('Test 1: Valid User Registration');
        const res = await axios.post(BASE_URL, {
            username: 'JohnDoe',
            email: 'john@example.com',
            password: 'password123',
            age: 25,
            role: 'user'
        });
        console.log('✅ Success:', res.data.status);
    } catch (err) {
        console.log('❌ Failed:', err.response.data);
    }

    console.log('\n---------------------------\n');

    // Test Case 2: Invalid data
    try {
        console.log('Test 2: Invalid User Registration (Multiple Errors)');
        await axios.post(BASE_URL, {
            username: 'JD',
            email: 'not-an-email',
            password: 'short',
            age: 12,
            role: 'hacker'
        });
    } catch (err) {
        console.log('✅ Correctly caught validation errors:');
        err.response.data.errors.forEach(msg => console.log(`  - ${msg}`));
    }

    console.log('\n--- Tests Completed ---');
}

// I won't run this immediately as the server needs to be running.
// But I can instruct the user to run it.
