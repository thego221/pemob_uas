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

export default function RegisterScreen({ navigation }) {
  const { signUp, submitting } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [errors, setErrors] = useState({});

  // Cek kelengkapan & format data sebelum dikirim.
  function validate() {
    const e = {};
    if (!name.trim()) e.name = 'Nama wajib diisi.';
    else if (name.trim().length < 3) e.name = 'Nama minimal 3 karakter.';

    if (!email.trim()) e.email = 'Email wajib diisi.';
    else if (!EMAIL_REGEX.test(email.trim())) e.email = 'Format email tidak valid.';

    if (!password) e.password = 'Password wajib diisi.';
    else if (password.length < 6) e.password = 'Password minimal 6 karakter.';

    if (!confirm) e.confirm = 'Konfirmasi password wajib diisi.';
    else if (confirm !== password) e.confirm = 'Konfirmasi password tidak cocok.';

    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleRegister() {
    if (!validate()) return;
    try {
      await signUp({ name, email, password });
      // Sukses -> otomatis login & pindah ke halaman utama.
    } catch (err) {
      Alert.alert('Gagal Daftar', err.message);
    }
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
          <Pressable onPress={() => navigation.goBack()} style={styles.back} hitSlop={8}>
            <Ionicons name="arrow-back" size={24} color={colors.text} />
          </Pressable>

          <Text style={styles.heading}>Buat Akun</Text>
          <Text style={styles.subheading}>
            Daftar untuk mulai jual-beli di KampusMarket.
          </Text>

          <AppTextInput
            label="Nama Lengkap"
            icon="person-outline"
            placeholder="Nama kamu"
            autoCapitalize="words"
            value={name}
            onChangeText={setName}
            error={errors.name}
          />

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

          <AppTextInput
            label="Konfirmasi Password"
            icon="lock-closed-outline"
            placeholder="Ulangi password"
            secureTextEntry
            value={confirm}
            onChangeText={setConfirm}
            error={errors.confirm}
          />

          <AppButton
            title="Daftar"
            onPress={handleRegister}
            loading={submitting}
            style={styles.mt8}
          />

          <View style={styles.footer}>
            <Text style={styles.footerText}>Sudah punya akun? </Text>
            <Pressable onPress={() => navigation.goBack()}>
              <Text style={styles.link}>Masuk</Text>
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
  back: { marginBottom: 8 },
  heading: { fontSize: 24, fontWeight: '800', color: colors.text, marginTop: 4 },
  subheading: { fontSize: 14, color: colors.textMuted, marginTop: 4, marginBottom: 22 },
  mt8: { marginTop: 8 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  footerText: { color: colors.textMuted, fontSize: 14 },
  link: { color: colors.primary, fontSize: 14, fontWeight: '700' },
});
