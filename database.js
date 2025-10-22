// database.js - Configuración de conexión a Neon Database
import { neon } from '@neondatabase/serverless';

// Obtener la URL de conexión desde las variables de entorno
const DATABASE_URL = import.meta.env.VITE_NEON_DATABASE_URL;

if (!DATABASE_URL) {
    console.error('❌ VITE_NEON_DATABASE_URL no está configurada en el archivo .env');
    throw new Error('Variable de entorno VITE_NEON_DATABASE_URL es requerida');
}

// Crear cliente de Neon
export const sql = neon(DATABASE_URL);

// Función para probar la conexión
export async function testConnection() {
    try {
        const result = await sql`SELECT NOW() as current_time`;
        console.log('✅ Conexión exitosa:', result[0]);
        return { success: true, data: result[0] };
    } catch (error) {
        console.error('❌ Error de conexión:', error);
        return { success: false, error: error.message };
    }
}

// Función para crear tabla de estudiantes
export async function createStudentsTable() {
    try {
        const result = await sql`
            CREATE TABLE IF NOT EXISTS estudiantes (
                id SERIAL PRIMARY KEY,
                nombre VARCHAR(100) NOT NULL,
                edad INTEGER NOT NULL,
                curso VARCHAR(50) NOT NULL,
                fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `;
        console.log('✅ Tabla creada exitosamente');
        return { success: true, message: 'Tabla estudiantes creada exitosamente' };
    } catch (error) {
        console.error('❌ Error creando tabla:', error);
        return { success: false, error: error.message };
    }
}

// Función para insertar un estudiante
export async function insertStudent(nombre, edad, curso) {
    try {
        const result = await sql`
            INSERT INTO estudiantes (nombre, edad, curso)
            VALUES (${nombre}, ${edad}, ${curso})
            RETURNING *
        `;
        console.log('✅ Estudiante insertado:', result[0]);
        return { success: true, data: result[0] };
    } catch (error) {
        console.error('❌ Error insertando estudiante:', error);
        return { success: false, error: error.message };
    }
}

// Función para obtener todos los estudiantes
export async function getAllStudents() {
    try {
        const result = await sql`
            SELECT * FROM estudiantes 
            ORDER BY fecha_creacion DESC
        `;
        console.log('✅ Estudiantes obtenidos:', result);
        return { success: true, data: result };
    } catch (error) {
        console.error('❌ Error obteniendo estudiantes:', error);
        return { success: false, error: error.message };
    }
}

// Función para obtener estadísticas de la tabla
export async function getTableStats() {
    try {
        const result = await sql`
            SELECT 
                COUNT(*) as total_estudiantes,
                AVG(edad) as edad_promedio,
                COUNT(DISTINCT curso) as cursos_unicos
            FROM estudiantes
        `;
        console.log('✅ Estadísticas obtenidas:', result[0]);
        return { success: true, data: result[0] };
    } catch (error) {
        console.error('❌ Error obteniendo estadísticas:', error);
        return { success: false, error: error.message };
    }
}
