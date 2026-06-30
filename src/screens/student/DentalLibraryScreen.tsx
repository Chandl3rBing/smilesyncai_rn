// src/screens/student/DentalLibraryScreen.tsx
import React from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DENTAL_CONDITIONS, DentalCondition } from '../../data/dentalConditions';

function ConditionCard({ condition }: { condition: DentalCondition }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{condition.name}</Text>
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>{condition.category}</Text>
        </View>
      </View>
      
      <Text style={styles.descText}>{condition.shortDescription}</Text>
      
      <View style={styles.detailsRow}>
        <View style={styles.detailBox}>
          <Text style={styles.detailLabel}>Causes</Text>
          {condition.causes.map((c, i) => <Text key={i} style={styles.detailItem}>• {c}</Text>)}
        </View>
        <View style={styles.detailBox}>
          <Text style={styles.detailLabel}>Symptoms</Text>
          {condition.symptoms.map((s, i) => <Text key={i} style={styles.detailItem}>• {s}</Text>)}
        </View>
      </View>
      
      <View style={styles.treatmentsBox}>
        <Text style={styles.detailLabel}>Treatments</Text>
        <Text style={styles.treatmentText}>{condition.treatments.join(', ')}</Text>
      </View>
    </View>
  );
}

export default function DentalLibraryScreen() {
  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.title}>Problem Finder / Library</Text>
        <Text style={styles.subtitle}>Reference guide for dental conditions</Text>
      </View>
      
      <FlatList
        data={DENTAL_CONDITIONS}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => <ConditionCard condition={item} />}
        ListFooterComponent={<View style={{ height: 100 }} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  header: { padding: 20, paddingBottom: 10 },
  title: { fontSize: 24, fontWeight: '700', color: '#111' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 4 },
  list: { paddingHorizontal: 20, paddingTop: 10 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 12,
  },
  cardTitle: { fontSize: 18, fontWeight: '700', color: '#111', flex: 1, marginRight: 10 },
  categoryBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#BFDBFE',
  },
  categoryText: { color: '#1D4ED8', fontSize: 12, fontWeight: '600' },
  descText: { fontSize: 14, color: '#444', lineHeight: 22, marginBottom: 16 },
  detailsRow: { flexDirection: 'row', gap: 16, marginBottom: 16 },
  detailBox: { flex: 1 },
  detailLabel: { fontSize: 13, fontWeight: '700', color: '#111', marginBottom: 6 },
  detailItem: { fontSize: 13, color: '#666', marginBottom: 4 },
  treatmentsBox: {
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 12,
  },
  treatmentText: { fontSize: 13, color: '#333', lineHeight: 20 },
});
