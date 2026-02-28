const mongoose = require('mongoose');
require('dotenv').config();

const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/tecnocalderas13';

async function deepCheck() {
    try {
        console.log('Connecting to:', mongoURI);
        const conn = await mongoose.connect(mongoURI);
        console.log('✅ Connected');

        // List all databases
        const admin = new mongoose.mongo.Admin(mongoose.connection.db);
        const dbs = await admin.listDatabases();
        console.log('Databases on this server:', JSON.stringify(dbs.databases.map(db => db.name), null, 2));

        for (const dbInfo of dbs.databases) {
            if (['admin', 'local', 'config'].includes(dbInfo.name)) continue;

            console.log(`\n--- Inspecting Database: ${dbInfo.name} ---`);
            const db = conn.connection.useDb(dbInfo.name).db;
            const collections = await db.listCollections().toArray();
            console.log(`Collections in ${dbInfo.name}:`, collections.map(c => c.name));

            for (const col of collections) {
                const count = await db.collection(col.name).countDocuments();
                console.log(`  - ${col.name}: ${count} documents`);
                if (col.name === 'servicios' || col.name === 'Servicios') {
                    const last = await db.collection(col.name).find().sort({ _id: -1 }).limit(1).toArray();
                    console.log(`    Last record in ${col.name}:`, JSON.stringify(last, null, 2));
                }
            }
        }

        await mongoose.disconnect();
    } catch (err) {
        console.error('❌ Error details:', err);
    }
}

deepCheck();
