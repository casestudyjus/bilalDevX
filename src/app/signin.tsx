import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HomeHeader } from '@/components/home/home-header';

export default function SignInScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');

  function handleLogin() {
    if (!email.trim() || !password) {
      setMessage('Please enter your email address and password.');
      return;
    }
    setMessage('Sign in is not available yet.');
  }

  return (
    <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
      <ScrollView contentContainerStyle={styles.scrollContent} keyboardShouldPersistTaps="handled">
        <HomeHeader />
        <View style={styles.section}>
          <View style={styles.card}>
            <Text style={styles.title}>Sign in</Text>
            <TextInput
              accessibilityLabel="Email Address"
              autoCapitalize="none"
              autoComplete="email"
              keyboardType="email-address"
              placeholder="Email Address"
              placeholderTextColor="#6c757d"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
            />
            <TextInput
              accessibilityLabel="Password"
              autoComplete="current-password"
              placeholder="Password"
              placeholderTextColor="#6c757d"
              secureTextEntry
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              onSubmitEditing={handleLogin}
            />
            <Text style={styles.forgot}>Forgot password?</Text>
            <Pressable accessibilityRole="button" onPress={handleLogin} style={({ pressed }) => [styles.login, pressed && styles.pressed]}>
              <Text style={styles.loginText}>Login</Text>
            </Pressable>
            {!!message && <Text accessibilityRole="alert" style={styles.message}>{message}</Text>}
          </View>
          <Text style={styles.signUp}>Don&apos;t have account? <Link href="/register" prefetch style={styles.link}>Sign up</Link></Text>
          <Link href="/dashboard" prefetch style={styles.sampleLink}>View sample dashboard</Link>
        </View>
        <View style={styles.footer}>
          <View nativeID="signin-footer-content" style={styles.footerContent}>
            <Text style={styles.link}>Terms and conditions</Text>
            <Text style={styles.copyright}>© Copyright 2019 All rights reserved</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  scrollContent: { flexGrow: 1 },
  section: { flex: 1, alignItems: 'center', paddingHorizontal: 16, paddingTop: 100, paddingBottom: 80 },
  card: { width: '100%', maxWidth: 380, borderWidth: 1, borderColor: '#e4e4e4', borderRadius: 4, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '500', color: '#212529', marginBottom: 24 },
  input: { height: 38, borderWidth: 1, borderColor: '#ced4da', borderRadius: 4, paddingHorizontal: 12, fontSize: 16, color: '#495057', marginBottom: 16 },
  forgot: { color: '#3167eb', alignSelf: 'flex-end', fontSize: 16, marginBottom: 16 },
  login: { minHeight: 38, backgroundColor: '#3167eb', borderRadius: 4, alignItems: 'center', justifyContent: 'center' },
  pressed: { opacity: 0.8 },
  loginText: { color: '#fff', fontSize: 16 },
  message: { color: '#b52b2b', fontSize: 14, marginTop: 12 },
  signUp: { color: '#212529', textAlign: 'center', fontSize: 16, marginTop: 24 },
  sampleLink: { color: '#3167eb', fontSize: 14, marginTop: 12 },
  link: { color: '#3167eb', fontSize: 16 },
  footer: { borderTopWidth: 1, borderColor: '#dee2e6' },
  footerContent: { width: '100%', maxWidth: 1140, alignSelf: 'center', paddingHorizontal: 16, paddingVertical: 40, gap: 12 },
  copyright: { color: '#212529', fontSize: 16 },
});
