// src/screens/student/ToothExplorerScreen.tsx
import React, { useState } from 'react';
import { View, Text, StyleSheet, ActivityIndicator, SafeAreaView, StatusBar } from 'react-native';
import { WebView } from 'react-native-webview';

export default function ToothExplorerScreen() {
  const [loading, setLoading] = useState(true);

  // In a real production app, this URL points to a hosted 3D anatomical tooth GLB/GLTF.
  // For the simulator, we use a generic placeholder from the model-viewer team.
  const MODEL_URL = 'https://modelviewer.dev/shared-assets/models/BrainStem.glb';
  const IOS_MODEL_URL = 'https://modelviewer.dev/shared-assets/models/BrainStem.usdz';

  const htmlContent = `
    <!DOCTYPE html>
    <html>
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1">
        <script type="module" src="https://ajax.googleapis.com/ajax/libs/model-viewer/3.3.0/model-viewer.min.js"></script>
        <style>
          body { margin: 0; padding: 0; background-color: #F7F8FA; display: flex; justify-content: center; align-items: center; height: 100vh; }
          model-viewer { width: 100%; height: 100%; outline: none; }
        </style>
      </head>
      <body>
        <model-viewer 
          src="${MODEL_URL}" 
          ios-src="${IOS_MODEL_URL}" 
          alt="A 3D anatomical model" 
          auto-rotate 
          camera-controls
          shadow-intensity="1">
        </model-viewer>
      </body>
    </html>
  `;
  // Note: Currently using the Astronaut model as a placeholder because a dedicated public 3D Tooth GLTF URL isn't guaranteed to be stable.
  // In production, you would replace the 'src' above with a URL to a real 3D tooth model hosted on your Firebase Storage.

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <StatusBar barStyle="dark-content" />
      <View style={styles.header}>
        <Text style={styles.title}>3D Tooth Explorer</Text>
        <Text style={styles.subtitle}>Interact to rotate and zoom</Text>
      </View>
      <View style={styles.viewerContainer}>
        {loading && (
          <View style={styles.loader}>
            <ActivityIndicator size="large" color="#00B8A9" />
            <Text style={styles.loadingText}>Loading 3D Model...</Text>
          </View>
        )}
        <WebView
          source={{ html: htmlContent }}
          style={styles.webview}
          onLoadEnd={() => setLoading(false)}
          scrollEnabled={false}
          bounces={false}
          showsHorizontalScrollIndicator={false}
          showsVerticalScrollIndicator={false}
        />
      </View>
      <View style={styles.infoBox}>
        <Text style={styles.infoTitle}>Anatomy Notes</Text>
        <Text style={styles.infoText}>
          Swipe to rotate the 3D structure. Pinch to zoom in on specific roots or the crown.
        </Text>
        <Text style={[styles.infoText, { marginTop: 8, fontStyle: 'italic', color: '#999' }]}>
          Note: Currently displaying a biological placeholder (BrainStem) due to GLB hosting limits in dev mode.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F7F8FA' },
  header: { padding: 20, paddingBottom: 10 },
  title: { fontSize: 24, fontWeight: '700', color: '#111' },
  subtitle: { fontSize: 14, color: '#666', marginTop: 4 },
  viewerContainer: {
    flex: 1,
    margin: 20,
    borderRadius: 24,
    overflow: 'hidden',
    backgroundColor: '#E2E8F0',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  webview: { flex: 1, backgroundColor: 'transparent' },
  loader: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F7F8FA',
    zIndex: 1,
  },
  loadingText: { marginTop: 10, color: '#666', fontWeight: '500' },
  infoBox: {
    marginHorizontal: 20,
    marginBottom: 100, // Leave room for tab bar
    padding: 16,
    backgroundColor: '#fff',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  infoTitle: { fontSize: 16, fontWeight: '700', color: '#111', marginBottom: 8 },
  infoText: { fontSize: 14, color: '#444', lineHeight: 22 },
});
