import React from 'react';
import { Alert, Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';
import { useAuth } from '../context/AuthContext';
import { useWishlist } from '../context/WishlistContext';
import AppButton from '../components/AppButton';

export default function ProfileScreen() {
  const { user, signOut } = useAuth();
  const { count, clearWishlist } = useWishlist();

  function confirmLogout() {
    Alert.alert('Keluar', 'Yakin ingin keluar dari akun?', [
      { text: 'Batal', style: 'cancel' },
      { text: 'Keluar', style: 'destructive', onPress: () => signOut() },
    ]);
  }

  const initial = (user?.name || 'U').trim().charAt(0).toUpperCase();

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Profil</Text>
      </View>

      <View style={styles.card}>
        {user?.image ? (
          <Image source={{ uri: user.image }} style={styles.avatarImg} />
        ) : (
          <View style={styles.avatar}>
            <Text style={styles.avatarText}>{initial}</Text>
          </View>
        )}
        <Text style={styles.name}>{user?.name || 'Pengguna'}</Text>
        <Text style={styles.email}>{user?.email}</Text>
        <View style={styles.badge}>
          <Ionicons
            name={user?.source === 'api' ? 'cloud-outline' : 'phone-portrait-outline'}
            size={13}
            color={colors.primary}
          />
          <Text style={styles.badgeText}>
            {user?.source === 'api' ? 'Login via API DummyJSON' : 'Akun lokal'}
          </Text>
        </View>
      </View>

      <View style={styles.statsRow}>
        <View style={styles.statBox}>
          <Ionicons name="heart" size={22} color={colors.danger} />
          <Text style={styles.statNumber}>{count}</Text>
          <Text style={styles.statLabel}>Wishlist</Text>
        </View>
        <View style={styles.statBox}>
          <Ionicons name="cube-outline" size={22} color={colors.accent} />
          <Text style={styles.statNumber}>0</Text>
          <Text style={styles.statLabel}>Pesanan</Text>
        </View>
        <View style={styles.statBox}>
          <Ionicons name="star" size={22} color={colors.star} />
          <Text style={styles.statNumber}>5.0</Text>
          <Text style={styles.statLabel}>Rating</Text>
        </View>
      </View>

      <View style={styles.menu}>
        <MenuItem icon="person-outline" label="Edit Profil" />
        <MenuItem icon="location-outline" label="Alamat Pengiriman" />
        <MenuItem icon="settings-outline" label="Pengaturan" />
        <MenuItem
          icon="trash-outline"
          label="Kosongkan Wishlist"
          onPress={() =>
            Alert.alert('Kosongkan Wishlist', 'Hapus semua produk dari wishlist?', [
              { text: 'Batal', style: 'cancel' },
              { text: 'Hapus', style: 'destructive', onPress: () => clearWishlist() },
            ])
          }
        />
      </View>

      <View style={styles.logoutWrap}>
        <AppButton title="Keluar" variant="outline" icon="log-out-outline" onPress={confirmLogout} />
      </View>
    </SafeAreaView>
  );
}

// Baris menu sederhana yang bisa ditekan.
function MenuItem({ icon, label, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.menuItem, pressed && { opacity: 0.7 }]}
    >
      <Ionicons name={icon} size={20} color={colors.text} />
      <Text style={styles.menuLabel}>{label}</Text>
      <Ionicons name="chevron-forward" size={18} color={colors.textLight} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  header: { paddingHorizontal: 16, paddingTop: 10, paddingBottom: 4 },
  headerTitle: { fontSize: 22, fontWeight: '800', color: colors.text },
  card: {
    alignItems: 'center',
    backgroundColor: colors.surface,
    marginHorizontal: 16,
    marginTop: 10,
    borderRadius: 18,
    padding: 22,
    borderWidth: 1,
    borderColor: colors.border,
  },
  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarImg: { width: 84, height: 84, borderRadius: 42, backgroundColor: colors.primaryLight },
  avatarText: { color: colors.white, fontSize: 34, fontWeight: '800' },
  name: { fontSize: 19, fontWeight: '800', color: colors.text, marginTop: 12 },
  email: { fontSize: 14, color: colors.textMuted, marginTop: 2 },
  badge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primaryLight,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    marginTop: 10,
  },
  badgeText: { color: colors.primary, fontSize: 12, fontWeight: '700', marginLeft: 5 },
  statsRow: {
    flexDirection: 'row',
    marginHorizontal: 16,
    marginTop: 14,
    gap: 12,
  },
  statBox: {
    flex: 1,
    backgroundColor: colors.surface,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  statNumber: { fontSize: 18, fontWeight: '800', color: colors.text, marginTop: 6 },
  statLabel: { fontSize: 12, color: colors.textMuted, marginTop: 2 },
  menu: { marginHorizontal: 16, marginTop: 16 },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: colors.border,
  },
  menuLabel: { flex: 1, fontSize: 15, color: colors.text, marginLeft: 12, fontWeight: '500' },
  logoutWrap: { marginHorizontal: 16, marginTop: 'auto', marginBottom: 16 },
});
