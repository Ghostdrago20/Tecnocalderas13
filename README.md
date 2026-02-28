🏭 Tecnocalderas 13 - Sistema de Gestión Industrial
Este es un sistema de gestión y análisis para Tecnocalderas 13, C.A., diseñado para el control de clientes, inventario de repuestos, servicios técnicos y garantías.

🚀 Requisitos Previos
Antes de inicializar la aplicación, asegúrate de tener instalado:

Node.js (Versión 18 o superior)

MongoDB Community Server (Versión 7.0 u 8.0)

Git (Opcional)

🛠️ Configuración e Instalación
1. Clonar o descargar el proyecto
Si tienes la carpeta localmente, abre una terminal (CMD o PowerShell) dentro de la carpeta del proyecto.

2. Instalar dependencias
Ejecuta el siguiente comando para instalar Express, Mongoose, EJS y demás librerías:

Bash
npm install

3. Configurar la Base de Datos (MongoDB)
Debido a configuraciones de permisos en Windows, sigue estos pasos para asegurar la conexión:

Crea la carpeta de datos en tu disco C: C:\data\db.

Asegúrate de que el servicio MongoDB Server esté en ejecución.

Abre services.msc.

Busca MongoDB Server.

Haz clic derecho -> Propiedades -> Iniciar sesión -> Seleccionar "Cuenta de sistema local".

Haz clic en Iniciar.

4. Variables de Entorno
El sistema busca la base de datos en mongodb://127.0.0.1:27017/tecnocalderas13. Asegúrate de que tu app.js apunte a esta dirección.

🚦 Ejecución de la Aplicación
Para iniciar el servidor, ejecuta:

Bash
npm start
O si usas nodemon para desarrollo:

Bash
npx nodemon app.js
Luego, abre tu navegador en: http://localhost:3000

📁 Estructura del Proyecto
app.js: Punto de entrada de la aplicación.

models/: Esquemas de datos (Clientes, Repuestos, etc.).

routes/: Definición de rutas y lógica de endpoints.

views/: Plantillas HTML/EJS (Dashboard, Clientes, etc.).

public/: Archivos estáticos (CSS, Imágenes, Videos).

🛠️ Solución de Problemas Comunes
Error 1067 en MongoDB: Elimina el archivo mongod.lock en la carpeta data de MongoDB y reinicia el servicio como "Sistema Local".

Error de Timeout (Buffering): Verifica que el servicio de MongoDB esté en estado "En ejecución" antes de iniciar Node.js.

✅ Checklist Final antes de entregar:
[ ] ¿El video se ve a la derecha en el Dashboard?

[ ] ¿El menú lateral tiene el degradado y los iconos de FontAwesome?

[ ] ¿El footer aparece al final de todas las páginas?

[ ] ¿MongoDB está conectado y no muestra errores de "Buffering"?# Tecnocalderas13
