import fetch from 'node-fetch';

console.log('\n🧪 URL Shortener API Test\n');

// Test 1: Health check
console.log('Test 1: Health Check');
console.log('-------------------');
try {
    const response = await fetch('http://localhost:1000/health');
    const data = await response.json();
    console.log(`Status: ${response.status}`);
    console.log(`Response:`, data);
    console.log('✅ Server is running\n');
} catch (error) {
    console.log(`❌ Error: ${error.message}`);
    console.log('⚠️  Make sure server is running on port 1000\n');
    process.exit(1);
}

// Test 2: POST /short with FormData
console.log('Test 2: POST /short (FormData)');
console.log('------------------------------');
try {
    const formData = new URLSearchParams();
    formData.append('longUrl', 'https://www.youtube.com/watch?v=ETWlJ9-1fVw&t=1234');

    const response = await fetch('http://localhost:1000/short', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        },
        body: formData
    });

    console.log(`Status: ${response.status}`);
    const data = await response.json();
    console.log(`Response:`, JSON.stringify(data, null, 2));

    if (response.ok && data.shortUrl) {
        console.log('✅ URL shortened successfully\n');
        console.log(`Short URL: ${data.shortUrl}`);
    } else {
        console.log(`❌ Error: ${data.error}\n`);
    }
} catch (error) {
    console.log(`❌ Error: ${error.message}\n`);
}

// Test 3: GET /short (invalid - should error)
console.log('\nTest 3: GET / (should display home page)');
console.log('---------------------------------------');
try {
    const response = await fetch('http://localhost:1000/');
    console.log(`Status: ${response.status}`);
    const html = await response.text();
    console.log(`Page loaded: ${html.includes('Link Shortener') ? '✅' : '❌'}\n`);
} catch (error) {
    console.log(`❌ Error: ${error.message}\n`);
}
