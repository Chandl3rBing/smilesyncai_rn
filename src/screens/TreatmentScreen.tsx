// src/screens/TreatmentScreen.tsx
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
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
  return <Animated.View style={{ width: w as any, height: h, backgroundColor: '#E2E8F0', borderRadius: 12, marginBottom: 12, opacity: anim }} />;
}

interface InstructionCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  bgColor: string;
  iconColor: string;
  title: string;
  subtitle: string;
}

function InstructionCard({ icon, bgColor, iconColor, title, subtitle }: InstructionCardProps) {
  return (
    <View style={styles.instrCard}>
      <View style={[styles.instrIconBox, { backgroundColor: bgColor }]}>
        <Ionicons name={icon} size={22} color={iconColor} />
      </View>
      <View style={{ flex: 1, marginLeft: 16 }}>
        <Text style={styles.instrTitle}>{title}</Text>
        <Text style={styles.instrSub}>{subtitle}</Text>
      </View>
    </View>
  );
}

interface TimelineItemProps {
  isDone: boolean;
  title: string;
  subtitle: string;
}

function TimelineItem({ isDone, title, subtitle }: TimelineItemProps) {
  return (
    <View style={styles.timelineItem}>
      <View style={[styles.timelineDot, isDone && styles.timelineDotDone]}>
        {isDone && <Ionicons name="checkmark" size={14} color="#fff" />}
      </View>
      <View style={{ flex: 1, marginLeft: 16 }}>
        <Text style={[styles.timelineTitle, !isDone && { color: '#aaa', fontWeight: '400' }]}>
          {title}
        </Text>
        <Text style={[styles.timelineSub, !isDone && { color: '#bbb' }]}>{subtitle}</Text>
      </View>
    </View>
  );
}

export default function TreatmentScreen() {
  const [isLoading, setIsLoading] = useState(true);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const t = setTimeout(() => {
      setIsLoading(false);
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
    }, 1600);
    return () => clearTimeout(t);
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7F8FA" />
      <View style={styles.appbar}>
        <Text style={styles.appbarTitle}>Treatment Journey</Text>
      </View>

      {isLoading ? (
        <ScrollView contentContainerStyle={{ padding: 20 }}>
          <SkeletonBox w="80%" h={14} />
          <View style={{ height: 12 }} />
          <SkeletonBox w="100%" h={130} />
          <View style={{ height: 12 }} />
          <SkeletonBox w="60%" h={22} />
          <SkeletonBox w="100%" h={70} />
          <SkeletonBox w="100%" h={70} />
          <SkeletonBox w="100%" h={70} />
        </ScrollView>
      ) : (
        <Animated.ScrollView
          style={{ opacity: fadeAnim }}
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.pageDesc}>Track your orthodontic treatment progress</Text>

          {/* Progress Banner */}
          <View style={styles.progressBanner}>
            <Text style={styles.stageLbl}>Current Stage</Text>
            <Text style={styles.stageName}>Alignment Phase</Text>
            <View style={styles.progressBarBg}>
              <View style={[styles.progressBarFill, { width: '45%' }]} />
            </View>
            <Text style={styles.progressPct}>45% Complete</Text>
          </View>

          <Text style={styles.sectionTitle}>Doctor Instructions</Text>

          <InstructionCard
            icon="time"
            bgColor="#F0FDF4"
            iconColor="#166534"
            title="Wear aligners 22h/day"
            subtitle="Remove only for eating and brushing."
          />
          <InstructionCard
            icon="hand-left"
            bgColor="#EFF6FF"
            iconColor="#1E3A8A"
            title="Clean aligners daily"
            subtitle="Use soft brush and cold water."
          />
          <InstructionCard
            icon="calendar"
            bgColor="#FEF2F2"
            iconColor="#991B1B"
            title="Next tray change"
            subtitle="Change to Tray 5 on Sunday."
          />

          <Text style={styles.sectionTitle}>Timeline</Text>

          <TimelineItem isDone title="Initial Consultation" subtitle="Completed - Oct 12" />
          <TimelineItem isDone title="Scan & X-Rays" subtitle="Completed - Oct 12" />
          <TimelineItem isDone title="Aligners Delivered (Trays 1-4)" subtitle="Completed - Nov 01" />
          <TimelineItem isDone={false} title="Checkup & New Trays (Trays 5-8)" subtitle="Upcoming - Dec 15" />
          <TimelineItem isDone={false} title="Refinement Scan" subtitle="Pending - Mar 2027" />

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
  progressBanner: {
    backgroundColor: '#F5A623',
    borderRadius: 24,
    padding: 24,
    marginBottom: 32,
    shadowColor: '#F5A623',
    shadowOpacity: 0.35,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 15,
    elevation: 8,
  },
  stageLbl: { color: 'rgba(255,255,255,0.8)', fontWeight: '600', marginBottom: 6 },
  stageName: { color: '#fff', fontSize: 28, fontWeight: '700', marginBottom: 16 },
  progressBarBg: {
    height: 8,
    backgroundColor: 'rgba(255,255,255,0.3)',
    borderRadius: 4,
    marginBottom: 10,
  },
  progressBarFill: {
    height: '100%',
    backgroundColor: '#fff',
    borderRadius: 4,
  },
  progressPct: { color: '#fff', fontWeight: '600' },
  sectionTitle: { fontSize: 20, fontWeight: '700', color: '#111', marginBottom: 16 },
  instrCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    borderRadius: 20,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F0F0F0',
    shadowColor: '#000',
    shadowOpacity: 0.03,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 6,
    elevation: 2,
  },
  instrIconBox: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
  },
  instrTitle: { fontSize: 16, fontWeight: '700', color: '#111', marginBottom: 3 },
  instrSub: { fontSize: 13, color: '#888' },
  timelineItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  timelineDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 2,
    borderColor: '#CBD5E1',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 2,
  },
  timelineDotDone: {
    backgroundColor: '#1E3A4B',
    borderColor: '#1E3A4B',
  },
  timelineTitle: { fontSize: 16, fontWeight: '700', color: '#111', marginBottom: 2 },
  timelineSub: { fontSize: 13, color: '#888' },
});
