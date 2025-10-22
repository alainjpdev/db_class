// main.js - Lógica principal de la aplicación
import { 
    testConnection, 
    createStudentsTable, 
    insertStudent, 
    getAllStudents, 
    getTableStats 
} from './database.js';

// Elementos del DOM
const statusElement = document.getElementById('status');
const testConnectionBtn = document.getElementById('testConnection');
const createTableBtn = document.getElementById('createTable');
const insertForm = document.getElementById('insertForm');
const getStudentsBtn = document.getElementById('getStudents');
const clearResultsBtn = document.getElementById('clearResults');
const resultsContainer = document.getElementById('results');
const logsContainer = document.getElementById('logs');

// Estado de la aplicación
let isConnected = false;

// Función para mostrar logs
function addLog(message, type = 'info') {
    const logElement = document.createElement('div');
    logElement.className = `log log-${type}`;
    logElement.innerHTML = `
        <span class="timestamp">${new Date().toLocaleTimeString()}</span>
        <span class="message">${message}</span>
    `;
    logsContainer.insertBefore(logElement, logsContainer.firstChild);
    
    // Mantener solo los últimos 10 logs
    while (logsContainer.children.length > 10) {
        logsContainer.removeChild(logsContainer.lastChild);
    }
}

// Función para actualizar el estado de conexión
function updateConnectionStatus(connected) {
    isConnected = connected;
    statusElement.textContent = connected ? 'Conectado' : 'Desconectado';
    statusElement.className = `status-indicator ${connected ? 'connected' : 'disconnected'}`;
    
    // Habilitar/deshabilitar botones según el estado
    createTableBtn.disabled = !connected;
    insertForm.querySelector('button').disabled = !connected;
    getStudentsBtn.disabled = !connected;
}

// Función para mostrar resultados
function displayResults(data, title = 'Resultados') {
    resultsContainer.innerHTML = `
        <h3>${title}</h3>
        <pre>${JSON.stringify(data, null, 2)}</pre>
    `;
}

// Función para mostrar error
function displayError(error, title = 'Error') {
    resultsContainer.innerHTML = `
        <h3>${title}</h3>
        <div class="error">${error}</div>
    `;
}

// Event Listeners

// Probar conexión
testConnectionBtn.addEventListener('click', async () => {
    addLog('Probando conexión a Neon Database...', 'info');
    testConnectionBtn.disabled = true;
    testConnectionBtn.textContent = 'Probando...';
    
    const result = await testConnection();
    
    if (result.success) {
        updateConnectionStatus(true);
        addLog('✅ Conexión exitosa', 'success');
        displayResults(result.data, 'Información de Conexión');
    } else {
        updateConnectionStatus(false);
        addLog(`❌ Error de conexión: ${result.error}`, 'error');
        displayError(result.error, 'Error de Conexión');
    }
    
    testConnectionBtn.disabled = false;
    testConnectionBtn.textContent = 'Probar Conexión';
});

// Crear tabla
createTableBtn.addEventListener('click', async () => {
    addLog('Creando tabla estudiantes...', 'info');
    createTableBtn.disabled = true;
    createTableBtn.textContent = 'Creando...';
    
    const result = await createStudentsTable();
    
    if (result.success) {
        addLog('✅ Tabla creada exitosamente', 'success');
        displayResults({ message: result.message }, 'Tabla Creada');
    } else {
        addLog(`❌ Error creando tabla: ${result.error}`, 'error');
        displayError(result.error, 'Error Creando Tabla');
    }
    
    createTableBtn.disabled = false;
    createTableBtn.textContent = 'Crear Tabla Estudiantes';
});

// Insertar estudiante
insertForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const nombre = document.getElementById('studentName').value;
    const edad = parseInt(document.getElementById('studentAge').value);
    const curso = document.getElementById('studentCourse').value;
    
    addLog(`Insertando estudiante: ${nombre}`, 'info');
    
    const result = await insertStudent(nombre, edad, curso);
    
    if (result.success) {
        addLog('✅ Estudiante insertado exitosamente', 'success');
        displayResults(result.data, 'Estudiante Insertado');
        
        // Limpiar formulario
        insertForm.reset();
        
        // Actualizar estadísticas
        const stats = await getTableStats();
        if (stats.success) {
            addLog(`📊 Total estudiantes: ${stats.data.total_estudiantes}`, 'info');
        }
    } else {
        addLog(`❌ Error insertando estudiante: ${result.error}`, 'error');
        displayError(result.error, 'Error Insertando Estudiante');
    }
});

// Obtener estudiantes
getStudentsBtn.addEventListener('click', async () => {
    addLog('Obteniendo estudiantes...', 'info');
    getStudentsBtn.disabled = true;
    getStudentsBtn.textContent = 'Obteniendo...';
    
    const result = await getAllStudents();
    
    if (result.success) {
        addLog(`✅ ${result.data.length} estudiantes obtenidos`, 'success');
        displayResults(result.data, 'Lista de Estudiantes');
        
        // Mostrar estadísticas adicionales
        const stats = await getTableStats();
        if (stats.success) {
            addLog(`📊 Estadísticas: ${stats.data.total_estudiantes} estudiantes, edad promedio: ${Math.round(stats.data.edad_promedio || 0)}`, 'info');
        }
    } else {
        addLog(`❌ Error obteniendo estudiantes: ${result.error}`, 'error');
        displayError(result.error, 'Error Obteniendo Estudiantes');
    }
    
    getStudentsBtn.disabled = false;
    getStudentsBtn.textContent = 'Obtener Todos los Estudiantes';
});

// Limpiar resultados
clearResultsBtn.addEventListener('click', () => {
    resultsContainer.innerHTML = '<p class="placeholder">Los resultados aparecerán aquí...</p>';
    addLog('Resultados limpiados', 'info');
});

// Inicialización
document.addEventListener('DOMContentLoaded', () => {
    addLog('Aplicación iniciada. Haz clic en "Probar Conexión" para comenzar.', 'info');
    updateConnectionStatus(false);
});
