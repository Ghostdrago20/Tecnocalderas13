const express = require('express');
const router = express.Router();
const servicioController = require('../controllers/servicioController');

// Listar servicios
router.get('/', servicioController.listarServicios);

// Crear nuevo servicio
router.post('/nuevo', servicioController.crearServicio);

// Ver detalle
router.get('/ver/:id', servicioController.verServicio);

// Cargar formulario de edición
router.get('/editar/:id', servicioController.mostrarFormularioEditar);

// Procesar edición
router.post('/editar/:id', servicioController.actualizarServicio);

// Eliminar servicio
router.get('/eliminar/:id', servicioController.eliminarServicio);

module.exports = router;