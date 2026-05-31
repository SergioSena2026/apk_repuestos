// Interfaz que define la estructura de un repuesto para el taller
export interface Repuesto {
  id?: number; // El ID lleva "?" porque es opcional, al crear un repuesto nuevo, la base de datos lo genera solo
  nombre_repuesto: string;
  cantidad: number;
  precio: string | number;
}