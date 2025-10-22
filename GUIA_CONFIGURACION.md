# Guía de Configuración Paso a Paso

## 🚀 Configuración Inicial

### 1. Crear cuenta en Neon Database
1. Ve a [neon.tech](https://neon.tech)
2. Haz clic en "Sign Up" y crea una cuenta gratuita
3. Verifica tu email si es necesario

### 2. Crear un nuevo proyecto
1. En el dashboard de Neon, haz clic en "New Project"
2. Elige un nombre para tu proyecto (ej: "mi-proyecto-educativo")
3. Selecciona una región cercana a tu ubicación
4. Haz clic en "Create Project"

### 3. Obtener la cadena de conexión
1. En tu proyecto, ve a la sección "Connection Details"
2. Copia la cadena de conexión que aparece (algo como):
   ```
   postgresql://usuario:password@host.neon.tech/database?sslmode=require
   ```

### 4. Configurar el proyecto local
1. Copia el archivo `env.example` y renómbralo a `.env`
2. Pega tu cadena de conexión en el archivo `.env`:
   ```env
   VITE_NEON_DATABASE_URL=tu_cadena_de_conexion_aqui
   ```

### 5. Instalar dependencias
```bash
npm install
```

### 6. Ejecutar el proyecto
```bash
npm run dev
```

## 📚 Uso en Clase

### Conceptos que puedes enseñar:

1. **Conexión a Base de Datos**
   - ¿Qué es una cadena de conexión?
   - Variables de entorno y seguridad
   - Cliente de base de datos

2. **Operaciones CRUD**
   - CREATE: Crear tablas
   - INSERT: Insertar datos
   - SELECT: Consultar datos
   - UPDATE/DELETE: (se pueden agregar)

3. **SQL Básico**
   - Estructura de tablas
   - Tipos de datos
   - Consultas simples

4. **Frontend-Backend**
   - Comunicación directa (educativo)
   - Buenas prácticas de seguridad
   - Manejo de errores

### Actividades sugeridas:

1. **Demostración básica**
   - Mostrar la conexión
   - Crear la tabla
   - Insertar algunos estudiantes
   - Consultar los datos

2. **Ejercicios prácticos**
   - Modificar la estructura de la tabla
   - Agregar más campos
   - Crear consultas más complejas

3. **Discusión de seguridad**
   - ¿Por qué no es buena práctica conectar directamente?
   - ¿Qué alternativas existen?
   - ¿Cómo proteger las credenciales?

## 🔧 Personalización

### Agregar más campos a la tabla:
```sql
ALTER TABLE estudiantes 
ADD COLUMN email VARCHAR(100),
ADD COLUMN telefono VARCHAR(20);
```

### Crear consultas más complejas:
```sql
-- Estudiantes por curso
SELECT curso, COUNT(*) as cantidad 
FROM estudiantes 
GROUP BY curso;

-- Estudiantes mayores de edad
SELECT * FROM estudiantes 
WHERE edad >= 18;
```

### Agregar validaciones en el frontend:
- Validar formato de email
- Verificar que la edad sea un número
- Mostrar mensajes de error más específicos

## ⚠️ Consideraciones de Seguridad

### Para fines educativos (este ejemplo):
- ✅ Perfecto para demostrar conceptos
- ✅ Fácil de entender y seguir
- ✅ Interfaz visual atractiva

### Para producción (NO usar este enfoque):
- ❌ Credenciales expuestas en el frontend
- ❌ Sin control de acceso
- ❌ Vulnerable a ataques
- ❌ Sin validación de datos

### Alternativas para producción:
- Backend con API REST
- Autenticación y autorización
- Validación de datos
- Rate limiting
- HTTPS obligatorio

## 🎯 Objetivos de Aprendizaje

Al final de esta lección, los estudiantes deberían entender:

1. **Conceptos técnicos:**
   - Cómo funciona una conexión a base de datos
   - Estructura básica de SQL
   - Manejo de datos en tiempo real

2. **Buenas prácticas:**
   - Uso de variables de entorno
   - Manejo de errores
   - Validación de datos

3. **Arquitectura:**
   - Diferencia entre frontend y backend
   - Cuándo usar cada enfoque
   - Consideraciones de seguridad

## 📞 Soporte

Si tienes problemas:
1. Verifica que la cadena de conexión sea correcta
2. Asegúrate de que el proyecto de Neon esté activo
3. Revisa la consola del navegador para errores
4. Consulta la documentación de Neon: [docs.neon.tech](https://docs.neon.tech)
