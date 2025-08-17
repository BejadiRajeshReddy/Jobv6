// Test script for inserting a job and checking MongoDB
const API_BASE_URL = 'http://localhost:8080/auth/api';

async function testJobInsertion() {
    console.log('🧪 Testing Job Insertion...\n');

    // Test data for a job
    const testJob = {
        title: "Test Developer Position",
        description: "This is a test job to verify MongoDB insertion",
        requirements: ["JavaScript", "React", "Node.js"],
        location: "Remote",
        type: "full-time",
        salary: {
            min: "500000",
            max: "800000",
            currency: "INR"
        },
        experience: "2-4 years",
        skills: ["JavaScript", "React", "Node.js", "MongoDB"],
        benefits: ["Health Insurance", "Remote Work"],
        deadline: "2024-12-31",
        recruiterId: "test-recruiter-123",
        company: "Test Company",
        status: "active",
        postedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    try {
        console.log('📝 Attempting to insert test job...');
        console.log('Job data:', JSON.stringify(testJob, null, 2));
        
        // Note: This will fail without authentication, but let's see the error
        const response = await fetch(`${API_BASE_URL}/insertJob`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer test-token' // This will fail auth
            },
            body: JSON.stringify(testJob)
        });
        
        if (response.ok) {
            const data = await response.json();
            console.log('✅ Job inserted successfully:', data);
        } else {
            const errorData = await response.text();
            console.log('❌ Job insertion failed (expected due to auth):', response.status, errorData);
        }
    } catch (error) {
        console.log('❌ Request failed:', error.message);
    }

    // Now let's check what jobs exist
    try {
        console.log('\n🔍 Checking existing jobs...');
        const response = await fetch(`${API_BASE_URL}/getAllJobs`);
        if (response.ok) {
            const data = await response.json();
            console.log('📋 Current jobs in system:', data.result?.length || 0);
            if (data.result && data.result.length > 0) {
                console.log('Sample job:', JSON.stringify(data.result[0], null, 2));
            }
        } else {
            console.log('❌ Failed to get jobs:', response.status);
        }
    } catch (error) {
        console.log('❌ Failed to check jobs:', error.message);
    }

    console.log('\n🏁 Job insertion test completed!');
}

// Run the test
testJobInsertion().catch(console.error);
