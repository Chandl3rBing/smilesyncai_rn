// src/screens/student/StudentHomeScreen.tsx
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function StudentHomeScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7F8FA" />
      
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, Future Doctor!</Text>
          <Text style={styles.subtitle}>What would you like to learn today?</Text>
        </View>
        <View style={styles.avatar}>
          <Ionicons name="school" size={24} color="#1E3A4B" />
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {/* Banner */}
        <LinearGradient
          colors={['#0F3D56', '#1E3A4B']}
          style={styles.banner}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <View style={{ flex: 1 }}>
            <Text style={styles.bannerTitle}>Daily Challenge</Text>
            <Text style={styles.bannerSub}>Complete today's quiz on Periodontics to earn a badge!</Text>
            <TouchableOpacity style={styles.bannerBtn}>
              <Text style={styles.bannerBtnText}>Start Quiz</Text>
            </TouchableOpacity>
          </View>
          <Ionicons name="trophy" size={60} color="rgba(255,255,255,0.2)" style={styles.bannerIcon} />
        </LinearGradient>

        <Text style={styles.sectionTitle}>Explore Topics</Text>

        <View style={styles.grid}>
          <TouchableOpacity style={[styles.gridCard, { backgroundColor: '#EFF6FF' }]}>
            <View style={[styles.iconBox, { backgroundColor: '#DBEAFE' }]}>
              <Ionicons name="book" size={24} color="#1E3A8A" />
            </View>
            <Text style={styles.cardTitle}>Dental Anatomy</Text>
            <Text style={styles.cardSub}>Structure & function</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.gridCard, { backgroundColor: '#F0FDF4' }]}>
            <View style={[styles.iconBox, { backgroundColor: '#DCFCE7' }]}>
              <Ionicons name="medical" size={24} color="#166534" />
            </View>
            <Text style={styles.cardTitle}>Pathology</Text>
            <Text style={styles.cardSub}>Diseases & conditions</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.gridCard, { backgroundColor: '#FFF7ED' }]}>
            <View style={[styles.iconBox, { backgroundColor: '#FFEDD5' }]}>
              <Ionicons name="flask" size={24} color="#9A3412" />
            </View>
            <Text style={styles.cardTitle}>Pharmacology</Text>
            <Text style={styles.cardSub}>Drugs & interactions</Text>
          </TouchableOpacity>

          <TouchableOpacity style={[styles.gridCard, { backgroundColor: '#FEF2F2' }]}>
            <View style={[styles.iconBox, { backgroundColor: '#FEE2E2' }]}>
              <Ionicons name="construct" size={24} color="#991B1B" />
            </View>
            <Text style={styles.cardTitle}>Procedures</Text>
            <Text style={styles.cardSub}>Clinical techniques</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 24,
  },
  greeting: { fontSize: 24, fontWeight: '700', color: '#111', marginBottom: 4 },
  subtitle: { fontSize: 14, color: '#666' },
  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { paddingHorizontal: 20 },
  banner: {
    borderRadius: 24,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
    overflow: 'hidden',
  },
  bannerTitle: { color: '#fff', fontSize: 18, fontWeight: '700', marginBottom: 8 },
  bannerSub: { color: 'rgba(255,255,255,0.8)', fontSize: 14, lineHeight: 20, marginBottom: 16 },
  bannerBtn: {
    backgroundColor: '#00B8A9',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
    alignSelf: 'flex-start',
  },
  bannerBtnText: { color: '#fff', fontWeight: '600' },
  bannerIcon: { position: 'absolute', right: -10, bottom: -10 },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#111', marginBottom: 16 },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
  },
  gridCard: {
    width: '47%',
    borderRadius: 20,
    padding: 16,
    alignItems: 'flex-start',
  },
  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#111', marginBottom: 4 },
  cardSub: { fontSize: 12, color: '#666' },
});
