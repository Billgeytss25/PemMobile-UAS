import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { Text, Button } from 'react-native-paper';
import { useScanHistory } from '../context/ScanHistoryContext';
import HistoryItem from '../components/HistoryItem';

export default function HistoryScreen() {
  const { history, clearHistory } = useScanHistory();

  return (
    <View style={{ flex: 1, paddingTop: 16 }}>
      <View style={styles.header}>
        <Text variant="titleLarge" style={{ fontWeight: '800' }}>Riwayat</Text>
        {history.length > 0 && (
          <Button onPress={clearHistory} textColor="red">Hapus Semua</Button>
        )}
      </View>

      {history.length === 0 ? (
        <View style={styles.empty}>
          <Text style={{ color: '#555', textAlign: 'center' }}>
            Belum ada riwayat. Lakukan scan dulu.
          </Text>
        </View>
      ) : (
        <FlatList
          data={history}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <HistoryItem item={item} />}
          contentContainerStyle={{ paddingBottom: 16 }}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  empty: { flex: 1, justifyContent: 'center', paddingHorizontal: 24 },
});
