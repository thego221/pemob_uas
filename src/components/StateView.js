import React from 'react';
import { ActivityIndicator, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors } from '../theme/colors';
import AppButton from './AppButton';

/**
 * Tampilan status yang bisa dipakai ulang:
 *  - type="loading" : indikator memuat
 *  - type="error"   : pesan error + tombol "Coba Lagi"
 *  - type="empty"   : pesan data kosong
 */
export default function StateView({ type, message, onRetry }) {
  if (type === 'loading') {
    return (
      <View style={styles.container}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.text}>{message || 'Memuat data...'}</Text>
      </View>
    );
  }

  if (type === 'error') {
    return (
      <View style={styles.container}>
        <Ionicons name="cloud-offline-outline" size={54} color={colors.danger} />
        <Text style={styles.title}>Gagal memuat data</Text>
        <Text style={styles.text}>{message || 'Terjadi kesalahan.'}</Text>
        {onRetry ? (
          <AppButton
            title="Coba Lagi"
            icon="refresh"
            variant="outline"
            onPress={onRetry}
            style={styles.retry}
          />
        ) : null}
      </View>
    );
  }

  // empty
  return (
    <View style={styles.container}>
      <Ionicons name="file-tray-outline" size={54} color={colors.textLight} />
      <Text style={styles.title}>Tidak ada data</Text>
      <Text style={styles.text}>{message || 'Belum ada item untuk ditampilkan.'}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    minHeight: 260,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: colors.text,
    marginTop: 12,
  },
  text: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 6,
    lineHeight: 20,
  },
  retry: {
    marginTop: 18,
    paddingHorizontal: 28,
  },
});
