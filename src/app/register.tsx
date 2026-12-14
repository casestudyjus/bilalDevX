import { Link } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { HomeHeader } from '@/components/home/home-header';

const countries = ['Uzbekistan', 'Russia', 'United States', 'India', 'Afganistan'];

export default function RegisterScreen() {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [gender, setGender] = useState<'Male' | 'Female'>('Male');
  const [city, setCity] = useState('');
  const [country, setCountry] = useState('United States');
  const [countryOpen, setCountryOpen] = useState(false);
  const [password, setPassword] = useState('');
  const [repeatPassword, setRepeatPassword] = useState('');
  const [message, setMessage] = useState('');

  function handleRegister() {
    if (!firstName.trim() || !lastName.trim() || !email.trim() || !city.trim() || !password || !repeatPassword) {
      setMessage('Please complete all fields.');
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setMessage('Please enter a valid email address.');
    } else if (password !== repeatPassword) {
      setMessage('Passwords do not match.');
    } else {
      setMessage('Registration is not available yet.');
    }
  }

  return <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
    <ScrollView contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
      <HomeHeader />
      <View style={styles.section}>
        <View style={styles.card}>
          <Text style={styles.title}>Sign up</Text>
          <View style={styles.row}>
            <View style={styles.column}><Text style={styles.label}>First name</Text><TextInput accessibilityLabel="First name" autoComplete="given-name" style={styles.input} value={firstName} onChangeText={setFirstName} /></View>
            <View style={styles.column}><Text style={styles.label}>Last name</Text><TextInput accessibilityLabel="Last name" autoComplete="family-name" style={styles.input} value={lastName} onChangeText={setLastName} /></View>
          </View>
          <View style={styles.group}><Text style={styles.label}>Email</Text><TextInput accessibilityLabel="Email" autoCapitalize="none" autoComplete="email" keyboardType="email-address" style={styles.input} value={email} onChangeText={setEmail} /><Text style={styles.hint}>We&apos;ll never share your email with anyone else.</Text></View>
          <View accessibilityRole="radiogroup" style={styles.genderRow}>{(['Male', 'Female'] as const).map(option => <Pressable key={option} accessibilityRole="radio" accessibilityState={{ checked: gender === option }} onPress={() => setGender(option)} style={styles.radioLabel}><View style={[styles.radio, gender === option && styles.radioSelected]}>{gender === option && <View style={styles.radioDot} />}</View><Text style={styles.text}>{option}</Text></Pressable>)}</View>
          <View style={styles.row}>
            <View style={styles.column}><Text style={styles.label}>City</Text><TextInput accessibilityLabel="City" style={styles.input} value={city} onChangeText={setCity} /></View>
            <View style={styles.column}><Text style={styles.label}>Country</Text><Pressable accessibilityRole="button" accessibilityLabel={`Country: ${country}`} accessibilityState={{ expanded: countryOpen }} onPress={() => setCountryOpen(value => !value)} style={styles.select}><Text style={styles.text}>{country}</Text><Text style={styles.arrow}>▾</Text></Pressable>{countryOpen && <View style={styles.options}>{countries.map(option => <Pressable key={option} accessibilityRole="button" accessibilityState={{ selected: country === option }} onPress={() => { setCountry(option); setCountryOpen(false); }} style={styles.option}><Text style={styles.text}>{option}</Text></Pressable>)}</View>}</View>
          </View>
          <View style={styles.row}>
            <View style={styles.column}><Text style={styles.label}>Create password</Text><TextInput accessibilityLabel="Create password" autoComplete="new-password" secureTextEntry style={styles.input} value={password} onChangeText={setPassword} /></View>
            <View style={styles.column}><Text style={styles.label}>Repeat password</Text><TextInput accessibilityLabel="Repeat password" autoComplete="new-password" secureTextEntry style={styles.input} value={repeatPassword} onChangeText={setRepeatPassword} onSubmitEditing={handleRegister} /></View>
          </View>
          <Pressable accessibilityRole="button" onPress={handleRegister} style={({ pressed }) => [styles.register, pressed && styles.pressed]}><Text style={styles.buttonText}>Register</Text></Pressable>
          {!!message && <Text accessibilityRole="alert" style={styles.message}>{message}</Text>}
        </View>
        <Text style={styles.signIn}>Have an account? <Link href="/signin" prefetch style={styles.link}>Log In</Link></Text>
      </View>
      <View style={styles.footer}><View nativeID="signin-footer-content" style={styles.footerContent}><Text style={styles.link}>Terms and conditions</Text><Text style={styles.text}>© Copyright 2019 All rights reserved</Text></View></View>
    </ScrollView>
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' }, scroll: { flexGrow: 1 },
  section: { flex: 1, alignItems: 'center', paddingHorizontal: 16, paddingTop: 80, paddingBottom: 80 },
  card: { width: '100%', maxWidth: 520, borderWidth: 1, borderColor: '#e4e4e4', borderRadius: 4, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: '500', color: '#212529', marginBottom: 24 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 }, column: { flex: 1, minWidth: 140, marginBottom: 16 }, group: { marginBottom: 16 },
  label: { color: '#212529', fontSize: 16, marginBottom: 8 }, text: { color: '#212529', fontSize: 16 },
  input: { height: 38, borderWidth: 1, borderColor: '#ced4da', borderRadius: 4, paddingHorizontal: 12, fontSize: 16, color: '#495057' }, hint: { color: '#6c757d', fontSize: 13, marginTop: 4 },
  genderRow: { flexDirection: 'row', gap: 24, marginBottom: 16 }, radioLabel: { flexDirection: 'row', alignItems: 'center', gap: 8 }, radio: { width: 16, height: 16, borderWidth: 1, borderColor: '#adb5bd', borderRadius: 8, justifyContent: 'center', alignItems: 'center' }, radioSelected: { backgroundColor: '#3167eb', borderColor: '#3167eb' }, radioDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: '#fff' },
  select: { minHeight: 38, borderWidth: 1, borderColor: '#ced4da', borderRadius: 4, paddingHorizontal: 12, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }, arrow: { color: '#495057', fontSize: 16 }, options: { borderWidth: 1, borderColor: '#ced4da', borderRadius: 4, backgroundColor: '#fff', marginTop: 4 }, option: { paddingHorizontal: 12, paddingVertical: 8 },
  register: { minHeight: 38, backgroundColor: '#3167eb', borderRadius: 4, alignItems: 'center', justifyContent: 'center' }, pressed: { opacity: 0.8 }, buttonText: { color: '#fff', fontSize: 16 }, message: { color: '#b52b2b', fontSize: 14, marginTop: 12 },
  signIn: { color: '#212529', textAlign: 'center', fontSize: 16, marginTop: 24 }, link: { color: '#3167eb', fontSize: 16 }, footer: { borderTopWidth: 1, borderColor: '#dee2e6' }, footerContent: { width: '100%', maxWidth: 1140, alignSelf: 'center', paddingHorizontal: 16, paddingVertical: 40, gap: 12 },
});
