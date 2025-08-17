// Test script for MongoDB job insertion without authentication
const API_BASE_URL = 'http://localhost:8080/auth/api';

async function testMongoJobInsertion() {
    console.log('🧪 Testing MongoDB Job Insertion (No Auth)...\n');

    // Test data for a job
    const testJob = {
        title: "MongoDB Direct Test Job",
        description: "This job is being inserted directly to test MongoDB integration without authentication",
        requirements: ["JavaScript", "React", "Node.js", "MongoDB"],
        location: "Remote",
        type: "full-time",
        salary: {
            min: "800000",
            max: "1200000",
            currency: "INR"
        },
        experience: "4-6 years",
        skills: ["JavaScript", "React", "Node.js", "MongoDB", "Express", "TypeScript"],
        benefits: ["Health Insurance", "Remote Work", "Learning Budget", "Stock Options"],
        deadline: "2024-12-31",
        recruiterId: "test-recruiter-direct-789",
        company: "MongoDB Direct Test Company",
        status: "active",
        postedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
    };

    console.log('📝 Test job data:', JSON.stringify(testJob, null, 2));

    // Step 1: Check jobs before insertion
    try {
        console.log('\n1️⃣ Checking jobs before insertion...');
        const response = await fetch(`${API_BASE_URL}/getAllJobs`);
        if (response.ok) {
            const data = await response.json();
            console.log('📋 Jobs before insertion:', data.result?.length || 0);
        }
    } catch (error) {
        console.log('❌ Failed to check jobs before insertion:', error.message);
    }

    // Step 2: Insert job using the test endpoint
    try {
        console.log('\n2️⃣ Inserting test job...');
        
        const response = await fetch(`${API_BASE_URL}/testInsertJob`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(testJob)
        });
        
        if (response.ok) {
            const data = await response.json();
            console.log('✅ Job inserted successfully:', data);
        } else {
            const errorData = await response.text();
            console.log('❌ Job insertion failed:', response.status, errorData);
        }
    } catch (error) {
        console.log('❌ Job insertion request failed:', error.message);
    }

    // Step 3: Check jobs after insertion
    try {
        console.log('\n3️⃣ Checking jobs after insertion...');
        const response = await fetch(`${API_BASE_URL}/getAllJobs`);
        if (response.ok) {
            const data = await response.json();
            console.log('📋 Jobs after insertion:', data.result?.length || 0);
            
            if (data.result && data.result.length > 0) {
                console.log('📝 Jobs found:');
                data.result.forEach((job, index) => {
                    console.log(`  ${index + 1}. ${job.title} - ${job.company}`);
                    if (job._id) {
                        console.log(`     MongoDB ID: ${job._id}`);
                    }
                });
            }
        }
    } catch (error) {
        console.log('❌ Failed to check jobs after insertion:', error.message);
    }

    console.log('\n🏁 MongoDB job insertion test completed!');
    console.log('\n💡 Results:');
    console.log('- If job count increased: MongoDB integration is working!');
    console.log('- If job count stayed the same: Jobs are not being saved to MongoDB');
    console.log('- Check server console for MongoDB operation logs');
}

// Run the test
testMongoJobInsertion().catch(console.error);
