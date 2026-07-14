import React, { useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors } from '../theme/colors';
import { useAuth } from '../context/AuthContext';
import AppTextInput from '../components/AppTextInput';
import AppButton from '../components/AppButton';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function LoginScreen({ navigation }) {
  const { signIn, signInWithApi, submitting, demoAccount } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});

  // Validasi form sebelum dikirim.
  function validate() {
    const e = {};
    if (!email.trim()) e.email = 'Email wajib diisi.';
    else if (!EMAIL_REGEX.test(email.trim())) e.email = 'Format email tidak valid.';

    if (!password) e.password = 'Password wajib diisi.';
    else if (password.length < 6) e.password = 'Password minimal 6 karakter.';

    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleLogin() {
    if (!validate()) return;
    try {
      await signIn({ email, password });
      // Jika sukses, navigasi berpindah otomatis (lihat RootNavigator).
    } catch (err) {
      Alert.alert('Gagal Masuk', err.message);
    }
  }

  // Login cepat memakai API DummyJSON (menunjukkan networking sungguhan).
  async function handleApiLogin() {
    try {
      await signInWithApi({ username: 'emilys', password: 'emilyspass' });
    } catch (err) {
      Alert.alert('Gagal Masuk (API)', err.message);
    }
  }

  function fillDemo() {
    setEmail(demoAccount.email);
    setPassword(demoAccount.password);
    setErrors({});
  }

  return (
    <SafeAreaView style={styles.safe} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Logo & judul */}
          <View style={styles.logoWrap}>
            <View style={styles.logoCircle}>
              <Ionicons name="bag-handle" size={34} color={colors.white} />
            </View>
            <Text style={styles.appName}>KampusMarket</Text>
            <Text style={styles.tagline}>Jual-beli barang bekas mahasiswa</Text>
          </View>

          <Text style={styles.heading}>Masuk</Text>
          <Text style={styles.subheading}>Selamat datang kembali! Silakan masuk untuk melanjutkan.</Text>

          <AppTextInput
            label="Email"
            icon="mail-outline"
            placeholder="nama@email.com"
            keyboardType="email-address"
            value={email}
            onChangeText={setEmail}
            error={errors.email}
          />

          <AppTextInput
            label="Password"
            icon="lock-closed-outline"
            placeholder="Minimal 6 karakter"
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            error={errors.password}
          />

          <AppButton
            title="Masuk"
            onPress={handleLogin}
            loading={submitting}
            style={styles.mt8}
          />

          <View style={styles.dividerRow}>
            <View style={styles.line} />
            <Text style={styles.dividerText}>atau</Text>
            <View style={styles.line} />
          </View>

          <AppButton
            title="Masuk dengan Akun Demo (API DummyJSON)"
            variant="outline"
            icon="cloud-outline"
            onPress={handleApiLogin}
            loading={submitting}
          />

          <Pressable onPress={fillDemo} style={styles.demoHint}>
            <Ionicons name="information-circle-outline" size={16} color={colors.textMuted} />
            <Text style={styles.demoHintText}>
              Isi akun demo lokal ({demoAccount.email} / {demoAccount.password})
            </Text>
          </Pressable>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Belum punya akun? </Text>
            <Pressable onPress={() => navigation.navigate('Register')}>
              <Text style={styles.link}>Daftar sekarang</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  flex: { flex: 1 },
  scroll: { padding: 24, paddingBottom: 40 },
  logoWrap: { alignItems: 'center', marginTop: 12, marginBottom: 24 },
  logoCircle: {
    width: 72,
    height: 72,
    borderRadius: 22,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  appName: { fontSize: 24, fontWeight: '800', color: colors.text },
  tagline: { fontSize: 13, color: colors.textMuted, marginTop: 2 },
  heading: { fontSize: 22, fontWeight: '800', color: colors.text },
  subheading: { fontSize: 14, color: colors.textMuted, marginTop: 4, marginBottom: 20 },
  mt8: { marginTop: 8 },
  dividerRow: { flexDirection: 'row', alignItems: 'center', marginVertical: 18 },
  line: { flex: 1, height: 1, backgroundColor: colors.border },
  dividerText: { marginHorizontal: 12, color: colors.textLight, fontSize: 13 },
  demoHint: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 14,
  },
  demoHintText: { color: colors.textMuted, fontSize: 12.5, marginLeft: 5 },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 28,
  },
  footerText: { color: colors.textMuted, fontSize: 14 },
  link: { color: colors.primary, fontSize: 14, fontWeight: '700' },
});
