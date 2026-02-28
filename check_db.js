const mongoose = require('mongoose');
require('dotenv').config();

const Servicio = require('./models/Servicio');

const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/tecnocalderas13';

async function check() {
    try {
        console.log('Connecting to:', mongoURI);
        await mongoose.connect(mongoURI);
        console.log('✅ Connected to MongoDB');

        const count = await Servicio.countDocuments();
        console.log(`Total services in DB: ${count}`);

        const services = await Servicio.find().limit(5);
        if (services.length > 0) {
            console.log('First 5 services:', JSON.stringify(services, null, 2));
        } else {
            console.log('No services found in the "servicios" collection.');
        }

        const collections = await mongoose.connection.db.listCollections().toArray();
        console.log('Collections in database:', collections.map(c => c.name));

        // Let's also check if there's any collection with a similar name
        const allData = await mongoose.connection.db.collection('servicios').find({}).limit(5).toArray();
        console.log('Direct query to "servicios" collection count:', allData.length);

        await mongoose.disconnect();
    } catch (err) {
        console.error('❌ Error details:', err);
    }
}

check();
