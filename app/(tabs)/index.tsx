import { useEffect, useState } from 'react';
import { Button, FlatList, StyleSheet, Text, View } from 'react-native';

// IMPORTACIONES ESTRUCTURADAS
import RepuestoItem from '@/components/RepuestoItem';
import EstadoCarga from '@/components/EstadoCarga';
import SearchBar from '@/components/SearchBar';
import { obtenerRepuestos } from '@/services/repuestosApi';
import { Repuesto } from '@/types/Repuesto';

export default function InventarioScreen() {
  const [repuestos, setRepuestos] = useState<Repuesto[]>([]);
  const [repuestosFiltrados, setRepuestosFiltrados] = useState<Repuesto[]>([]);
  const [textoBusqueda, setTextoBusqueda] = useState('');
  const [cargando, setCargando] = useState(false);
  const [error, setError] = useState('');

  // Carga inicial desde el servidor Apache de XAMPP
  const cargarInventario = async () => {
    setCargando(true);
    setError('');

    try {
      const datos = await obtenerRepuestos();
      setRepuestos(datos);
      setRepuestosFiltrados(datos);
    } catch (e) {
      const mensaje = e instanceof Error ? e.message : 'Error desconocido';
      setError(`No fue posible consultar la API PHP: ${mensaje}`);
    } finally {
      setCargando(false);
    }
  };

  useEffect(() => {
    void cargarInventario();
  }, []);

  // Función de búsqueda
  const buscarRepuestos = () => {
    const termino = textoBusqueda.trim().toLowerCase();

    if (!termino) {
      setRepuestosFiltrados(repuestos);
      return;
    }

    const resultado = repuestos.filter((repuesto) => {
      const nombre = (repuesto.nombre_repuesto ?? '').toLowerCase();
      return nombre.includes(termino);
    });

    setRepuestosFiltrados(resultado);
  };

  // Restablece la barra y vuelve a mostrar toda la lista
  const limpiarBusqueda = () => {
    setTextoBusqueda('');
    setRepuestosFiltrados(repuestos);
  };

  return (
    <View style={styles.contenedor}>
      <Text style={styles.titulo}>Consulta de repuestos</Text>
      <Text style={styles.subtitulo}>React Native + API PHP + MySQL</Text>

      <SearchBar
        valor={textoBusqueda}
        onCambiarValor={setTextoBusqueda}
        onBuscar={buscarRepuestos}
        onLimpiar={limpiarBusqueda}
      />

      <View style={styles.recargar}>
        <Button title="Recargar desde API" onPress={cargarInventario} />
      </View>

      {error ? <Text style={styles.error}>{error}</Text> : null}
      <EstadoCarga visible={cargando} mensaje="Cargando repuestos..." />

      {!cargando && (
        <Text style={styles.contador}>Total de resultados: {repuestosFiltrados.length}</Text>
      )}

      <FlatList
        data={repuestosFiltrados}
        keyExtractor={(item, index) => String(item.id ?? index)}
        renderItem={({ item }) => <RepuestoItem repuesto={item} />}
        ListEmptyComponent={
          !cargando ? <Text style={styles.vacio}>No hay repuestos para mostrar.</Text> : null
        }
        contentContainerStyle={styles.lista}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  contenedor: {
    flex: 1,
    backgroundColor: '#f8fafc',
    paddingTop: 56,
    paddingHorizontal: 16,
  },
  titulo: {
    fontSize: 24,
    fontWeight: '700',
    color: '#0f172a',
    marginBottom: 4,
  },
  subtitulo: {
    color: '#334155',
    marginBottom: 16,
  },
  recargar: {
    marginBottom: 12,
  },
  contador: {
    marginBottom: 10,
    color: '#1e293b',
    fontWeight: '600',
  },
  lista: {
    paddingBottom: 20,
  },
  error: {
    color: '#b91c1c',
    marginBottom: 8,
  },
  // Corrección realizada aquí: Separamos correctamente la alineación del color del texto
  vacio: {
    textAlign: 'center',
    color: '#475569',
    marginTop: 20,
  },
});