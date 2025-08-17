// Script to directly check MongoDB for jobs
const { MongoClient } = require('mongodb');

async function checkMongoJobs() {
    const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';
    const dbName = process.env.MONGO_DB || 'mydb';
    
    console.log('🔍 Checking MongoDB for jobs...');
    console.log('URI:', uri);
    console.log('Database:', dbName);
    
    try {
        const client = new MongoClient(uri);
        await client.connect();
        console.log('✅ MongoDB connected successfully!');
        
        const db = client.db(dbName);
        
        // Check if 'job' collection exists
        const collections = await db.listCollections().toArray();
        console.log('Collections:', collections.map(c => c.name));
        
        if (collections.some(c => c.name === 'job')) {
            console.log('\n📋 Found job collection! Checking for jobs...');
            
            const jobCollection = db.collection('job');
            const jobCount = await jobCollection.countDocuments();
            console.log(`Total jobs in MongoDB: ${jobCount}`);
            
            if (jobCount > 0) {
                console.log('\n📝 Sample jobs from MongoDB:');
                const sampleJobs = await jobCollection.find({}).limit(3).toArray();
                sampleJobs.forEach((job, index) => {
                    console.log(`\nJob ${index + 1}:`);
                    console.log(`  ID: ${job._id}`);
                    console.log(`  Title: ${job.title}`);
                    console.log(`  Company: ${job.company}`);
                    console.log(`  Status: ${job.status}`);
                    console.log(`  Posted: ${job.postedAt}`);
                });
            }
        } else {
            console.log('\n❌ No job collection found in MongoDB');
            
            // Check if there are any collections with similar names
            const similarCollections = collections.filter(c => c.name.includes('job') || c.name.includes('Job'));
            if (similarCollections.length > 0) {
                console.log('Similar collections found:', similarCollections.map(c => c.name));
            }
        }
        
        await client.close();
        console.log('\n✅ MongoDB check completed!');
        
    } catch (error) {
        console.error('❌ MongoDB check failed:', error.message);
    }
}

checkMongoJobs().catch(console.error);
