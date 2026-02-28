const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
require('dotenv').config();

const app = express();

// 1. IMPORTACIÓN DE MODELOS (5 Colecciones)
const Cliente = require('./models/Cliente');
const Repuesto = require('./models/Repuesto');
const Servicio = require('./models/Servicio');
const Garantia = require('./models/Garantia');
const Reporte = require('./models/Reporte'); // Quinta Colección

// 2. CONEXIÓN A MONGODB
const mongoURI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/tecnocalderas13';

mongoose.connect(mongoURI)
    .then(() => {
        console.log('✅ MongoDB Conectado: Tecnocalderas 13');
        console.log('📡 URI:', mongoURI.replace(/\/\/.*@/, "//<REDACTED>@")); // Hide credentials if any
        console.log('📂 Base de Datos actual:', mongoose.connection.name);
        console.log('🏠 Host:', mongoose.connection.host);
    })
    .catch(err => console.log('⚠️ Alerta: MongoDB no disponible. Usando datos temporales.', err));

// 3. CONFIGURACIONES DE EXPRESS Y ARCHIVOS ESTÁTICOS
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Acceso a carpetas públicas (Bootstrap, Logo y Video)
app.use(express.static(path.join(__dirname, 'public')));
app.use('/css', express.static(path.join(__dirname, 'public/css')));
app.use('/img', express.static(path.join(__dirname, 'public/img')));
app.use('/video', express.static(path.join(__dirname, 'public/video')));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

// 4. REGISTRO DE RUTAS (Módulos CRUD)
const clienteRoutes = require('./routes/clienteRoutes');
const repuestoRoutes = require('./routes/repuestoRoutes');
const servicioRoutes = require('./routes/servicioRoutes');
const garantiaRoutes = require('./routes/garantiaRoutes');
const reporteRoutes = require('./routes/reporteRoutes'); // Quinta Ruta

app.use('/clientes', clienteRoutes);
app.use('/repuestos', repuestoRoutes);
app.use('/servicios', servicioRoutes);
app.use('/garantias', garantiaRoutes);
app.use('/reportes', reporteRoutes);

// 5. RUTA PRINCIPAL: PANEL DE ANÁLISIS ESTADÍSTICO
app.get('/', async (req, res) => {
    try {
        // Ejecución en paralelo de todas las consultas de la DB
        const [totalClientes, totalRepuestos, totalServicios, totalGarantias, alertaStock, totalReportes] = await Promise.all([
            Cliente.countDocuments(),
            Repuesto.countDocuments(),
            Servicio.countDocuments(),
            Garantia.countDocuments({ estado: 'Vigente' }),
            Repuesto.countDocuments({ stock: { $lt: 5 } }),
            Reporte.countDocuments()
        ]);

        const stats = {
            clientesTotales: totalClientes || 0,
            serviciosMes: totalServicios || 0,
            repuestosStock: totalRepuestos || 0,
            alertasInventario: alertaStock || 0,
            garantiasActivas: totalGarantias || 0,
            reportesGenerados: totalReportes || 0
        };

        res.render('dashboard', { stats });
    } catch (error) {
        console.error("Error en Dashboard:", error);
        const statsError = {
            clientesTotales: 0, serviciosMes: 0, repuestosStock: 0,
            alertasInventario: 0, garantiasActivas: 0
        };
        res.render('dashboard', { stats: statsError });
    }
});

// 6. LANZAMIENTO DEL SERVIDOR
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`\n==============================================`);
    console.log(`🚀 TECNOCALDERAS 13 - SISTEMA COMPLETO`);
    console.log(`🔗 URL: http://localhost:${PORT}`);
    console.log(`📦 Colecciones: Clientes, Repuestos, Servicios,`);
    console.log(`                Garantías y Reportes.`);
    console.log(`==============================================\n`);
});