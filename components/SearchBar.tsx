import { Button, StyleSheet, TextInput, View } from 'react-native';

type SearchBarProps = {
  valor: string;
  onCambiarValor: (texto: string) => void;
  onBuscar: () => void;
  onLimpiar: () => void;
};

export default function SearchBar({
  valor,
  onCambiarValor,
  onBuscar,
  onLimpiar,
}: SearchBarProps) {
  return (
    <View style={styles.contenedor}>
      <TextInput
        style={styles.input}
        placeholder="Escribe el nombre del repuesto..."
        value={valor}
        onChangeText={onCambiarValor}
      />
      <View style={styles.botones}>
        <Button title="Buscar" onPress={onBuscar} />
        <Button title="Limpiar" onPress={onLimpiar} color="#6b7280" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    gap: 10,
    marginBottom: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: '#cbd5e1',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    backgroundColor: '#ffffff',
  },
  botones: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 10,
  },
});