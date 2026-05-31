import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { Repuesto } from '@/types/Repuesto';

interface Props {
  repuesto: Repuesto;
}

// Función auxiliar para limpiar las entidades HTML que vienen de la base de datos PHP
const decodificarTextoHTML = (texto: string): string => {
  if (!texto) return '';
  return texto
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&#039;/g, "'")
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');
};

export default function RepuestoItem({ repuesto }: Props) {
  return (
    <View style={styles.tarjeta}>
      {/* Aplicamos la función de limpieza al nombre del repuesto */}
      <Text style={styles.nombre}>{decodificarTextoHTML(repuesto.nombre_repuesto)}</Text>
      
      <View style={styles.detalles}>
        <Text style={styles.stock}>Disponibles: {repuesto.cantidad} und.</Text>
        <Text style={styles.precio}>${Number(repuesto.precio).toLocaleString()}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  tarjeta: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
    shadowColor: '#0f172a',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  nombre: {
    fontSize: 16,
    fontWeight: '600',
    color: '#0f172a',
    marginBottom: 6,
  },
  detalles: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  stock: {
    color: '#64748b',
    fontSize: 14,
  },
  precio: {
    color: '#16a34a',
    fontSize: 16,
    fontWeight: '700',
  },
});