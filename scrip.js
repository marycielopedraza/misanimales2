/**
 * Alterna (añade/quita) la clase 'detalle-visible' del elemento de curiosidad.
 * @param {string} detalleId - El ID del elemento <p> con la curiosidad (ej: 'detalle-perro').
 */
function toggleCuriosidad(detalleId) {
    // 1. Obtener la referencia al elemento usando el ID
    const detalleElement = document.getElementById(detalleId);
    
    // 2. Usar .classList.toggle() para alternar la clase de visibilidad
    if (detalleElement) {
        detalleElement.classList.toggle('detalle-visible');
    }
}