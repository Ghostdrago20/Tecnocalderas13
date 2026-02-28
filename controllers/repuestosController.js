// controllers/repuestosController.js
const Repuesto = require('../models/Repuesto');

// LEER (Consulta sencilla)
exports.getRepuestos = async (req, res) => {
    const repuestos = await Repuesto.find();
    res.render('repuestos', { repuestos });
};

// CREAR
exports.createRepuesto = async (req, res) => {
    const nuevoRepuesto = new Repuesto(req.body);
    await nuevoRepuesto.save();
    res.redirect('/repuestos');
};