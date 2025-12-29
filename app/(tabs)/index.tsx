import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [latitud, setLatitud] = useState('');
  const [longitud, setLongitud] = useState('');

  const handleSiguiente = () => {
    if (!nombre || !apellido || !latitud || !longitud) {
      Alert.alert('Error', 'Completa todos los campos');
      return;
    }
    router.push({
      pathname: '/mapa',
      params: { nombre, apellido, latitud, longitud }
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Formulario de Ubicacion</Text>

      <TextInput
        style={styles.input}
        placeholder="Nombre"
        value={nombre}
        onChangeText={setNombre}
      />

      <TextInput
        style={styles.input}
        placeholder="Apellido"
        value={apellido}
        onChangeText={setApellido}
      />

      <TextInput
        style={styles.input}
        placeholder="Latitud (ej: 18.4861)"
        value={latitud}
        onChangeText={setLatitud}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Longitud (ej: -69.9312)"
        value={longitud}
        onChangeText={setLongitud}
        keyboardType="numeric"
      />

      <TouchableOpacity style={styles.button} onPress={handleSiguiente}>
        <Text style={styles.buttonText}>Ver en Mapa</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    padding: 15,
    marginBottom: 15,
    borderRadius: 8,
    fontSize: 16,
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
