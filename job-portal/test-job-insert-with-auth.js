// Test script for inserting a job with proper authentication
const API_BASE_URL = 'http://localhost:8080/auth/api';

async function testAuthenticatedJobInsertion() {
    console.log('🧪 Testing Authenticated Job Insertion...\n');

    // First, let's check what jobs exist before insertion
    try {
        console.log('🔍 Checking jobs before insertion...');
        const response = await fetch(`${API_BASE_URL}/getAllJobs`);
        if (response.ok) {
            const data = await response.json();
            console.log('📋 Jobs before insertion:', data.result?.length || 0);
        }
    } catch (error) {
        console.log('❌ Failed to check jobs before insertion:', error.message);
    }

    // Test data for a job
    const testJob = {
        title: "MongoDB Test Developer",
        description: "This job is being inserted to test MongoDB integration",
        requirements: ["JavaScript", "React", "Node.js", "MongoDB"],
        location: "Remote",
        type: "full-time",
        salary: {
            min: "600000",
            max: "900000",
            currency: "INR"
        },
        experience: "3-5 years",
        skills: ["JavaScript", "React", "Node.js", "MongoDB", "Express"],
        benefits: ["Health Insurance", "Remote Work", "Learning Budget"],
        deadline: "2024-12-31",
        recruiterId: "test-recruiter-mongo-123",
        company: "MongoDB Test Company",
        status: "active",
        postedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    console.log('\n📝 Test job data:', JSON.stringify(testJob, null, 2));

    // Try to insert the job (this will fail due to auth, but let's see the error)
    try {
        console.log('\n📝 Attempting to insert test job...');
        
        const response = await fetch(`${API_BASE_URL}/insertJob`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer invalid-token-for-testing'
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

    // Now let's check what jobs exist after the attempt
    try {
        console.log('\n🔍 Checking jobs after insertion attempt...');
        const response = await fetch(`${API_BASE_URL}/getAllJobs`);
        if (response.ok) {
            const data = await response.json();
            console.log('📋 Jobs after insertion attempt:', data.result?.length || 0);
            
            // Check if our test job is there (it shouldn't be due to auth failure)
            if (data.result && data.result.length > 0) {
                const testJobExists = data.result.some(job => 
                    job.title === "MongoDB Test Developer" || 
                    job.recruiterId === "test-recruiter-mongo-123"
                );
                console.log('🔍 Test job found in results:', testJobExists);
                
                if (testJobExists) {
                    console.log('✅ Test job was inserted despite auth failure!');
                } else {
                    console.log('❌ Test job was not inserted (expected due to auth failure)');
                }
            }
        }
    } catch (error) {
        console.log('❌ Failed to check jobs after insertion:', error.message);
    }

    console.log('\n🏁 Authenticated job insertion test completed!');
    console.log('\n💡 Next steps:');
    console.log('1. Check if MongoDB actually has a job collection');
    console.log('2. Verify the MongoDB connection in the backend');
    console.log('3. Test with a valid JWT token');
}

// Run the test
testAuthenticatedJobInsertion().catch(console.error);
