import React, { createContext, useContext, useEffect, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { loginRequest } from '../api/api';

// Kunci penyimpanan lokal (AsyncStorage)
const SESSION_KEY = '@kampusmarket/session';
const USERS_KEY = '@kampusmarket/users';

// Akun demo bawaan supaya bisa langsung login tanpa daftar.
const DEMO_ACCOUNT = {
  name: 'Mahasiswa Demo',
  email: 'demo@kampus.market',
  password: 'demo123',
};

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);     // user yang sedang login
  const [booting, setBooting] = useState(true); // sedang memuat sesi tersimpan
  const [submitting, setSubmitting] = useState(false); // proses login/daftar berjalan

  // Saat aplikasi dibuka, coba pulihkan sesi yang tersimpan.
  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(SESSION_KEY);
        if (raw) setUser(JSON.parse(raw));
      } catch (e) {
        // abaikan, anggap belum login
      } finally {
        setBooting(false);
      }
    })();
  }, []);

  // Ambil daftar user terdaftar (termasuk akun demo).
  async function getUsers() {
    try {
      const raw = await AsyncStorage.getItem(USERS_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return [DEMO_ACCOUNT, ...list];
    } catch (e) {
      return [DEMO_ACCOUNT];
    }
  }

  async function persistSession(u) {
    setUser(u);
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(u));
  }

  // Daftar akun baru (disimpan lokal), lalu langsung login.
  async function signUp({ name, email, password }) {
    setSubmitting(true);
    try {
      const emailLower = email.trim().toLowerCase();
      const raw = await AsyncStorage.getItem(USERS_KEY);
      const list = raw ? JSON.parse(raw) : [];

      const exists =
        emailLower === DEMO_ACCOUNT.email ||
        list.some((u) => u.email.toLowerCase() === emailLower);
      if (exists) {
        throw new Error('Email sudah terdaftar. Silakan gunakan email lain atau masuk.');
      }

      const newUser = { name: name.trim(), email: emailLower, password };
      list.push(newUser);
      await AsyncStorage.setItem(USERS_KEY, JSON.stringify(list));

      await persistSession({ name: newUser.name, email: newUser.email, source: 'local' });
    } finally {
      setSubmitting(false);
    }
  }

  // Login dengan akun lokal (email + password).
  async function signIn({ email, password }) {
    setSubmitting(true);
    try {
      const emailLower = email.trim().toLowerCase();
      const users = await getUsers();
      const found = users.find(
        (u) => u.email.toLowerCase() === emailLower && u.password === password
      );
      if (!found) {
        throw new Error('Email atau password salah.');
      }
      await persistSession({ name: found.name, email: found.email, source: 'local' });
    } finally {
      setSubmitting(false);
    }
  }

  // Login memakai API DummyJSON (networking sungguhan).
  async function signInWithApi({ username, password }) {
    setSubmitting(true);
    try {
      const data = await loginRequest({ username, password });
      await persistSession({
        name: `${data.firstName} ${data.lastName}`.trim(),
        email: data.email,
        image: data.image,
        token: data.accessToken,
        source: 'api',
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function signOut() {
    setUser(null);
    await AsyncStorage.removeItem(SESSION_KEY);
  }

  const value = {
    user,
    booting,
    submitting,
    isLoggedIn: !!user,
    demoAccount: DEMO_ACCOUNT,
    signUp,
    signIn,
    signInWithApi,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth harus dipakai di dalam <AuthProvider>');
  return ctx;
}

export default AuthContext;
