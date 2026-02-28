const mongoose = require('mongoose');

const ReporteSchema = new mongoose.Schema({
    mes: { type: String, required: true }, // Ej: "Enero 2026"
    serviciosRealizados: { type: Number, default: 0 },
    ingresosEstimados: { type: Number, default: 0 },
    tecnicoEncargado: { type: String, required: true }
});

module.exports = mongoose.model('Reporte', ReporteSchema);