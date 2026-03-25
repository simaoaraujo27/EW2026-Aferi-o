const { MongoClient } = require('mongodb');
const fs = require('fs');

async function main() {
    const uri = "mongodb://127.0.0.1:27017";
    const client = new MongoClient(uri);

    try {
        await client.connect();
        const database = client.db('autoRepair');
        const collection = database.collection('repairs');

        const data = JSON.parse(fs.readFileSync('reparacoes_clean.json', 'utf8'));
        
        // Remove existing data if any
        await collection.deleteMany({});
        
        const result = await collection.insertMany(data);
        console.log(`${result.insertedCount} documents were inserted.`);
    } finally {
        await client.close();
    }
}

main().catch(console.error);
