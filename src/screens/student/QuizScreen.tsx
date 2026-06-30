// src/screens/student/QuizScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, SafeAreaView, StatusBar } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { QUIZ_QUESTIONS, QuizQuestion } from '../../data/quizQuestions';

export default function QuizScreen() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const q: QuizQuestion | undefined = QUIZ_QUESTIONS[currentIdx];

  const handleSelect = (idx: number) => {
    if (showExplanation) return;
    setSelectedIdx(idx);
    setShowExplanation(true);
    if (idx === q?.correctAnswerIndex) {
      setScore(s => s + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx(i => i + 1);
      setSelectedIdx(null);
      setShowExplanation(false);
    } else {
      setIsFinished(true);
    }
  };

  const reset = () => {
    setCurrentIdx(0);
    setSelectedIdx(null);
    setShowExplanation(false);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.resultContainer}>
          <Ionicons name="trophy" size={80} color="#F5A623" />
          <Text style={styles.resultTitle}>Quiz Completed!</Text>
          <Text style={styles.resultScore}>
            You scored {score} out of {QUIZ_QUESTIONS.length}
          </Text>
          <TouchableOpacity style={styles.primaryBtn} onPress={reset}>
            <Text style={styles.primaryBtnText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  if (!q) return null;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.title}>Dental Quiz</Text>
        <Text style={styles.subtitle}>Question {currentIdx + 1} of {QUIZ_QUESTIONS.length}</Text>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.metaRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{q.topic}</Text>
          </View>
          <View style={[styles.badge, { backgroundColor: q.difficulty === 'Hard' ? '#FEE2E2' : q.difficulty === 'Medium' ? '#FEF3C7' : '#DCFCE7' }]}>
            <Text style={[styles.badgeText, { color: q.difficulty === 'Hard' ? '#991B1B' : q.difficulty === 'Medium' ? '#B45309' : '#166534' }]}>
              {q.difficulty}
            </Text>
          </View>
        </View>

        <Text style={styles.questionText}>{q.question}</Text>

        <View style={styles.optionsList}>
          {q.options.map((opt, idx) => {
            let bgColor = '#fff';
            let borderColor = '#E2E8F0';
            let icon = null;

            if (showExplanation) {
              if (idx === q.correctAnswerIndex) {
                bgColor = '#F0FDF4';
                borderColor = '#22C55E';
                icon = <Ionicons name="checkmark-circle" size={20} color="#22C55E" />;
              } else if (idx === selectedIdx) {
                bgColor = '#FEF2F2';
                borderColor = '#EF4444';
                icon = <Ionicons name="close-circle" size={20} color="#EF4444" />;
              }
            } else if (idx === selectedIdx) {
              borderColor = '#00B8A9';
              bgColor = '#F0FDFA';
            }

            return (
              <TouchableOpacity
                key={idx}
                style={[styles.optionBtn, { backgroundColor: bgColor, borderColor }]}
                onPress={() => handleSelect(idx)}
                activeOpacity={0.7}
              >
                <Text style={styles.optionText}>{opt}</Text>
                {icon}
              </TouchableOpacity>
            );
          })}
        </View>

        {showExplanation && (
          <View style={styles.explanationBox}>
            <Text style={styles.explanationTitle}>Explanation</Text>
            <Text style={styles.explanationText}>{q.explanation}</Text>
          </View>
        )}

        {showExplanation && (
          <TouchableOpacity style={styles.primaryBtn} onPress={handleNext}>
            <Text style={styles.primaryBtnText}>
              {currentIdx < QUIZ_QUESTIONS.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </Text>
          </TouchableOpacity>
        )}
        
        <View style={{ height: 100 }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  header: { padding: 20, paddingBottom: 10 },
  title: { fontSize: 24, fontWeight: '700', color: '#111' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 4 },
  scroll: { paddingHorizontal: 20, paddingTop: 10 },
  metaRow: { flexDirection: 'row', gap: 10, marginBottom: 16 },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: '#E2E8F0',
  },
  badgeText: { fontSize: 12, fontWeight: '600', color: '#475569' },
  questionText: { fontSize: 18, fontWeight: '600', color: '#111', lineHeight: 26, marginBottom: 24 },
  optionsList: { gap: 12, marginBottom: 24 },
  optionBtn: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderRadius: 16,
    borderWidth: 2,
    backgroundColor: '#fff',
  },
  optionText: { fontSize: 15, color: '#333', flex: 1, marginRight: 10 },
  explanationBox: {
    backgroundColor: '#EFF6FF',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    marginBottom: 24,
  },
  explanationTitle: { fontSize: 14, fontWeight: '700', color: '#1E3A8A', marginBottom: 6 },
  explanationText: { fontSize: 14, color: '#1E3A8A', lineHeight: 20 },
  primaryBtn: {
    backgroundColor: '#0F3D56',
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  primaryBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
  resultContainer: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  resultTitle: { fontSize: 28, fontWeight: '700', color: '#111', marginTop: 20, marginBottom: 8 },
  resultScore: { fontSize: 18, color: '#666', marginBottom: 40 },
});
