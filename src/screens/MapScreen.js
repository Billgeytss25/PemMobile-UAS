import React, { useMemo } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Text } from 'react-native-paper';
import MapView, { Marker, Callout } from 'react-native-maps';
import { useScanHistory } from '../context/ScanHistoryContext';

const { width, height } = Dimensions.get('window');

export default function MapScreen() {
  const { history } = useScanHistory();
  const markers = useMemo(() => history.filter((x) => x.lokasi), [history]);

  const initialRegion = markers.length
    ? {
        latitude: markers[0].lokasi.latitude,
        longitude: markers[0].lokasi.longitude,
        latitudeDelta: 0.1,
        longitudeDelta: 0.1,
      }
    : { latitude: -6.2, longitude: 106.816666, latitudeDelta: 0.2, longitudeDelta: 0.2 };

  return (
    <View style={{ flex: 1, paddingTop: 16 }}>
      <Text variant="titleLarge" style={styles.title}>Peta</Text>
      <Text style={styles.sub}>Marker = lokasi saat scan</Text>

      <MapView style={styles.map} initialRegion={initialRegion}>
        {markers.map((item) => (
          <Marker
            key={item.id}
            coordinate={{ latitude: item.lokasi.latitude, longitude: item.lokasi.longitude }}
          >
            <Callout>
              <View style={{ maxWidth: 200 }}>
                <Text style={{ fontWeight: '800' }}>{item.kategori || 'Unknown'}</Text>
                <Text style={{ fontSize: 12 }}>
                  {item.waktu_scan ? new Date(item.waktu_scan).toLocaleString('id-ID') : ''}
                </Text>
              </View>
            </Callout>
          </Marker>
        ))}
      </MapView>

      {markers.length === 0 && (
        <View style={styles.overlay}>
          <Text style={styles.overlayText}>Belum ada lokasi. Scan dulu & izinkan lokasi.</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  title: { fontWeight: '800', paddingHorizontal: 16 },
  sub: { color: '#555', paddingHorizontal: 16, marginBottom: 8 },
  map: { width, height: height - 120 },
  overlay: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    backgroundColor: 'rgba(255,255,255,0.95)',
    padding: 10,
    borderRadius: 10,
  },
  overlayText: { textAlign: 'center', fontSize: 12 },
});
