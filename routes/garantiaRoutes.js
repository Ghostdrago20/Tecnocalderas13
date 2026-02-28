const express = require('express');
const router = express.Router();
const Garantia = require('../models/Garantia');

// R: LEER todas las garantías
router.get('/', async (req, res) => {
    try {
        const garantias = await Garantia.find();
        res.render('garantias', { garantias });
    } catch (err) {
        res.status(500).send("Error al obtener garantías");
    }
});

// C: CREAR nueva garantía
router.post('/nuevo', async (req, res) => {
    try {
        await Garantia.create(req.body);
        res.redirect('/garantias');
    } catch (err) {
        res.status(500).send("Error al registrar garantía");
    }
});

// D: BORRAR garantía
router.get('/eliminar/:id', async (req, res) => {
    try {
        await Garantia.findByIdAndDelete(req.params.id);
        res.redirect('/garantias');
    } catch (err) {
        res.status(500).send("Error al eliminar");
    }
});

// Ver detalle
router.get('/ver/:id', async (req, res) => {
    try {
        const garantia = await Garantia.findById(req.params.id);
        res.render('garantia-detalle', { garantia });
    } catch (err) {
        res.status(500).send("Error al obtener detalles");
    }
});

// Cargar formulario de edición
router.get('/editar/:id', async (req, res) => {
    try {
        const garantia = await Garantia.findById(req.params.id);
        res.render('garantia-editar', { garantia });
    } catch (err) {
        res.status(500).send("Error al cargar formulario");
    }
});

// Procesar edición
router.post('/editar/:id', async (req, res) => {
    try {
        await Garantia.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/garantias');
    } catch (err) {
        res.status(500).send("Error al actualizar");
    }
});

module.exports = router;