// src/screens/HomeScreen.tsx
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Animated,
  StatusBar,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';

const { width } = Dimensions.get('window');
const CARD_W = (width - 60) / 2;

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList>;
};

const SMILE_SCORE = 0.82;

function CircularProgress({ percent }: { percent: number }) {
  const radius = 36;
  const circumference = 2 * Math.PI * radius;
  const strokeDash = circumference * (1 - percent);

  return (
    <View style={styles.circleWrap}>
      <Text style={styles.circleText}>{Math.round(percent * 100)}%</Text>
      {/* Simple visual ring using nested Views */}
      <View
        style={[
          styles.circleRing,
          {
            borderColor: '#F5A623',
            opacity: 1,
          },
        ]}
      />
    </View>
  );
}

function SkeletonBox({ w, h }: { w: number | string; h: number }) {
  const anim = useRef(new Animated.Value(0.4)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(anim, { toValue: 1, duration: 800, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 0.4, duration: 800, useNativeDriver: true }),
      ]),
    ).start();
  }, []);
  return (
    <Animated.View
      style={{
        width: w as any,
        height: h,
        backgroundColor: '#E2E8F0',
        borderRadius: 12,
        opacity: anim,
      }}
    />
  );
}

function BentoCard({
  title,
  subtitle,
  bg,
  textColor = '#111',
  onPress,
}: {
  title: string;
  subtitle: string;
  bg: string;
  textColor?: string;
  onPress: () => void;
}) {
  const scale = useRef(new Animated.Value(1)).current;
  return (
    <TouchableOpacity
      activeOpacity={1}
      onPressIn={() =>
        Animated.spring(scale, { toValue: 0.96, useNativeDriver: true }).start()
      }
      onPressOut={() =>
        Animated.spring(scale, { toValue: 1, useNativeDriver: true }).start()
      }
      onPress={onPress}
    >
      <Animated.View style={[styles.bentoCard, { backgroundColor: bg, transform: [{ scale }] }]}>
        <Text style={[styles.bentoTitle, { color: textColor }]}>{title}</Text>
        <Text style={[styles.bentoSub, { color: textColor + '99' }]}>{subtitle}</Text>
        <View style={styles.bentoArrow}>
          <View style={[styles.arrowCircle, { backgroundColor: textColor + '1A' }]}>
            <Ionicons name="chevron-forward" size={14} color={textColor} />
          </View>
        </View>
      </Animated.View>
    </TouchableOpacity>
  );
}

export default function HomeScreen({ navigation }: Props) {
  const [isLoading, setIsLoading] = useState(true);
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
      Animated.timing(fadeAnim, { toValue: 1, duration: 400, useNativeDriver: true }).start();
    }, 1200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7F8FA" />
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>{"Let's become\nmore Productive"}</Text>
        <TouchableOpacity style={styles.notifBtn}>
          <Ionicons name="notifications-outline" size={26} color="#111" />
        </TouchableOpacity>
      </View>

      {isLoading ? (
        <ScrollView contentContainerStyle={styles.skeletonPad}>
          <SkeletonBox w="100%" h={130} />
          <View style={{ height: 24 }} />
          <SkeletonBox w={160} h={22} />
          <View style={{ height: 16 }} />
          <View style={{ flexDirection: 'row', gap: 16 }}>
            <SkeletonBox w={CARD_W} h={180} />
            <SkeletonBox w={CARD_W} h={220} />
          </View>
        </ScrollView>
      ) : (
        <Animated.ScrollView
          style={{ opacity: fadeAnim }}
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
        >
          {/* Progress Card */}
          <View style={styles.progressCard}>
            <View style={{ flex: 1 }}>
              <Text style={styles.progressTitle}>
                {"Great, your today's\nplan almost done"}
              </Text>
              <TouchableOpacity style={styles.viewTaskBtn}>
                <Text style={styles.viewTaskText}>View Task</Text>
              </TouchableOpacity>
            </View>
            {/* Circular score */}
            <View style={styles.scoreWrap}>
              <View style={styles.scoreCircle}>
                <Text style={styles.scoreText}>
                  {Math.round(SMILE_SCORE * 100)}%
                </Text>
                <Text style={styles.scoreLabel}>Smile</Text>
              </View>
            </View>
          </View>

          <Text style={styles.sectionTitle}>{"Today's Schedule"}</Text>

          {/* Bento Grid */}
          <View style={styles.bentoRow}>
            <View style={{ gap: 16, flex: 1 }}>
              <BentoCard
                title={'Upload\nPhoto'}
                subtitle="07:00 - 08:00"
                bg="#FFF7ED"
                onPress={() => {}}
              />
              <BentoCard
                title={'Drug\nCabinet'}
                subtitle="11:00 - 12:00"
                bg="#F0FDF4"
                onPress={() => {}}
              />
            </View>
            <View style={{ gap: 16, flex: 1 }}>
              <BentoCard
                title={'3D Scan\nAnalysis'}
                subtitle="09:00 - 10:00"
                bg="#FDF2F8"
                onPress={() => {}}
              />
              <BentoCard
                title={'Click to\nview more'}
                subtitle="+5 schedule"
                bg="#1E3A4B"
                textColor="#fff"
                onPress={() => {}}
              />
            </View>
          </View>

          <View style={{ height: 120 }} />
        </Animated.ScrollView>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: '700',
    color: '#111',
    lineHeight: 30,
  },
  notifBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    elevation: 2,
  },
  skeletonPad: { padding: 20, gap: 0 },
  scroll: { paddingHorizontal: 20, paddingTop: 8 },
  progressCard: {
    backgroundColor: '#1E3A4B',
    borderRadius: 24,
    padding: 24,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 32,
    shadowColor: '#1E3A4B',
    shadowOpacity: 0.3,
    shadowOffset: { width: 0, height: 8 },
    shadowRadius: 15,
    elevation: 8,
  },
  progressTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '500',
    lineHeight: 22,
    marginBottom: 20,
  },
  viewTaskBtn: {
    backgroundColor: '#F5A623',
    paddingHorizontal: 22,
    paddingVertical: 10,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  viewTaskText: { color: '#fff', fontWeight: '600', fontSize: 14 },
  scoreWrap: { marginLeft: 16, alignItems: 'center' },
  scoreCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 6,
    borderColor: '#F5A623',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
  scoreText: { color: '#fff', fontWeight: '700', fontSize: 18 },
  scoreLabel: { color: 'rgba(255,255,255,0.6)', fontSize: 10, marginTop: 2 },
  circleWrap: { width: 90, height: 90, alignItems: 'center', justifyContent: 'center' },
  circleRing: {
    position: 'absolute',
    width: 90,
    height: 90,
    borderRadius: 45,
    borderWidth: 7,
  },
  circleText: { color: '#fff', fontWeight: '700', fontSize: 18 },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#111',
    marginBottom: 16,
  },
  bentoRow: { flexDirection: 'row', gap: 16 },
  bentoCard: {
    borderRadius: 20,
    padding: 16,
    height: 170,
    shadowColor: '#000',
    shadowOpacity: 0.04,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 2,
  },
  bentoTitle: {
    fontSize: 16,
    fontWeight: '700',
    lineHeight: 21,
    marginBottom: 6,
  },
  bentoSub: { fontSize: 12 },
  bentoArrow: {
    position: 'absolute',
    bottom: 14,
    right: 14,
  },
  arrowCircle: {
    width: 30,
    height: 30,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
