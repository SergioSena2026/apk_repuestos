import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View, Modal } from 'react-native';

// Definimos las propiedades que recibe el componente
interface Props {
  visible: boolean;
  mensaje?: string;
}

export default function EstadoCarga({ visible, mensaje = 'Cargando...' }: Props) {
  // Si no está activo, no dibuja nada en pantalla
  if (!visible) return null;

  return (
    <View style={styles.contenedor}>
      <ActivityIndicator size="large" color="#0d6efd" />
      <Text style={styles.texto}>{mensaje}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    padding: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 10,
  },
  texto: {
    marginTop: 8,
    color: '#475569',
    fontSize: 14,
    fontWeight: '500',
  },
});