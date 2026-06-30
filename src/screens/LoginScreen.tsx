// src/screens/LoginScreen.tsx
import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  Animated,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import auth from '@react-native-firebase/auth';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';

type Props = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Login'>;
};

const FeatureBadge = ({
  icon,
  label,
}: {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
}) => (
  <View style={styles.badge}>
    <Ionicons name={icon} size={15} color="#14B8A6" />
    <Text style={styles.badgeText}>{label}</Text>
  </View>
);

export default function LoginScreen({ navigation }: Props) {
  const [isLoading, setIsLoading] = useState(false);
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handleGoogleSignIn = async () => {
    // For Expo Go (dev mode) — use anonymous sign-in as placeholder
    // In production build with proper Google Sign-In config, swap this out
    setIsLoading(true);
    try {
      // Sign in anonymously for simulator testing
      await auth().signInAnonymously();
      navigation.replace('RoleSelection');
    } catch (error: any) {
      console.error('Sign-in error:', error);
      Alert.alert('Sign In Failed', 'Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const onPressIn = () => {
    Animated.spring(scaleAnim, { toValue: 0.96, useNativeDriver: true }).start();
  };
  const onPressOut = () => {
    Animated.spring(scaleAnim, { toValue: 1, useNativeDriver: true }).start();
  };

  return (
    <LinearGradient
      colors={['#07111F', '#0F3D56', '#00B8A9']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <StatusBar barStyle="light-content" />
      <SafeAreaView style={styles.safe}>
        <View style={styles.container}>
          {/* App Icon */}
          <View style={styles.iconWrapper}>
            <LinearGradient
              colors={['#14B8A680', '#0F3D56']}
              style={styles.iconCircle}
            >
              <Ionicons name="happy-outline" size={72} color="#fff" />
            </LinearGradient>
          </View>

          <Text style={styles.title}>SmileSync AI</Text>
          <Text style={styles.subtitle}>AI Powered Orthodontic Companion</Text>

          {/* Feature Badges */}
          <View style={styles.badgesRow}>
            <FeatureBadge icon="sparkles" label="AI Insights" />
            <FeatureBadge icon="trending-up" label="Progress" />
            <FeatureBadge icon="lock-closed" label="Encrypted" />
          </View>

          {/* Sign In Button */}
          <Animated.View style={[styles.btnWrap, { transform: [{ scale: scaleAnim }] }]}>
            <TouchableOpacity
              style={styles.signInBtn}
              onPress={handleGoogleSignIn}
              onPressIn={onPressIn}
              onPressOut={onPressOut}
              disabled={isLoading}
              activeOpacity={1}
            >
              {isLoading ? (
                <ActivityIndicator color="#0F3D56" />
              ) : (
                <>
                  <Ionicons name="logo-google" size={22} color="#0F3D56" />
                  <Text style={styles.signInText}>Continue with Google</Text>
                </>
              )}
            </TouchableOpacity>
          </Animated.View>

          {/* Security Badge */}
          <View style={styles.securityBadge}>
            <Ionicons name="shield-checkmark" size={14} color="#4ade80" />
            <Text style={styles.securityText}>
              End-to-end encrypted · Secured by Firebase
            </Text>
          </View>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: { flex: 1 },
  safe: { flex: 1 },
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 28,
  },
  iconWrapper: { marginBottom: 32 },
  iconCircle: {
    width: 136,
    height: 136,
    borderRadius: 68,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#00B8A9',
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 30,
    elevation: 15,
  },
  title: {
    fontSize: 38,
    fontWeight: '700',
    color: '#fff',
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: 'rgba(255,255,255,0.6)',
    marginBottom: 40,
  },
  badgesRow: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 52,
  },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  badgeText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 12,
    fontWeight: '500',
  },
  btnWrap: { width: '100%', marginBottom: 20 },
  signInBtn: {
    backgroundColor: '#fff',
    height: 60,
    borderRadius: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 12,
    elevation: 4,
  },
  signInText: {
    color: '#0F3D56',
    fontSize: 17,
    fontWeight: '700',
  },
  securityBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  securityText: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 12,
  },
});
