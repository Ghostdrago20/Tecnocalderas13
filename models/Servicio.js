const mongoose = require('mongoose');

const ServicioSchema = new mongoose.Schema({
    cliente: { type: String, required: true },
    tipoCaldera: { type: String, required: true },
    fecha: { type: Date, default: Date.now },
    estado: { type: String, enum: ['Pendiente', 'En Proceso', 'Completado'], default: 'Pendiente' }
});

module.exports = mongoose.model('Servicio', ServicioSchema, 'servicios');