const express = require('express');
const router = express.Router();
const Cliente = require('../models/Cliente');

// Leer todos los clientes
router.get('/', async (req, res) => {
    try {
        const clientes = await Cliente.find();
        res.render('clientes', { clientes });
    } catch (err) {
        res.status(500).send("Error al obtener clientes");
    }
});

// Crear nuevo cliente
router.post('/nuevo', async (req, res) => {
    try {
        await Cliente.create(req.body);
        res.redirect('/clientes');
    } catch (err) {
        res.status(500).send("Error al guardar");
    }
});

// Eliminar cliente
router.get('/eliminar/:id', async (req, res) => {
    try {
        await Cliente.findByIdAndDelete(req.params.id);
        res.redirect('/clientes');
    } catch (err) {
        res.status(500).send("Error al eliminar");
    }
});

// Ver detalle de cliente
router.get('/ver/:id', async (req, res) => {
    try {
        const cliente = await Cliente.findById(req.params.id);
        res.render('cliente-detalle', { cliente });
    } catch (err) {
        res.status(500).send("Error al obtener detalles");
    }
});

// Cargar formulario de edición
router.get('/editar/:id', async (req, res) => {
    try {
        const cliente = await Cliente.findById(req.params.id);
        res.render('cliente-editar', { cliente });
    } catch (err) {
        res.status(500).send("Error al cargar formulario");
    }
});

// Procesar edición
router.post('/editar/:id', async (req, res) => {
    try {
        await Cliente.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/clientes');
    } catch (err) {
        res.status(500).send("Error al actualizar");
    }
});

module.exports = router;