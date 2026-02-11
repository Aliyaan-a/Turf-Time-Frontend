import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { SafeAreaView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import Button from '../../components/ui/Button';
import Input from '../../components/ui/Input';

export default function LoginScreen() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    
    setTimeout(() => {
      setLoading(false);
      
      // FIXED navigation to Home page
      router.replace('/(tabs)');
    }, 1500);
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>WELCOME TO THE CLUB</Text>
          </View>
          <Text style={styles.title}>
            TURF <Text style={styles.titleAccent}>TIME.</Text>
          </Text>
          <Text style={styles.subtitle}>THE TURF ECOSYSTEM</Text>
        </View>

        {/* Form */}
        <View style={styles.form}>
          <Input
            label="Email Address"
            value={email}
            onChangeText={setEmail}
            placeholder="your@email.com"
            keyboardType="email-address"
          />
          <Input
            label="Password"
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            secureTextEntry
          />

          <Button
            title="Enter Arena"
            onPress={handleLogin}
            loading={loading}
            disabled={!email || !password}
          />

          <TouchableOpacity
            style={styles.linkContainer}
            onPress={() => router.push('/(auth)/signup')}
          >
            <Text style={styles.linkText}>
              DON&apos;T HAVE AN ACCOUNT? <Text style={styles.linkAccent}>JOIN NOW</Text>
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#020617',
  },
  content: {
    flex: 1,
    paddingHorizontal: 32,
    justifyContent: 'center',
  },
  header: {
    alignItems: 'center',
    marginBottom: 64,
  },
  badge: {
    backgroundColor: '#a3e635',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 16,
    marginBottom: 16,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#020617',
    letterSpacing: 2,
  },
  title: {
    fontSize: 72,
    fontWeight: '900',
    color: '#ffffff',
    letterSpacing: -3,
    fontStyle: 'italic',
  },
  titleAccent: {
    color: '#a3e635',
  },
  subtitle: {
    fontSize: 10,
    fontWeight: '900',
    color: '#64748b',
    letterSpacing: 4,
    marginTop: 8,
  },
  form: {
    gap: 24,
  },
  linkContainer: {
    marginTop: 16,
    alignItems: 'center',
  },
  linkText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#64748b',
    letterSpacing: 2,
  },
  linkAccent: {
    color: '#a3e635',
  },
});
