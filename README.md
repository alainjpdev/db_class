# Ejemplo de Conexión Neon Database al Frontend

Este proyecto demuestra cómo conectar una base de datos Neon directamente al frontend para fines de enseñanza.

## ⚠️ Importante para Seguridad

**NOTA**: Conectar directamente el frontend a la base de datos puede exponer credenciales. Este ejemplo es solo para fines educativos. En producción, siempre usa un backend/API intermedio.

## Configuración Inicial

### 1. Crear cuenta en Neon
- Ve a [neon.tech](https://neon.tech)
- Crea una cuenta gratuita
- Crea un nuevo proyecto

### 2. Obtener la cadena de conexión
- En el dashboard de Neon, ve a "Connection Details"
- Copia la cadena de conexión (algo como: `postgresql://user:password@host/database`)

### 3. Configurar variables de entorno
Crea un archivo `.env` en la raíz del proyecto:

```env
VITE_NEON_DATABASE_URL=tu_cadena_de_conexion_aqui
```

### 4. Instalar dependencias
```bash
npm install
```

### 5. Ejecutar el proyecto
```bash
npm run dev
```

## Estructura del Proyecto

- `index.html` - Página principal
- `main.js` - Lógica principal de la aplicación
- `database.js` - Configuración de conexión a Neon
- `style.css` - Estilos básicos

## Funcionalidades

- ✅ Conexión directa a Neon Database
- ✅ Crear tabla de ejemplo
- ✅ Insertar datos
- ✅ Consultar datos
- ✅ Interfaz simple para demostración

## Uso en Clase

Este ejemplo es perfecto para enseñar:
- Conceptos de bases de datos
- Conexiones frontend-backend
- Manejo de datos en tiempo real
- Buenas prácticas de seguridad
