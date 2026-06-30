// src/screens/patient/ToothMapScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, ScrollView, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ToothMapScreen() {
  // A simplistic representation of the upper and lower arches
  // Each circle represents a tooth. We highlight a few as 'problem' teeth.

  const renderArch = (title: string, problemIndices: number[]) => {
    return (
      <View style={styles.archContainer}>
        <Text style={styles.archTitle}>{title}</Text>
        <View style={styles.toothRow}>
          {Array.from({ length: 16 }).map((_, i) => {
            const isProblem = problemIndices.includes(i);
            return (
              <TouchableOpacity
                key={i}
                style={[
                  styles.toothCircle,
                  isProblem && styles.toothProblem
                ]}
              >
                <Text style={[styles.toothText, isProblem && { color: '#fff' }]}>
                  {i + 1}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.title}>3D Tooth Map</Text>
        <Text style={styles.subtitle}>Your digital dental record</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll}>
        
        <View style={styles.mapCard}>
          {renderArch('Upper Arch (Maxillary)', [3, 12])}
          <View style={styles.divider} />
          {renderArch('Lower Arch (Mandibular)', [8])}
        </View>

        <Text style={styles.sectionTitle}>Issues Found</Text>

        <View style={styles.issueCard}>
          <View style={[styles.issueIcon, { backgroundColor: '#FEE2E2' }]}>
            <Ionicons name="warning" size={20} color="#EF4444" />
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.issueTitle}>Tooth 4 (Upper Right)</Text>
            <Text style={styles.issueSub}>Early stage cavity detected. Requires filling.</Text>
          </View>
        </View>
        
        <View style={styles.issueCard}>
          <View style={[styles.issueIcon, { backgroundColor: '#FEF3C7' }]}>
            <Ionicons name="alert" size={20} color="#F59E0B" />
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={styles.issueTitle}>Tooth 25 (Lower Anterior)</Text>
            <Text style={styles.issueSub}>Slight crowding, being addressed by current aligner stage.</Text>
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  header: { padding: 20, paddingBottom: 10 },
  title: { fontSize: 24, fontWeight: '700', color: '#111' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 4 },
  scroll: { padding: 20 },
  mapCard: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 24,
  },
  archContainer: { marginBottom: 10 },
  archTitle: { fontSize: 14, fontWeight: '700', color: '#64748B', marginBottom: 12, textAlign: 'center' },
  toothRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 8,
  },
  toothCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#F1F5F9',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  toothProblem: {
    backgroundColor: '#EF4444',
    borderColor: '#DC2626',
  },
  toothText: { fontSize: 12, fontWeight: '600', color: '#475569' },
  divider: { height: 1, backgroundColor: '#E2E8F0', marginVertical: 20 },
  sectionTitle: { fontSize: 18, fontWeight: '700', color: '#111', marginBottom: 16 },
  issueCard: {
    flexDirection: 'row',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  issueIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },
  issueTitle: { fontSize: 15, fontWeight: '700', color: '#111', marginBottom: 4 },
  issueSub: { fontSize: 13, color: '#666', lineHeight: 18 },
});
