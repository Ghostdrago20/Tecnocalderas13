const express = require('express');
const router = express.Router();
const reporteController = require('../controllers/reporteController');

// Listar reportes
router.get('/', reporteController.listarReportes);

// Crear nuevo reporte
router.post('/nuevo', reporteController.crearReporte);

// Ver detalle
router.get('/ver/:id', reporteController.verReporte);

// Cargar formulario de edición
router.get('/editar/:id', reporteController.mostrarFormularioEditar);

// Procesar edición
router.post('/editar/:id', reporteController.actualizarReporte);

// Eliminar reporte
router.get('/eliminar/:id', reporteController.eliminarReporte);

module.exports = router;