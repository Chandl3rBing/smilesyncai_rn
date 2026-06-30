// src/screens/ProgressScreen.tsx
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Image,
  Animated,
  StatusBar,
  Alert,
  Dimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';

const { width } = Dimensions.get('window');
const ITEM_W = (width - 60) / 2;

function SkeletonBox({ h }: { h: number }) {
  const anim = useRef(new Animated.Value(0.4)).current;
  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(anim, { toValue: 1, duration: 700, useNativeDriver: true }),
        Animated.timing(anim, { toValue: 0.4, duration: 700, useNativeDriver: true }),
      ]),
    ).start();
  }, []);
  return (
    <Animated.View
      style={{ flex: 1, height: h, backgroundColor: '#E2E8F0', borderRadius: 16, opacity: anim }}
    />
  );
}

export default function ProgressScreen() {
  const [photos, setPhotos] = useState<string[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setIsLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  const pickImage = async () => {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permission needed', 'Allow access to your photos to upload progress pictures.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.85,
    });
    if (!result.canceled && result.assets[0]) {
      setPhotos(prev => [...prev, result.assets[0].uri]);
    }
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" backgroundColor="#F7F8FA" />
      <View style={styles.appbar}>
        <Text style={styles.appbarTitle}>Progress Timeline</Text>
      </View>

      {isLoading ? (
        <View style={styles.skeletonPad}>
          <View style={{ flexDirection: 'row', gap: 16 }}>
            <SkeletonBox h={200} />
            <SkeletonBox h={200} />
          </View>
          <View style={{ height: 16 }} />
          <View style={{ flexDirection: 'row', gap: 16 }}>
            <SkeletonBox h={200} />
            <SkeletonBox h={200} />
          </View>
        </View>
      ) : photos.length === 0 ? (
        <View style={styles.emptyState}>
          <Ionicons name="images-outline" size={80} color="#ddd" />
          <Text style={styles.emptyTitle}>No photos yet</Text>
          <Text style={styles.emptySub}>Tap the + button to add your first photo.</Text>
        </View>
      ) : (
        <>
          {photos.length >= 2 && (
            <View style={styles.compareBtnWrap}>
              <TouchableOpacity style={styles.compareBtn}>
                <Ionicons name="git-compare" size={18} color="#fff" />
                <Text style={styles.compareBtnText}>Compare First &amp; Last</Text>
              </TouchableOpacity>
            </View>
          )}
          <FlatList
            data={photos}
            keyExtractor={(_, i) => i.toString()}
            numColumns={2}
            contentContainerStyle={styles.grid}
            columnWrapperStyle={styles.gridRow}
            renderItem={({ item, index }) => {
              const isLatest = index === photos.length - 1;
              return (
                <View
                  style={[
                    styles.photoCard,
                    isLatest && { borderWidth: 2, borderColor: '#1E3A4B' },
                  ]}
                >
                  <Image source={{ uri: item }} style={styles.photo} resizeMode="cover" />
                  <View style={styles.photoOverlay}>
                    <Text style={styles.photoLabel}>Week {index + 1}</Text>
                  </View>
                  {isLatest && (
                    <View style={styles.latestBadge}>
                      <Text style={styles.latestText}>Latest</Text>
                    </View>
                  )}
                </View>
              );
            }}
          />
        </>
      )}

      {/* FAB */}
      {!isLoading && (
        <TouchableOpacity style={styles.fab} onPress={pickImage}>
          <Ionicons name="camera" size={26} color="#fff" />
        </TouchableOpacity>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  appbar: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 8, alignItems: 'center' },
  appbarTitle: { fontSize: 20, fontWeight: '700', color: '#111' },
  skeletonPad: { padding: 20 },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  emptyTitle: { fontSize: 20, fontWeight: '700', color: '#333' },
  emptySub: { fontSize: 14, color: '#999' },
  compareBtnWrap: { paddingHorizontal: 20, paddingVertical: 12 },
  compareBtn: {
    backgroundColor: '#F5A623',
    borderRadius: 14,
    paddingVertical: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  compareBtnText: { color: '#fff', fontWeight: '600', fontSize: 15 },
  grid: { paddingHorizontal: 20, paddingBottom: 120 },
  gridRow: { gap: 16, marginBottom: 16 },
  photoCard: {
    width: ITEM_W,
    height: Math.round(ITEM_W / 0.85),
    borderRadius: 20,
    overflow: 'hidden',
    backgroundColor: '#eee',
    shadowColor: '#000',
    shadowOpacity: 0.07,
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 10,
    elevation: 3,
  },
  photo: { width: '100%', height: '100%' },
  photoOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  photoLabel: { color: '#fff', fontWeight: '700', fontSize: 13 },
  latestBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: '#1E3A4B',
    borderRadius: 10,
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  latestText: { color: '#fff', fontSize: 10, fontWeight: '700' },
  fab: {
    position: 'absolute',
    bottom: 100,
    right: 24,
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#1E3A4B',
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#1E3A4B',
    shadowOpacity: 0.4,
    shadowOffset: { width: 0, height: 6 },
    shadowRadius: 12,
    elevation: 8,
  },
});
