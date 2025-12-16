import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Provider as PaperProvider } from 'react-native-paper';

import ScanScreen from './src/screens/ScanScreen';
import HistoryScreen from './src/screens/HistoryScreen';
import MapScreen from './src/screens/MapScreen';
import { ScanHistoryProvider } from './src/context/ScanHistoryContext';

const Tab = createBottomTabNavigator();

export default function App() {
  return (
    <ScanHistoryProvider>
      <PaperProvider>
        <NavigationContainer>
          <Tab.Navigator screenOptions={{ headerShown: false }}>
            <Tab.Screen name="Scan" component={ScanScreen} />
            <Tab.Screen name="Riwayat" component={HistoryScreen} />
            <Tab.Screen name="Peta" component={MapScreen} />
          </Tab.Navigator>
        </NavigationContainer>
      </PaperProvider>
    </ScanHistoryProvider>
  );
}
