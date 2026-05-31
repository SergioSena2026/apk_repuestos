import { API_BASE_URL } from '@/config/api';
import { Repuesto } from '@/types/Repuesto';

// Construimos la ruta exacta hacia tu el controlador PHP
const URL_REPUESTOS = `${API_BASE_URL}/RepuestoController.php`;

//GET - Obtener todos los repuestos de la base de datos
export const obtenerRepuestos = async (): Promise<Repuesto[]> => {
  try {
    const respuesta = await fetch(URL_REPUESTOS);
    
    if (!respuesta.ok) {
      throw new Error('Error en la respuesta del servidor PHP');
    }
    
    return await respuesta.json();
  } catch (error) {
    console.error('Error en obtenerRepuestos:', error);
    throw error; // Propagamos el error para que la interfaz lo pueda capturar y mostrar
  }
};

//POST - Guardar un nuevo repuesto en el inventario
export const guardarRepuesto = async (repuesto: Repuesto): Promise<any> => {
  try {
    const respuesta = await fetch(URL_REPUESTOS, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(repuesto),
    });
    
    if (!respuesta.ok) {
      throw new Error('No se pudo guardar el repuesto en PHP');
    }
    
    return await respuesta.json();
  } catch (error) {
    console.error('Error en guardarRepuesto:', error);
    throw error;
  }
};