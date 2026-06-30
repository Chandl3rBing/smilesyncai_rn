// src/screens/patient/DrugDiagnosisScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, ScrollView, TextInput, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { DRUG_DATA } from '../../data/drugData';
import { AiService } from '../../services/aiService';

export default function DrugDiagnosisScreen() {
  const [search, setSearch] = useState('');
  const [aiResult, setAiResult] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const filteredDrugs = DRUG_DATA.filter(d => d.name.toLowerCase().includes(search.toLowerCase()));

  const askAi = async () => {
    if (!search.trim()) return;
    setLoading(true);
    const prompt = `As a dental AI assistant, provide a short summary about the drug "${search}". Include its common use in dentistry and a caution. Keep it under 3 sentences.`;
    const res = await AiService.getCustomInsights(prompt, 'AI Drug summary not available in demo mode.');
    setAiResult(res);
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.title}>Drug Diagnosis</Text>
        <Text style={styles.subtitle}>Medication guide & AI assistant</Text>
      </View>

      <View style={styles.searchWrap}>
        <View style={styles.searchBox}>
          <Ionicons name="search" size={20} color="#999" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search medications (e.g. Amoxicillin)..."
            value={search}
            onChangeText={setSearch}
            onSubmitEditing={askAi}
          />
        </View>
        <TouchableOpacity style={styles.aiBtn} onPress={askAi} disabled={loading}>
          <Ionicons name="sparkles" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {aiResult && (
          <View style={styles.aiResultBox}>
            <View style={styles.aiResultHeader}>
              <Ionicons name="sparkles" size={18} color="#0F3D56" />
              <Text style={styles.aiResultTitle}>Gemini AI Insight</Text>
            </View>
            <Text style={styles.aiResultText}>{aiResult}</Text>
          </View>
        )}

        {filteredDrugs.map(drug => (
          <View key={drug.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <View style={styles.iconBox}>
                <Ionicons name="medical" size={24} color="#059669" />
              </View>
              <View style={{ flex: 1, marginLeft: 16 }}>
                <Text style={styles.drugName}>{drug.name}</Text>
                <Text style={styles.drugCat}>{drug.category}</Text>
              </View>
            </View>
            
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Dosage:</Text>
              <Text style={styles.infoText}>{drug.dosage}</Text>
            </View>
            <View style={styles.infoRow}>
              <Text style={styles.infoLabel}>Side Effects:</Text>
              <Text style={styles.infoText}>{drug.sideEffects.join(', ')}</Text>
            </View>
          </View>
        ))}
        
        {filteredDrugs.length === 0 && !aiResult && (
          <View style={styles.emptyState}>
            <Ionicons name="medical-outline" size={48} color="#CBD5E1" />
            <Text style={styles.emptyText}>No drugs found matching "{search}"</Text>
          </View>
        )}
        
        <View style={{ height: 120 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  header: { padding: 20, paddingBottom: 10 },
  title: { fontSize: 24, fontWeight: '700', color: '#111' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 4 },
  searchWrap: { flexDirection: 'row', paddingHorizontal: 20, marginBottom: 16, gap: 10 },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    paddingHorizontal: 16,
    height: 50,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  searchInput: { flex: 1, marginLeft: 10, fontSize: 15, color: '#111' },
  aiBtn: {
    width: 50,
    height: 50,
    borderRadius: 16,
    backgroundColor: '#0F3D56',
    alignItems: 'center',
    justifyContent: 'center',
  },
  scroll: { paddingHorizontal: 20 },
  aiResultBox: {
    backgroundColor: '#F0FDFA',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#99F6E4',
    marginBottom: 20,
  },
  aiResultHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  aiResultTitle: { fontSize: 14, fontWeight: '700', color: '#0F3D56' },
  aiResultText: { fontSize: 14, color: '#333', lineHeight: 20 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: 16 },
  iconBox: {
    width: 48,
    height: 48,
    borderRadius: 14,
    backgroundColor: '#ECFDF5',
    alignItems: 'center',
    justifyContent: 'center',
  },
  drugName: { fontSize: 18, fontWeight: '700', color: '#111', marginBottom: 4 },
  drugCat: { fontSize: 13, color: '#059669', fontWeight: '500' },
  infoRow: { marginBottom: 10 },
  infoLabel: { fontSize: 13, fontWeight: '700', color: '#444', marginBottom: 4 },
  infoText: { fontSize: 14, color: '#666', lineHeight: 20 },
  emptyState: { alignItems: 'center', marginTop: 40 },
  emptyText: { color: '#999', marginTop: 12 },
});
