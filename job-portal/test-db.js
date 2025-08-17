const { MongoClient } = require('mongodb');

async function testMongoDB() {
    const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017';
    const dbName = process.env.MONGO_DB || 'mydb';
    
    console.log('Testing MongoDB connection...');
    console.log('URI:', uri);
    console.log('Database:', dbName);
    
    try {
        const client = new MongoClient(uri);
        await client.connect();
        console.log('✅ MongoDB connected successfully!');
        
        const db = client.db(dbName);
        const collections = await db.listCollections().toArray();
        console.log('Collections:', collections.map(c => c.name));
        
        await client.close();
        console.log('✅ Connection test completed successfully!');
    } catch (error) {
        console.error('❌ MongoDB connection failed:', error.message);
    }
}

testMongoDB();
