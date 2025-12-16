import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Card, Text, Chip } from 'react-native-paper';

export default function ScanResultCard({ result }) {
  if (!result) return null;

  return (
    <Card style={styles.card}>
      <Card.Title title="Hasil Analisis" />
      <Card.Content>
        <View style={styles.row}>
          <Text>Status:</Text>
          <Chip compact>{result.is_sampah ? 'Sampah' : 'Bukan Sampah'}</Chip>
        </View>

        <View style={styles.row}>
          <Text>Kategori:</Text>
          <Text style={styles.bold}>{result.kategori || '-'}</Text>
        </View>

        <View style={styles.row}>
          <Text>Harga/kg:</Text>
          <Text style={styles.bold}>
            {typeof result.harga_per_kg === 'number'
              ? `Rp ${result.harga_per_kg.toLocaleString('id-ID')}`
              : '-'}
          </Text>
        </View>

        <Text style={styles.label}>Saran:</Text>
        <Text>{result.saran || '-'}</Text>

        <Text style={styles.label}>Waktu:</Text>
        <Text>
          {result.waktu_scan ? new Date(result.waktu_scan).toLocaleString('id-ID') : '-'}
        </Text>

        <Text style={styles.label}>Lokasi:</Text>
        <Text>
          {result.lokasi
            ? `Lat ${result.lokasi.latitude.toFixed(5)}, Lng ${result.lokasi.longitude.toFixed(5)}`
            : '- (izin lokasi ditolak / belum tersedia)'}
        </Text>
      </Card.Content>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginTop: 16 },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
    alignItems: 'center',
  },
  bold: { fontWeight: '700' },
  label: { marginTop: 10, fontWeight: '700' },
});
