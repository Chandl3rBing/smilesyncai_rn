// src/screens/student/SocialChallengeScreen.tsx
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, StatusBar, ScrollView, TouchableOpacity, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { DbService, LeaderboardUser } from '../../services/dbService';

export default function SocialChallengeScreen() {
  const [activeTab, setActiveTab] = useState<'Leaderboard' | 'Challenges'>('Leaderboard');
  const [friends, setFriends] = useState<LeaderboardUser[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadLeaderboard() {
      try {
        const data = await DbService.getGlobalLeaderboard();
        setFriends(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    loadLeaderboard();
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.title}>Friendly Challenges</Text>
        <Text style={styles.subtitle}>Compete, learn, and earn badges together</Text>
      </View>

      <View style={styles.tabToggle}>
        <TouchableOpacity
          style={[styles.toggleBtn, activeTab === 'Leaderboard' && styles.toggleBtnActive]}
          onPress={() => setActiveTab('Leaderboard')}
        >
          <Text style={[styles.toggleText, activeTab === 'Leaderboard' && styles.toggleTextActive]}>Leaderboard</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.toggleBtn, activeTab === 'Challenges' && styles.toggleBtnActive]}
          onPress={() => setActiveTab('Challenges')}
        >
          <Text style={[styles.toggleText, activeTab === 'Challenges' && styles.toggleTextActive]}>Active Challenges</Text>
        </TouchableOpacity>
      </View>

      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        {activeTab === 'Leaderboard' ? (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Ionicons name="trophy" size={20} color="#F59E0B" />
              <Text style={styles.cardTitle}>Global BDS Rankings</Text>
            </View>
            
            {loading ? (
              <View style={styles.loaderContainer}>
                <ActivityIndicator size="small" color="#0F3D56" />
                <Text style={styles.loaderText}>Syncing ranks...</Text>
              </View>
            ) : (
              friends.map((friend) => (
                <View key={friend.id} style={[styles.friendRow, friend.name === 'You' && styles.youRow]}>
                  <Text style={styles.rankText}>#{friend.rank}</Text>
                  <View style={[styles.avatar, { backgroundColor: friend.avatarColor }]}>
                    <Text style={styles.avatarText}>{friend.name.charAt(0)}</Text>
                  </View>
                  <Text style={[styles.friendName, friend.name === 'You' && { fontWeight: '700' }]}>{friend.name}</Text>
                  <Text style={styles.scoreText}>{friend.score} pts</Text>
                </View>
              ))
            )}
          </View>
        ) : (
          <View>
            {/* Active Challenge */}
            <LinearGradient
              colors={['#0F3D56', '#1E3A4B']}
              style={styles.challengeCard}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.challengeHeader}>
                <View style={styles.badge}>
                  <Text style={styles.badgeText}>Periodontics Clash</Text>
                </View>
                <Text style={styles.timeLeft}>Ends in 2h</Text>
              </View>
              <Text style={styles.challengeTitle}>Beat Michael's Score</Text>
              <Text style={styles.challengeSub}>Michael scored 8/10 on the Advanced Perio quiz. Can you beat him?</Text>
              
              <TouchableOpacity style={styles.actionBtn}>
                <Text style={styles.actionBtnText}>Accept Challenge</Text>
                <Ionicons name="flash" size={16} color="#fff" />
              </TouchableOpacity>
            </LinearGradient>

            {/* Send a challenge */}
            <TouchableOpacity style={styles.sendCard}>
              <View style={styles.sendIconBox}>
                <Ionicons name="paper-plane" size={24} color="#00B8A9" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.sendTitle}>Challenge a Friend</Text>
                <Text style={styles.sendSub}>Send a custom case study to your study group.</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#999" />
            </TouchableOpacity>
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
  tabToggle: {
    flexDirection: 'row',
    marginHorizontal: 20,
    backgroundColor: '#E2E8F0',
    borderRadius: 12,
    padding: 4,
    marginBottom: 20,
  },
  toggleBtn: {
    flex: 1,
    paddingVertical: 10,
    alignItems: 'center',
    borderRadius: 10,
  },
  toggleBtnActive: {
    backgroundColor: '#fff',
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  toggleText: { fontSize: 14, fontWeight: '600', color: '#64748B' },
  toggleTextActive: { color: '#0F3D56' },
  scroll: { paddingHorizontal: 20 },
  card: {
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  cardHeader: { flexDirection: 'row', alignItems: 'center', gap: 10, marginBottom: 20 },
  cardTitle: { fontSize: 16, fontWeight: '700', color: '#111' },
  friendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  youRow: {
    backgroundColor: '#F0FDFA',
    marginHorizontal: -20,
    paddingHorizontal: 20,
    borderBottomColor: 'transparent',
  },
  rankText: { width: 30, fontSize: 14, fontWeight: '700', color: '#64748B' },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: { fontSize: 16, fontWeight: '700', color: '#333' },
  friendName: { flex: 1, fontSize: 15, color: '#111' },
  scoreText: { fontSize: 14, fontWeight: '700', color: '#00B8A9' },
  challengeCard: {
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
  },
  challengeHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 },
  badge: { backgroundColor: 'rgba(255,255,255,0.2)', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12 },
  badgeText: { color: '#fff', fontSize: 12, fontWeight: '600' },
  timeLeft: { color: 'rgba(255,255,255,0.6)', fontSize: 12 },
  challengeTitle: { color: '#fff', fontSize: 20, fontWeight: '700', marginBottom: 8 },
  challengeSub: { color: 'rgba(255,255,255,0.8)', fontSize: 14, lineHeight: 20, marginBottom: 20 },
  actionBtn: {
    backgroundColor: '#00B8A9',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 12,
    gap: 8,
  },
  actionBtnText: { color: '#fff', fontWeight: '700', fontSize: 15 },
  sendCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sendIconBox: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#F0FDFA',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  sendTitle: { fontSize: 16, fontWeight: '700', color: '#111', marginBottom: 4 },
  sendSub: { fontSize: 13, color: '#666' },
  loaderContainer: {
    paddingVertical: 30,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loaderText: {
    marginTop: 8,
    color: '#64748B',
    fontSize: 13,
  },
});
