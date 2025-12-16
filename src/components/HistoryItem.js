import React from 'react';
import { StyleSheet, View, Image } from 'react-native';
import { Card, Text } from 'react-native-paper';

export default function HistoryItem({ item }) {
  return (
    <Card style={styles.card}>
      <Card.Content style={styles.content}>
        {item.imageUri ? <Image source={{ uri: item.imageUri }} style={styles.thumb} /> : null}
        <View style={{ flex: 1 }}>
          <Text style={{ fontWeight: '700' }}>{item.kategori || 'Unknown'}</Text>
          <Text style={styles.small}>
            {typeof item.harga_per_kg === 'number'
              ? `Rp ${item.harga_per_kg.toLocaleString('id-ID')}/kg`
              : '-'}
          </Text>
          <Text style={styles.small}>
            {item.waktu_scan ? new Date(item.waktu_scan).toLocaleString('id-ID') : '-'}
          </Text>
          <Text style={styles.small}>
            {item.lokasi
              ? `(${item.lokasi.latitude.toFixed(4)}, ${item.lokasi.longitude.toFixed(4)})`
              : 'Lokasi -'}
          </Text>
        </View>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: 16, marginVertical: 8 },
  content: { flexDirection: 'row', gap: 12 },
  thumb: { width: 64, height: 64, borderRadius: 8 },
  small: { fontSize: 12, color: '#555' },
});
