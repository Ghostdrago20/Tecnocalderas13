const mongoose = require('mongoose');

const RepuestoSchema = new mongoose.Schema({
    nombrePieza: { type: String, required: true },
    codigo: { type: String, required: true, unique: true },
    stock: { type: Number, default: 0 },
    precio: { type: Number, required: true }
});

module.exports = mongoose.model('Repuesto', RepuestoSchema);