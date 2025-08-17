// Test script for complete flow: user creation, auth, and job insertion
const API_BASE_URL = 'http://localhost:8080/auth/api';

async function testCompleteFlow() {
    console.log('🧪 Testing Complete Flow: User Creation → Auth → Job Insertion...\n');

    // Step 1: Check current state
    try {
        console.log('1️⃣ Checking current jobs...');
        const response = await fetch(`${API_BASE_URL}/getAllJobs`);
        if (response.ok) {
            const data = await response.json();
            console.log('📋 Current jobs in MongoDB:', data.result?.length || 0);
        }
    } catch (error) {
        console.log('❌ Failed to check jobs:', error.message);
    }

    // Step 2: Try to create a test user (this will likely fail due to missing auth)
    try {
        console.log('\n2️⃣ Attempting to create test user...');
        const testUser = {
            email: "test@mongodb.com",
            password: "testpassword123",
            role: "recruiter",
            name: "Test Recruiter"
        };
        
        const response = await fetch(`${API_BASE_URL}/register`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(testUser)
        });
        
        if (response.ok) {
            const data = await response.json();
            console.log('✅ User created successfully:', data);
        } else {
            const errorData = await response.text();
            console.log('❌ User creation failed:', response.status, errorData);
        }
    } catch (error) {
        console.log('❌ User creation request failed:', error.message);
    }

    // Step 3: Try to login with the test user
    try {
        console.log('\n3️⃣ Attempting to login...');
        const loginData = {
            email: "test@mongodb.com",
            password: "testpassword123"
        };
        
        const response = await fetch(`${API_BASE_URL}/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(loginData)
        });
        
        if (response.ok) {
            const data = await response.json();
            console.log('✅ Login successful:', data);
            
            // Extract token from response headers
            const token = response.headers.get('X-AUTH-TOKEN');
            if (token) {
                console.log('🎫 JWT Token received:', token.substring(0, 20) + '...');
                
                // Step 4: Try to insert a job with the valid token
                console.log('\n4️⃣ Attempting to insert job with valid token...');
                const testJob = {
                    title: "MongoDB Integration Test Job",
                    description: "This job is being inserted to test MongoDB integration with proper authentication",
                    requirements: ["JavaScript", "React", "Node.js", "MongoDB"],
                    location: "Remote",
                    type: "full-time",
                    salary: {
                        min: "700000",
                        max: "1000000",
                        currency: "INR"
                    },
                    experience: "3-5 years",
                    skills: ["JavaScript", "React", "Node.js", "MongoDB", "Express"],
                    benefits: ["Health Insurance", "Remote Work", "Learning Budget"],
                    deadline: "2024-12-31",
                    recruiterId: "test-recruiter-mongo-456",
                    company: "MongoDB Test Company",
                    status: "active",
                    postedAt: new Date().toISOString(),
                    updatedAt: new Date().toISOString()
                };
                
                const jobResponse = await fetch(`${API_BASE_URL}/insertJob`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}`
                    },
                    body: JSON.stringify(testJob)
                });
                
                if (jobResponse.ok) {
                    const jobData = await jobResponse.json();
                    console.log('✅ Job inserted successfully:', jobData);
                } else {
                    const errorData = await jobResponse.text();
                    console.log('❌ Job insertion failed:', jobResponse.status, errorData);
                }
            } else {
                console.log('❌ No JWT token received in response');
            }
        } else {
            const errorData = await response.text();
            console.log('❌ Login failed:', response.status, errorData);
        }
    } catch (error) {
        console.log('❌ Login request failed:', error.message);
    }

    // Step 5: Check jobs after all attempts
    try {
        console.log('\n5️⃣ Checking jobs after all attempts...');
        const response = await fetch(`${API_BASE_URL}/getAllJobs`);
        if (response.ok) {
            const data = await response.json();
            console.log('📋 Final job count in MongoDB:', data.result?.length || 0);
            
            if (data.result && data.result.length > 0) {
                console.log('📝 Jobs found:');
                data.result.forEach((job, index) => {
                    console.log(`  ${index + 1}. ${job.title} - ${job.company}`);
                });
            }
        }
    } catch (error) {
        console.log('❌ Failed to check final jobs:', error.message);
    }

    console.log('\n🏁 Complete flow test finished!');
    console.log('\n💡 Analysis:');
    console.log('- If jobs count increased: MongoDB integration is working!');
    console.log('- If jobs count stayed 0: Jobs are not being saved to MongoDB');
    console.log('- Check server logs for MongoDB connection details');
}

// Run the test
testCompleteFlow().catch(console.error);
