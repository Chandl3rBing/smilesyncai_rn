// App.tsx — SmileSync AI (React Native)
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Platform,
} from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { BlurView } from 'expo-blur';

import LoginScreen from './src/screens/LoginScreen';
import RoleSelectionScreen from './src/screens/RoleSelectionScreen';
import HomeScreen from './src/screens/HomeScreen';
import AiInsightsScreen from './src/screens/AiInsightsScreen';
import ProgressScreen from './src/screens/ProgressScreen';
import TreatmentScreen from './src/screens/TreatmentScreen';
import DoctorsScreen from './src/screens/DoctorsScreen';

export type RootStackParamList = {
  Login: undefined;
  RoleSelection: undefined;
  Main: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

// ── Floating Tab Bar ──────────────────────────────────────────────────────────
type TabName = 'Home' | 'AI' | 'Progress' | 'Plan' | 'Docs';

const TABS: { name: TabName; icon: keyof typeof Ionicons.glyphMap; activeIcon: keyof typeof Ionicons.glyphMap }[] = [
  { name: 'Home', icon: 'home-outline', activeIcon: 'home' },
  { name: 'AI', icon: 'sparkles-outline', activeIcon: 'sparkles' },
  { name: 'Progress', icon: 'images-outline', activeIcon: 'images' },
  { name: 'Plan', icon: 'medical-outline', activeIcon: 'medical' },
  { name: 'Docs', icon: 'people-outline', activeIcon: 'people' },
];

function TabItem({
  tab,
  isSelected,
  onPress,
}: {
  tab: (typeof TABS)[0];
  isSelected: boolean;
  onPress: () => void;
}) {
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
    outputRange: ['transparent', '#1E3A4B'],
  });

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.tabBtn}>
      <Animated.View style={[styles.tabPill, { backgroundColor: bgColor }]}>
        <Ionicons
          name={isSelected ? tab.activeIcon : tab.icon}
          size={22}
          color={isSelected ? '#fff' : '#999'}
        />
        {isSelected && <Text style={styles.tabLabel}>{tab.name}</Text>}
      </Animated.View>
    </TouchableOpacity>
  );
}

function FloatingTabBar({ selected, onSelect }: { selected: TabName; onSelect: (t: TabName) => void }) {
  return (
    <View style={styles.tabBarOuter}>
      <BlurView intensity={60} tint="light" style={styles.tabBarBlur}>
        <View style={styles.tabBarInner}>
          {TABS.map(tab => (
            <TabItem
              key={tab.name}
              tab={tab}
              isSelected={selected === tab.name}
              onPress={() => onSelect(tab.name)}
            />
          ))}
        </View>
      </BlurView>
    </View>
  );
}

// ── Main tabs screen ──────────────────────────────────────────────────────────
function MainScreen() {
  const [activeTab, setActiveTab] = useState<TabName>('Home');

  const screens: Record<TabName, React.ReactElement> = {
    Home: <HomeScreen navigation={undefined as any} />,
    AI: <AiInsightsScreen />,
    Progress: <ProgressScreen />,
    Plan: <TreatmentScreen />,
    Docs: <DoctorsScreen />,
  };

  return (
    <View style={{ flex: 1, backgroundColor: '#F7F8FA' }}>
      {screens[activeTab]}
      <FloatingTabBar selected={activeTab} onSelect={setActiveTab} />
    </View>
  );
}

// ── Root navigator ─────────────────────────────────────────────────────────────
export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Login" component={LoginScreen} />
          <Stack.Screen name="RoleSelection" component={RoleSelectionScreen} />
          <Stack.Screen name="Main" component={MainScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  tabBarOuter: {
    position: 'absolute',
    bottom: 28,
    left: 20,
    right: 20,
    borderRadius: 40,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 10 },
    shadowRadius: 20,
    elevation: 10,
  },
  tabBarBlur: {
    borderRadius: 40,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.6)',
  },
  tabBarInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-around',
    paddingHorizontal: 10,
    height: 68,
    backgroundColor: 'rgba(255,255,255,0.65)',
  },
  tabBtn: { flex: 1, alignItems: 'center' },
  tabPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  tabLabel: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 12,
  },
});
