================================================

Este documento contiene las instrucciones para poner en marcha el sistema
de catálogo de productos (Backend .NET + Frontend React).

REQUISITOS PREVIOS
------------------
* .NET 8.0 SDK
* Node.js (v14 o superior)
* SQLite (Gestionado por Entity Framework)

PASOS PARA LA EJECUCIÓN
-----------------------

1. CONFIGURACIÓN DEL BACKEND (.NET)
   - Abra una terminal y navegue a: backend/backend
   - Ejecute: dotnet restore
   - Inicie el servidor con: dotnet run

   NOTA CRÍTICA: Observe la consola. Verifique la URL en la que el 
   servidor está escuchando (ejemplo: http://localhost:5158).

2. VINCULACIÓN DEL FRONTEND CON EL BACKEND
   Antes de iniciar el frontend, debe configurar la URL de la API:
   - Abra el archivo: \\frontend\\src\\services\\api.js
   - Localice la siguiente línea y ajuste el puerto según la salida 
     de 'dotnet run':

     const API_BASE_URL = 'http://localhost:5158/api'; 

3. CONFIGURACIÓN DEL FRONTEND (REACT)
   - Abra una NUEVA terminal y navegue a: frontend/
   - Ejecute: npm install
   - Inicie la aplicación con: npm start

ACCESO AL SISTEMA
-----------------
* Interfaz de Usuario: http://localhost:3000
* Documentación API (Swagger): http://localhost:[PUERTO]/swagger

================================================