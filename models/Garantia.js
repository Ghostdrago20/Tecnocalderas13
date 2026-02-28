const mongoose = require('mongoose');

const GarantiaSchema = new mongoose.Schema({
    clienteNombre: { type: String, required: true },
    codigoProducto: { type: String, required: true },
    fechaInicio: { type: Date, default: Date.now },
    duracionMeses: { type: Number, required: true },
    estado: { type: String, enum: ['Vigente', 'Vencida'], default: 'Vigente' }
});

module.exports = mongoose.model('Garantia', GarantiaSchema);