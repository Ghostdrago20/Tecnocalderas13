const Reporte = require('../models/Reporte');

// Listar todos los reportes
exports.listarReportes = async (req, res) => {
    try {
        const reportes = await Reporte.find();
        res.render('reportes', { reportes });
    } catch (err) {
        console.error("Error al obtener reportes:", err);
        res.status(500).send("Error al obtener reportes");
    }
};

// Crear nuevo reporte
exports.crearReporte = async (req, res) => {
    try {
        await Reporte.create(req.body);
        res.redirect('/reportes');
    } catch (err) {
        console.error("Error al crear reporte:", err);
        res.status(500).send("Error al registrar reporte");
    }
};

// Ver detalle de reporte
exports.verReporte = async (req, res) => {
    try {
        const reporte = await Reporte.findById(req.params.id);
        res.render('reporte-detalle', { reporte });
    } catch (err) {
        console.error("Error al obtener detalle de reporte:", err);
        res.status(500).send("Error al obtener detalles");
    }
};

// Cargar formulario de edición
exports.mostrarFormularioEditar = async (req, res) => {
    try {
        const reporte = await Reporte.findById(req.params.id);
        res.render('reporte-editar', { reporte });
    } catch (err) {
        console.error("Error al cargar formulario de reporte:", err);
        res.status(500).send("Error al cargar formulario");
    }
};

// Procesar edición de reporte
exports.actualizarReporte = async (req, res) => {
    try {
        await Reporte.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/reportes');
    } catch (err) {
        console.error("Error al actualizar reporte:", err);
        res.status(500).send("Error al actualizar");
    }
};

// Eliminar reporte
exports.eliminarReporte = async (req, res) => {
    try {
        await Reporte.findByIdAndDelete(req.params.id);
        res.redirect('/reportes');
    } catch (err) {
        console.error("Error al eliminar reporte:", err);
        res.status(500).send("Error al eliminar");
    }
};
