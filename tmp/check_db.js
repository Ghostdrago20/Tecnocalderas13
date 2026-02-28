const mongoose = require('mongoose');
require('dotenv').config();

const Servicio = require('./models/Servicio');

const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/tecnocalderas13';

async function check() {
    try {
        await mongoose.connect(mongoURI);
        console.log('Connected to MongoDB');

        const count = await Servicio.countDocuments();
        console.log(`Total services in DB: ${count}`);

        const services = await Servicio.find().limit(5);
        console.log('First 5 services:', JSON.stringify(services, null, 2));

        const collections = await mongoose.connection.db.listCollections().toArray();
        console.log('Collections in database:', collections.map(c => c.name));

        await mongoose.disconnect();
    } catch (err) {
        console.error('Error:', err);
    }
}

check();
