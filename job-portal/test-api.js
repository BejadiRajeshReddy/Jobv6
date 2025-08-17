// Test script for Job Portal API endpoints
const API_BASE_URL = 'http://localhost:8080/auth/api';

async function testAPI() {
    console.log('🧪 Testing Job Portal API endpoints...\n');

    // Test 1: Test API connectivity
    try {
        console.log('1️⃣ Testing API connectivity...');
        const response = await fetch(`${API_BASE_URL}/testApi`);
        if (response.ok) {
            const data = await response.json();
            console.log('✅ API connectivity test passed:', data.message);
        } else {
            console.log('❌ API connectivity test failed:', response.status);
        }
    } catch (error) {
        console.log('❌ API connectivity test failed:', error.message);
    }

    // Test 2: Test getAllJobs endpoint
    try {
        console.log('\n2️⃣ Testing getAllJobs endpoint...');
        const response = await fetch(`${API_BASE_URL}/getAllJobs`);
        if (response.ok) {
            const data = await response.json();
            console.log('✅ getAllJobs test passed. Found jobs:', data.result?.length || 0);
        } else {
            console.log('❌ getAllJobs test failed:', response.status);
        }
    } catch (error) {
        console.log('❌ getAllJobs test failed:', error.message);
    }

    console.log('\n🏁 API testing completed!');
}

// Run the test
testAPI().catch(console.error);
