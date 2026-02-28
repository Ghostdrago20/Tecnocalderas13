const mongoose = require('mongoose');

const ClienteSchema = new mongoose.Schema({
    nombre: { type: String, required: true },
    nit: { type: String, required: true },
    telefono: String,
    direccion: String
});

module.exports = mongoose.model('Cliente', ClienteSchema);