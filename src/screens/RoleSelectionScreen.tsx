// src/screens/RoleSelectionScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'RoleSelection'>;
};

type Role = 'patient' | 'student';

export default function RoleSelectionScreen({ navigation }: Props) {
  const [selected, setSelected] = useState<Role | null>(null);

  const handleContinue = () => {
    if (selected === 'patient') navigation.replace('PatientMain');
    if (selected === 'student') navigation.replace('StudentMain');
  };
  
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7F8FA" />
      <View style={styles.inner}>
        <Text style={styles.title}>I am a...</Text>
        <Text style={styles.subtitle}>
          Choose your role to personalise your SmileSync experience.
        </Text>

        <View style={styles.cards}>
          <TouchableOpacity
            style={[styles.card, selected === 'patient' && styles.cardSelected]}
            onPress={() => setSelected('patient')}
            activeOpacity={0.85}
          >
            <View style={[styles.iconBox, selected === 'patient' && styles.iconBoxSelected]}>
              <Ionicons
                name="person"
                size={40}
                color={selected === 'patient' ? '#fff' : '#1E3A4B'}
              />
            </View>
            <Text style={[styles.cardTitle, selected === 'patient' && styles.cardTitleSelected]}>
              Patient
            </Text>
            <Text style={styles.cardDesc}>Track my treatment</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.card, selected === 'student' && styles.cardSelected]}
            onPress={() => setSelected('student')}
            activeOpacity={0.85}
          >
            <View style={[styles.iconBox, selected === 'student' && styles.iconBoxSelected]}>
              <Ionicons
                name="school"
                size={40}
                color={selected === 'student' ? '#fff' : '#1E3A4B'}
              />
            </View>
            <Text style={[styles.cardTitle, selected === 'student' && styles.cardTitleSelected]}>
              Student
            </Text>
            <Text style={styles.cardDesc}>Learn & take quizzes</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={[styles.btn, !selected && styles.btnDisabled]}
          onPress={handleContinue}
          disabled={!selected}
        >
          <Text style={styles.btnText}>Continue</Text>
          <Ionicons name="arrow-forward" size={20} color="#fff" />
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  inner: {
    flex: 1,
    paddingHorizontal: 28,
    paddingTop: 48,
    alignItems: 'center',
  },
  title: {
    fontSize: 32,
    fontWeight: '700',
    color: '#111',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 15,
    color: '#666',
    textAlign: 'center',
    marginBottom: 48,
    lineHeight: 22,
  },
  cards: {
    flexDirection: 'row',
    gap: 16,
    marginBottom: 48,
  },
  card: {
    flex: 1,
    backgroundColor: '#fff',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#E5E7EB',
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 2,
  },
  cardSelected: {
    borderColor: '#1E3A4B',
    shadowOpacity: 0.12,
  },
  iconBox: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#EFF6FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  iconBoxSelected: {
    backgroundColor: '#1E3A4B',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#111',
    marginBottom: 6,
  },
  cardTitleSelected: { color: '#1E3A4B' },
  cardDesc: {
    fontSize: 12,
    color: '#999',
    textAlign: 'center',
  },
  btn: {
    width: '100%',
    height: 56,
    backgroundColor: '#1E3A4B',
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  btnDisabled: { backgroundColor: '#CBD5E1' },
  btnText: { color: '#fff', fontSize: 17, fontWeight: '700' },
});
