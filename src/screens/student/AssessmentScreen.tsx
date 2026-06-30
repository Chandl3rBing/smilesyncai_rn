// src/screens/student/AssessmentScreen.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, ScrollView, TextInput, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { AiService } from '../../services/aiService';
import { DbService, ClinicalCase } from '../../services/dbService';

export default function AssessmentScreen() {
  const [caseStudy, setCaseStudy] = useState<ClinicalCase | null>(null);
  const [caseLoading, setCaseLoading] = useState(true);
  const [answer, setAnswer] = useState('');
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);

  useEffect(() => {
    async function loadCase() {
      try {
        const data = await DbService.getCaseOfTheDay();
        setCaseStudy(data);
      } catch (e) {
        console.error(e);
      } finally {
        setCaseLoading(false);
      }
    }
    loadCase();
  }, []);

  const submitDiagnosis = async () => {
    if (!answer.trim() || !caseStudy) return;
    setLoading(true);
    
    const prompt = `
      You are an expert Endodontist grading a dental student's case study.
      Case: ${caseStudy.symptoms}
      Student's Diagnosis & Treatment Plan: "${answer}"
      
      Grade the student out of 10. The correct diagnosis is ${caseStudy.correctDiagnosis}. Provide a short, constructive feedback paragraph.
    `;
    
    const response = await AiService.getCustomInsights(prompt, 'AI grading unavailable in dev mode.');
    setFeedback(response);
    setLoading(false);
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.title}>Clinical Assessments</Text>
        <Text style={styles.subtitle}>Diagnosis & Treatment Planning</Text>
      </View>
      
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {caseLoading ? (
          <View style={styles.loaderContainer}>
            <ActivityIndicator size="large" color="#0F3D56" />
            <Text style={styles.loaderText}>Loading Case of the Day...</Text>
          </View>
        ) : caseStudy ? (
          <>
            <View style={styles.caseCard}>
              <View style={styles.caseHeader}>
                <Ionicons name="clipboard" size={20} color="#1E3A8A" />
                <Text style={styles.caseTitle}>{caseStudy.title}</Text>
              </View>
              <Text style={styles.patientInfo}>{caseStudy.patientInfo}</Text>
              
              <Text style={styles.sectionLabel}>Symptoms / Presentation:</Text>
              <Text style={styles.symptomsText}>{caseStudy.symptoms}</Text>
            </View>

            <Text style={styles.inputLabel}>Your Diagnosis & Treatment Plan:</Text>
            <TextInput
              style={styles.textInput}
              multiline
              placeholder="Enter your diagnosis and proposed treatment steps..."
              value={answer}
              onChangeText={setAnswer}
              editable={!loading && !feedback}
            />

            {!feedback && (
              <TouchableOpacity 
                style={[styles.submitBtn, (!answer.trim() || loading) && styles.submitBtnDisabled]} 
                onPress={submitDiagnosis}
                disabled={!answer.trim() || loading}
              >
                {loading ? <ActivityIndicator color="#fff" /> : <Text style={styles.submitBtnText}>Submit for AI Grading</Text>}
              </TouchableOpacity>
            )}

            {feedback && (
              <View style={styles.feedbackBox}>
                <View style={styles.feedbackHeader}>
                  <Ionicons name="sparkles" size={20} color="#059669" />
                  <Text style={styles.feedbackTitle}>Gemini AI Evaluation</Text>
                </View>
                <Text style={styles.feedbackText}>{feedback}</Text>
                <TouchableOpacity style={styles.retryBtn} onPress={() => { setFeedback(null); setAnswer(''); }}>
                  <Text style={styles.retryText}>Try Another Case</Text>
                </TouchableOpacity>
              </View>
            )}
          </>
        ) : null}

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
  scroll: { paddingHorizontal: 20 },
  caseCard: {
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    marginBottom: 20,
  },
  caseHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
  caseTitle: { fontSize: 18, fontWeight: '700', color: '#111' },
  patientInfo: { fontSize: 14, color: '#666', marginBottom: 16, fontStyle: 'italic' },
  sectionLabel: { fontSize: 14, fontWeight: '700', color: '#333', marginBottom: 6 },
  symptomsText: { fontSize: 15, color: '#111', lineHeight: 22 },
  inputLabel: { fontSize: 16, fontWeight: '700', color: '#111', marginBottom: 10 },
  textInput: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    padding: 16,
    height: 150,
    fontSize: 15,
    textAlignVertical: 'top',
    marginBottom: 20,
  },
  submitBtn: {
    backgroundColor: '#0F3D56',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  submitBtnDisabled: { opacity: 0.7 },
  submitBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  feedbackBox: {
    backgroundColor: '#ECFDF5',
    padding: 20,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#6EE7B7',
  },
  feedbackHeader: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 12 },
  feedbackTitle: { fontSize: 16, fontWeight: '700', color: '#065F46' },
  feedbackText: { fontSize: 15, color: '#064E3B', lineHeight: 22, marginBottom: 20 },
  retryBtn: {
    backgroundColor: '#059669',
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
  },
  retryText: { color: '#fff', fontWeight: '600' },
  loaderContainer: {
    paddingVertical: 60,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loaderText: {
    marginTop: 12,
    color: '#64748B',
    fontWeight: '600',
  },
});
