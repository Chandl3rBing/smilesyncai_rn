// src/screens/patient/PatientHomeScreen.tsx
import React, { useState, useEffect, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Animated, StatusBar, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');
const CARD_W = (width - 60) / 2;

function BentoCard({
  title,
  subtitle,
  bg,
  textColor = '#111',
  icon,
}: {
  title: string;
  subtitle: string;
  bg: string;
  textColor?: string;
  icon: keyof typeof Ionicons.glyphMap;
}) {
  const scale = useRef(new Animated.Value(1)).current;
  return (
    <TouchableOpacity
      activeOpacity={1}
      onPressIn={() => Animated.spring(scale, { toValue: 0.96, useNativeDriver: true }).start()}
      onPressOut={() => Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start()}
    >
      <Animated.View style={[styles.bentoCard, { backgroundColor: bg, transform: [{ scale }] }]}>
        <Ionicons name={icon} size={28} color={textColor} style={{ marginBottom: 12 }} />
        <Text style={[styles.bentoTitle, { color: textColor }]}>{title}</Text>
        <Text style={[styles.bentoSub, { color: textColor + '99' }]}>{subtitle}</Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

export default function PatientHomeScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{"Your Smile\nJourney"}</Text>
        <TouchableOpacity style={styles.notifBtn}>
          <Ionicons name="notifications-outline" size={24} color="#111" />
        </TouchableOpacity>
      </View>

      {!isLoading && (
        <Animated.ScrollView
          style={{ opacity: fadeAnim }}
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          {/* Progress Card */}
          <LinearGradient
            colors={['#0F3D56', '#1E3A4B']}
            style={styles.progressCard}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
          >
            <View style={{ flex: 1 }}>
              <Text style={styles.progressTitle}>{"You're doing great!\nKeep wearing aligners."}</Text>
              <View style={styles.badge}>
                <Text style={styles.badgeText}>Stage 4 of 12</Text>
              </View>
            </View>
            <View style={styles.scoreWrap}>
              <View style={styles.scoreCircle}>
                <Text style={styles.scoreText}>82%</Text>
                <Text style={styles.scoreLabel}>Smile</Text>
              </View>
            </View>
          </LinearGradient>

          <Text style={styles.sectionTitle}>Quick Actions</Text>

          <View style={styles.bentoRow}>
            <View style={{ gap: 16, flex: 1 }}>
              <BentoCard
                title={'Upload\nPhoto'}
                subtitle="Daily check-in"
                bg="#FFF7ED"
                icon="camera"
              />
              <BentoCard
                title={'Drug\nInfo'}
                subtitle="View prescriptions"
                bg="#F0FDF4"
                icon="medical"
              />
            </View>
            <View style={{ gap: 16, flex: 1 }}>
              <BentoCard
                title={'Tooth\nMap'}
                subtitle="Your 3D scan"
                bg="#FDF2F8"
                icon="map"
              />
              <BentoCard
                title={'AI\nInsights'}
                subtitle="Check progress"
                bg="#0F3D56"
                textColor="#fff"
                icon="sparkles"
              />
            </View>
          </View>

          <View style={{ height: 120 }} />
        </Animated.ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  headerTitle: { fontSize: 26, fontWeight: '700', color: '#111', lineHeight: 32 },
  notifBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  scroll: { paddingHorizontal: 20, paddingTop: 8 },
  progressCard: {
    borderRadius: 24,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
    shadowColor: '#0F3D56',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 15,
    elevation: 8,
  },
  progressTitle: { color: '#fff', fontSize: 16, fontWeight: '600', lineHeight: 22, marginBottom: 16 },
  badge: {
    backgroundColor: 'rgba(255,255,255,0.15)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  scoreWrap: { marginLeft: 16, alignItems: 'center' },
  scoreCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 6,
    borderColor: '#00B8A9',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  scoreText: { color: '#fff', fontWeight: '700', fontSize: 20 },
  scoreLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 10, marginTop: 2 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#111', marginBottom: 16 },
  bentoRow: { flexDirection: 'row', gap: 16 },
  bentoCard: {
    borderRadius: 20,
    padding: 20,
    height: 180,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 2,
    justifyContent: 'flex-end',
  },
  bentoTitle: { fontSize: 18, fontWeight: '700', lineHeight: 22, marginBottom: 4 },
  bentoSub: { fontSize: 13, fontWeight: '500' },
});
