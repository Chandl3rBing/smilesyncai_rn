// src/navigation/PatientNavigator.tsx
import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Animated } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';

import PatientHomeScreen from '../screens/patient/PatientHomeScreen';
import ToothMapScreen from '../screens/patient/ToothMapScreen';
import DrugDiagnosisScreen from '../screens/patient/DrugDiagnosisScreen';
import TreatmentScreen from '../screens/TreatmentScreen';
import AiInsightsScreen from '../screens/AiInsightsScreen';

type TabName = 'Home' | 'Map' | 'Drugs' | 'Plan' | 'AI';

const TABS: { name: TabName; icon: keyof typeof Ionicons.glyphMap; activeIcon: keyof typeof Ionicons.glyphMap }[] = [
  { name: 'Home', icon: 'home-outline', activeIcon: 'home' },
  { name: 'Map', icon: 'map-outline', activeIcon: 'map' },
  { name: 'Drugs', icon: 'medical-outline', activeIcon: 'medical' },
  { name: 'Plan', icon: 'calendar-outline', activeIcon: 'calendar' },
  { name: 'AI', icon: 'sparkles-outline', activeIcon: 'sparkles' },
];

function TabItem({ tab, isSelected, onPress }: { tab: (typeof TABS)[0]; isSelected: boolean; onPress: () => void }) {
  const bgAnim = React.useRef(new Animated.Value(isSelected ? 1 : 0)).current;
  
  React.useEffect(() => {
    Animated.spring(bgAnim, {
      toValue: isSelected ? 1 : 0,
      useNativeDriver: false,
      speed: 20,
    }).start();
  }, [isSelected]);

  const bgColor = bgAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['transparent', '#0F3D56'],
  });

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.tabBtn}>
      <Animated.View style={[styles.tabPill, { backgroundColor: bgColor }]}>
        <Ionicons
          name={isSelected ? tab.activeIcon : tab.icon}
          size={20}
          color={isSelected ? '#fff' : '#666'}
        />
        {isSelected && <Text style={styles.tabLabel}>{tab.name}</Text>}
      </Animated.View>
    </TouchableOpacity>
  );
}

export default function PatientNavigator() {
  const [activeTab, setActiveTab] = useState<TabName>('Home');

  const screens: Record<TabName, React.ReactElement> = {
    Home: <PatientHomeScreen />,
    Map: <ToothMapScreen />,
    Drugs: <DrugDiagnosisScreen />,
    Plan: <TreatmentScreen />,
    AI: <AiInsightsScreen />,
  };

  return (
    <View style={styles.container}>
      {screens[activeTab]}
      
      <View style={styles.tabBarOuter}>
        <BlurView intensity={80} tint="light" style={styles.tabBarBlur}>
          <View style={styles.tabBarInner}>
            {TABS.map(tab => (
              <TabItem
                key={tab.name}
                tab={tab}
                isSelected={activeTab === tab.name}
                onPress={() => setActiveTab(tab.name)}
              />
            ))}
          </View>
        </BlurView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  tabBarOuter: {
    position: 'absolute',
    bottom: 24,
    left: 16,
    right: 16,
    borderRadius: 30,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 20,
    elevation: 10,
  },
  tabBarBlur: {
    borderRadius: 30,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.8)',
  },
  tabBarInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 8,
    height: 64,
    backgroundColor: 'rgba(255,255,255,0.7)',
  },
  tabBtn: { flex: 1, alignItems: 'center' },
  tabPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 4,
  },
  tabLabel: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 11,
  },
});
