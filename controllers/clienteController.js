const Cliente = require('../models/Cliente');

// 1. LEER (READ) y Consulta Sencilla
exports.listarClientes = async (req, res) => {
    const clientes = await Cliente.find();
    res.render('clientes', { clientes });
};

// 2. CREAR (CREATE)
exports.crearCliente = async (req, res) => {
    const nuevoCliente = new Cliente(req.body);
    await nuevoCliente.save();
    res.redirect('/clientes');
};

// 3. ACTUALIZAR (UPDATE)
exports.actualizarCliente = async (req, res) => {
    await Cliente.findByIdAndUpdate(req.params.id, req.body);
    res.redirect('/clientes');
};

// 4. BORRAR (DELETE)
exports.eliminarCliente = async (req, res) => {
    await Cliente.findByIdAndDelete(req.params.id);
    res.redirect('/clientes');
};