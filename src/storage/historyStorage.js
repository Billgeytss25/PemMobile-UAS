import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'SCAN_HISTORY';

export async function loadHistory() {
  try {
    const json = await AsyncStorage.getItem(KEY);
    return json ? JSON.parse(json) : [];
  } catch {
    return [];
  }
}

export async function saveHistory(history) {
  try {
    await AsyncStorage.setItem(KEY, JSON.stringify(history));
  } catch {}
}
