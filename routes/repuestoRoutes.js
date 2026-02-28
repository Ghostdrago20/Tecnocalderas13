const express = require('express');
const router = express.Router();
const Repuesto = require('../models/Repuesto');

// R: LEER todos los repuestos
router.get('/', async (req, res) => {
    try {
        const repuestos = await Repuesto.find();
        res.render('repuestos', { repuestos });
    } catch (err) {
        res.status(500).send("Error al obtener repuestos");
    }
});

// C: CREAR nuevo repuesto
router.post('/nuevo', async (req, res) => {
    try {
        await Repuesto.create(req.body);
        res.redirect('/repuestos');
    } catch (err) {
        res.status(500).send("Error al guardar el repuesto");
    }
});

// D: BORRAR repuesto
router.get('/eliminar/:id', async (req, res) => {
    try {
        await Repuesto.findByIdAndDelete(req.params.id);
        res.redirect('/repuestos');
    } catch (err) {
        res.status(500).send("Error al eliminar");
    }
});

// Ver detalle de repuesto
router.get('/ver/:id', async (req, res) => {
    try {
        const repuesto = await Repuesto.findById(req.params.id);
        res.render('repuesto-detalle', { repuesto });
    } catch (err) {
        res.status(500).send("Error al obtener detalles");
    }
});

// Cargar formulario de edición
router.get('/editar/:id', async (req, res) => {
    try {
        const repuesto = await Repuesto.findById(req.params.id);
        res.render('repuesto-editar', { repuesto });
    } catch (err) {
        res.status(500).send("Error al cargar formulario");
    }
});

// Procesar edición
router.post('/editar/:id', async (req, res) => {
    try {
        await Repuesto.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/repuestos');
    } catch (err) {
        res.status(500).send("Error al actualizar");
    }
});

module.exports = router;