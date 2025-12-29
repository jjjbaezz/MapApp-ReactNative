import * as Location from 'expo-location';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

export default function MapaScreen() {
  const params = useLocalSearchParams();
  const [ciudad, setCiudad] = useState('Cargando...');

  const nombre = params.nombre as string;
  const apellido = params.apellido as string;
  const lat = parseFloat(params.latitud as string);
  const lng = parseFloat(params.longitud as string);

  useEffect(() => {
    obtenerCiudad();
  }, []);

  const obtenerCiudad = async () => {
    try {
      await Location.requestForegroundPermissionsAsync();
      const ubicaciones = await Location.reverseGeocodeAsync({ latitude: lat, longitude: lng });
      
      if (ubicaciones && ubicaciones.length > 0) {
        const ub = ubicaciones[0];
        setCiudad(`${ub.city || ub.region}, ${ub.country}`);
      }
    } catch (error) {
      setCiudad('Ubicacion desconocida');
    }
  };

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: lat,
          longitude: lng,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        }}
      >
        <Marker
          coordinate={{ latitude: lat, longitude: lng }}
          title={`${nombre} ${apellido}`}
          description={ciudad}
        />
      </MapView>

      <View style={styles.info}>
        <Text style={styles.infoText}>Nombre: {nombre} {apellido}</Text>
        <Text style={styles.infoText}>Ubicacion: {ciudad}</Text>
        <Text style={styles.infoText}>Coordenadas: {lat}, {lng}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  map: {
    flex: 1,
  },
  info: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 10,
  },
  infoText: {
    fontSize: 14,
    marginBottom: 5,
  },
});
