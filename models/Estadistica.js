const mongoose = require('mongoose');
const estadisticaSchema = new mongoose.Schema({
    mes: String, ventas: Number, serviciosRealizados: Number, metaAlcanzada: Boolean
});
module.exports = mongoose.model('Estadistica', estadisticaSchema);