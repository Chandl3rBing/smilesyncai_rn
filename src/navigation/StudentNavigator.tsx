// src/navigation/StudentNavigator.tsx
import React, { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, Text, Animated } from 'react-native';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';

import StudentHomeScreen from '../screens/student/StudentHomeScreen';
import DentalLibraryScreen from '../screens/student/DentalLibraryScreen';
import ToothExplorerScreen from '../screens/student/ToothExplorerScreen';
import QuizScreen from '../screens/student/QuizScreen';
import AssessmentScreen from '../screens/student/AssessmentScreen';
import BooksLibraryScreen from '../screens/student/BooksLibraryScreen';
import SocialChallengeScreen from '../screens/student/SocialChallengeScreen';

type TabName = 'Learn' | 'Library' | '3D' | 'Assess' | 'Books' | 'Social';

const TABS: { name: TabName; icon: keyof typeof Ionicons.glyphMap; activeIcon: keyof typeof Ionicons.glyphMap }[] = [
  { name: 'Learn', icon: 'book-outline', activeIcon: 'book' },
  { name: 'Library', icon: 'library-outline', activeIcon: 'library' },
  { name: '3D', icon: 'cube-outline', activeIcon: 'cube' },
  { name: 'Assess', icon: 'document-text-outline', activeIcon: 'document-text' },
  { name: 'Books', icon: 'bookmarks-outline', activeIcon: 'bookmarks' },
  { name: 'Social', icon: 'people-outline', activeIcon: 'people' },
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
    outputRange: ['transparent', '#1E3A8A'],
  });

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={0.85} style={styles.tabBtn}>
      <Animated.View style={[styles.tabPill, { backgroundColor: bgColor }]}>
        <Ionicons
          name={isSelected ? tab.activeIcon : tab.icon}
          size={18}
          color={isSelected ? '#fff' : '#666'}
        />
        {isSelected && <Text style={styles.tabLabel} numberOfLines={1}>{tab.name}</Text>}
      </Animated.View>
    </TouchableOpacity>
  );
}

export default function StudentNavigator() {
  const [activeTab, setActiveTab] = useState<TabName>('Learn');

  const screens: Record<TabName, React.ReactElement> = {
    Learn: <StudentHomeScreen />,
    Library: <DentalLibraryScreen />,
    '3D': <ToothExplorerScreen />,
    Assess: <AssessmentScreen />,
    Books: <BooksLibraryScreen />,
    Social: <SocialChallengeScreen />,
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
    left: 10,
    right: 10,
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
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 4,
  },
  tabLabel: {
    color: '#fff',
    fontWeight: '700',
    fontSize: 10,
  },
});
