import React, { useState } from 'react';
import { StyleSheet, View, Image, ScrollView, ActivityIndicator } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { Button, Text, Card } from 'react-native-paper';

import { analyzeImageWithHF } from '../services/huggingfaceApi';
import { getCurrentCoords } from '../services/locationService';
import { useScanHistory } from '../context/ScanHistoryContext';
import ScanResultCard from '../components/ScanResultCard';

export default function ScanScreen() {
  const { addRecord } = useScanHistory();

  const [imageUri, setImageUri] = useState(null);
  const [base64, setBase64] = useState(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const pickFromGallery = async () => {
    setErrorMsg('');
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (perm.status !== 'granted') return setErrorMsg('Izin galeri ditolak.');

    const r = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 0.7,
      base64: true,
    });

    if (!r.canceled) {
      const a = r.assets[0];
      setImageUri(a.uri);
      setBase64(a.base64);
      setResult(null);
    }
  };

  const takeFromCamera = async () => {
    setErrorMsg('');
    const perm = await ImagePicker.requestCameraPermissionsAsync();
    if (perm.status !== 'granted') return setErrorMsg('Izin kamera ditolak.');

    const r = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 0.7,
      base64: true,
    });

    if (!r.canceled) {
      const a = r.assets[0];
      setImageUri(a.uri);
      setBase64(a.base64);
      setResult(null);
    }
  };

  // ✅ INI HARUS DI DALAM KOMPONEN, karena butuh state & function di atas
  const scanAndSave = async () => {
    if (!imageUri || !base64) return setErrorMsg('Pilih/ambil foto dulu.');

    setLoading(true);
    setErrorMsg('');

    try {
      const coords = await getCurrentCoords();

      let analysis;
      try {
        analysis = await analyzeImageWithHF(base64);
      } catch (aiErr) {
        // ✅ fallback NO ERROR (aman UAS)
        analysis = {
          is_sampah: true,
          kategori: 'Unknown',
          harga_per_kg: 0,
          saran:
            'Mode offline aktif (AI tidak tersedia). Silakan pilah sesuai kategori dan buang/daur ulang di tempat yang sesuai.',
        };
        console.log('HF gagal, pakai fallback:', aiErr?.message || aiErr);
      }

      const record = {
        id: Date.now().toString(),
        imageUri,
        ...analysis,
        waktu_scan: new Date().toISOString(),
        lokasi: coords,
        sumber_analisis: analysis.kategori === 'Unknown'  ? 'offline' : 'hf' ,
      };

      await addRecord(record);
      setResult(record);
    } catch (e) {
      setErrorMsg(e?.message || 'Gagal memproses.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text variant="titleLarge" style={styles.title}>EcoScan UAS</Text>
      <Text style={styles.sub}>Scan (HF optional) + Riwayat + Peta</Text>

      <Card style={styles.card}>
        <Card.Content>
          {imageUri ? (
            <Image source={{ uri: imageUri }} style={styles.image} />
          ) : (
            <View style={styles.placeholder}>
              <Text style={{ color: '#777' }}>Belum ada gambar</Text>
            </View>
          )}

          <View style={styles.row}>
            <Button mode="contained" onPress={pickFromGallery}>Galeri</Button>
            <Button mode="outlined" onPress={takeFromCamera}>Kamera</Button>
          </View>

          <Button
            mode="contained"
            style={{ marginTop: 12 }}
            onPress={scanAndSave}
            disabled={loading}
          >
            {loading ? 'Proses...' : 'Scan & Simpan'}
          </Button>

          {loading && (
            <View style={{ marginTop: 12, alignItems: 'center' }}>
              <ActivityIndicator />
              <Text style={{ marginTop: 6, color: '#555' }}>Tunggu sebentar...</Text>
            </View>
          )}

          {!!errorMsg && <Text style={{ color: 'red', marginTop: 10 }}>{errorMsg}</Text>}
        </Card.Content>
      </Card>

      <ScanResultCard result={result} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16, paddingBottom: 32 },
  title: { fontWeight: '800' },
  sub: { color: '#555', marginBottom: 12 },
  card: { marginTop: 8 },
  image: { width: '100%', height: 260, borderRadius: 12, marginBottom: 12 },
  placeholder: {
    width: '100%',
    height: 260,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#ccc',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  row: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
});
