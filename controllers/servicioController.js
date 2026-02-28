const Servicio = require('../models/Servicio');

// Listar todos los servicios
exports.listarServicios = async (req, res) => {
    try {
        const servicios = await Servicio.find();
        console.log(`[ServicioController] Obtenidos ${servicios.length} servicios`);
        res.render('servicios', { servicios });
    } catch (err) {
        console.error("Error al obtener servicios:", err);
        res.status(500).send("Error al obtener servicios");
    }
};

// Crear nuevo servicio
exports.crearServicio = async (req, res) => {
    try {
        console.log("[ServicioController] Datos recibidos:", req.body);
        const nuevoServicio = await Servicio.create(req.body);
        console.log("[ServicioController] Guardado en col:", nuevoServicio.constructor.collection.name);
        console.log("[ServicioController] Guardado en db:", nuevoServicio.constructor.db.name);
        res.redirect('/servicios');
    } catch (err) {
        console.error("Error al crear servicio:", err);
        res.status(500).send("Error al guardar el servicio: " + err.message);
    }
};

// Ver detalle de servicio
exports.verServicio = async (req, res) => {
    try {
        const servicio = await Servicio.findById(req.params.id);
        res.render('servicio-detalle', { servicio });
    } catch (err) {
        console.error("Error al obtener detalle de servicio:", err);
        res.status(500).send("Error al obtener detalles");
    }
};

// Cargar formulario de edición
exports.mostrarFormularioEditar = async (req, res) => {
    try {
        const servicio = await Servicio.findById(req.params.id);
        res.render('servicio-editar', { servicio });
    } catch (err) {
        console.error("Error al cargar formulario de servicio:", err);
        res.status(500).send("Error al cargar formulario");
    }
};

// Procesar edición de servicio
exports.actualizarServicio = async (req, res) => {
    try {
        await Servicio.findByIdAndUpdate(req.params.id, req.body);
        res.redirect('/servicios');
    } catch (err) {
        console.error("Error al actualizar servicio:", err);
        res.status(500).send("Error al actualizar");
    }
};

// Eliminar servicio
exports.eliminarServicio = async (req, res) => {
    try {
        await Servicio.findByIdAndDelete(req.params.id);
        res.redirect('/servicios');
    } catch (err) {
        console.error("Error al eliminar servicio:", err);
        res.status(500).send("Error al eliminar");
    }
};
