// src/screens/DoctorsScreen.tsx
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';

function SkeletonBox({ w, h }: { w: string | number; h: number }) {
  const anim = useRef(new Animated.Value(0.4)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(anim, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 0.4, duration: 700, useNativeDriver: true }),
      ]),
    ).start();
  }, []);
  return <Animated.View style={{ width: w as any, height: h, backgroundColor: '#E2E8F0', borderRadius: 14, marginBottom: 12, opacity: anim }} />;
}

function InfoCard({
  icon,
  title,
  subtitle,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  title: string;
  subtitle: string;
}) {
  return (
    <View style={styles.infoCard}>
      <View style={styles.infoIconBox}>
        <Ionicons name={icon} size={22} color="#F5A623" />
      </View>
      <View style={{ flex: 1, marginLeft: 16 }}>
        <Text style={styles.infoTitle}>{title}</Text>
        <Text style={styles.infoSub}>{subtitle}</Text>
      </View>
    </View>
  );
}

export default function DoctorsScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const t = setTimeout(() => {
      setIsLoading(false);
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
    }, 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7F8FA" />
      <View style={styles.appbar}>
        <Text style={styles.appbarTitle}>My Doctor</Text>
      </View>

      {isLoading ? (
        <ScrollView contentContainerStyle={{ padding: 20 }}>
          <SkeletonBox w="80%" h={14} />
          <View style={{ height: 12 }} />
          <SkeletonBox w="100%" h={240} />
          <View style={{ height: 12 }} />
          <SkeletonBox w="60%" h={22} />
          <SkeletonBox w="100%" h={80} />
          <SkeletonBox w="100%" h={80} />
        </ScrollView>
      ) : (
        <Animated.ScrollView
          style={{ opacity: fadeAnim }}
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.pageDesc}>Stay connected with your orthodontist</Text>

          {/* Doctor Card */}
          <View style={styles.doctorCard}>
            {/* Avatar */}
            <View style={styles.avatarRing}>
              <View style={styles.avatar}>
                <Ionicons name="person" size={50} color="#1E3A4B" />
              </View>
            </View>
            <Text style={styles.doctorName}>Dr. Sarah Johnson</Text>
            <View style={styles.specialtyBadge}>
              <Text style={styles.specialtyText}>Orthodontist</Text>
            </View>

            <View style={styles.doctorBtns}>
              <TouchableOpacity style={styles.messageBtn}>
                <Ionicons name="chatbubble" size={18} color="#fff" />
                <Text style={styles.messageBtnText}>Message</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.callBtn}>
                <Ionicons name="call" size={18} color="#1E3A4B" />
                <Text style={styles.callBtnText}>Call</Text>
              </TouchableOpacity>
            </View>
          </View>

          <Text style={styles.sectionTitle}>Clinic Information</Text>

          <InfoCard
            icon="location"
            title="SmileCare Orthodontics"
            subtitle={'123 Dental Way\nSuite 400, New York, NY 10001'}
          />
          <InfoCard
            icon="time"
            title="Working Hours"
            subtitle={'Mon - Fri: 9:00 AM - 6:00 PM\nSat: 10:00 AM - 2:00 PM'}
          />
          <InfoCard
            icon="mail"
            title="Email"
            subtitle="dr.sarah@smilecare.com"
          />

          <View style={{ height: 120 }} />
        </Animated.ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  appbar: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 8, alignItems: 'center' },
  appbarTitle: { fontSize: 20, fontWeight: '700', color: '#111' },
  scroll: { paddingHorizontal: 20, paddingTop: 8 },
  pageDesc: { fontSize: 15, color: '#888', marginBottom: 24 },
  doctorCard: {
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 16,
    elevation: 4,
    marginBottom: 32,
  },
  avatarRing: {
    width: 98,
    height: 98,
    borderRadius: 49,
    borderWidth: 2,
    borderColor: '#1E3A4B',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 14,
  },
  avatar: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: '#F0FDF4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  doctorName: { fontSize: 22, fontWeight: '700', color: '#111', marginBottom: 8 },
  specialtyBadge: {
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 20,
    backgroundColor: 'rgba(30,58,75,0.1)',
    borderWidth: 1,
    borderColor: 'rgba(30,58,75,0.2)',
    marginBottom: 24,
  },
  specialtyText: { color: '#1E3A4B', fontSize: 13, fontWeight: '700' },
  doctorBtns: { flexDirection: 'row', gap: 12, width: '100%' },
  messageBtn: {
    flex: 1,
    backgroundColor: '#1E3A4B',
    borderRadius: 14,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  messageBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  callBtn: {
    flex: 1,
    borderRadius: 14,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    borderWidth: 1.5,
    borderColor: '#1E3A4B',
  },
  callBtnText: { color: '#1E3A4B', fontWeight: '700', fontSize: 15 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#111', marginBottom: 16 },
  infoCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOpacity: 0.02,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 5,
    elevation: 1,
  },
  infoIconBox: {
    width: 46,
    height: 46,
    borderRadius: 12,
    backgroundColor: 'rgba(245,166,35,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoTitle: { fontSize: 16, fontWeight: '700', color: '#111', marginBottom: 4 },
  infoSub: { fontSize: 13, color: '#888', lineHeight: 20 },
});
