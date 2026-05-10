import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, ActivityIndicator, KeyboardAvoidingView, Platform } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { PublicStackParamList } from '../../navigation/types';
import { useAuthStore } from '../../store/authStore';
import { authApi } from '../../services/api';
import { colors, typography, spacing, radius, shadows } from '../../theme/tokens';

export default function LoginScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<PublicStackParamList>>();
  const { setAuth } = useAuthStore();
  
  const [email, setEmail] = useState('admin@careroute.com');
  const [password, setPassword] = useState('SecurePass123');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await authApi.login(email, password);
      await setAuth(response.token, response.user);
    } catch (err: any) {
      setError(err.response?.data?.error || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView 
        style={{ flex: 1 }} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.container}>
          <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.backText}>← Back</Text>
          </TouchableOpacity>

          <View style={styles.content}>
            <Text style={styles.title}>Clinician Portal</Text>
            <Text style={styles.subtitle}>Sign in to manage intakes and review care paths.</Text>

            <View style={styles.form}>
              <View style={styles.inputGroup}>
                <Text style={styles.label}>Email Address</Text>
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  placeholder="name@clinic.com"
                  placeholderTextColor={colors.text.secondary}
                />
              </View>

              <View style={styles.inputGroup}>
                <Text style={styles.label}>Password</Text>
                <TextInput
                  style={styles.input}
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  placeholder="••••••••"
                  placeholderTextColor={colors.text.secondary}
                />
              </View>

              {error ? <Text style={styles.errorText}>{error}</Text> : null}

              <TouchableOpacity 
                style={[styles.btn, loading && styles.btnDisabled]} 
                onPress={handleLogin}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" />
                ) : (
                  <Text style={styles.btnText}>Sign In</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.background },
  container: { flex: 1, padding: spacing.lg },
  backBtn: { marginBottom: spacing.xl, paddingVertical: spacing.xs },
  backText: { color: colors.text.secondary, fontFamily: typography.fontFamily.body, fontSize: typography.size.body },
  content: { flex: 1, justifyContent: 'center', paddingBottom: spacing.huge },
  title: { 
    fontSize: typography.size.h2, 
    fontFamily: typography.fontFamily.heading, 
    color: colors.text.primary, 
    marginBottom: spacing.xs 
  },
  subtitle: { 
    fontSize: typography.size.body, 
    fontFamily: typography.fontFamily.body,
    color: colors.text.secondary, 
    marginBottom: spacing.xxl 
  },
  form: { gap: spacing.lg },
  inputGroup: { gap: spacing.xs },
  label: { 
    fontSize: typography.size.small, 
    fontFamily: typography.fontFamily.bodyBold,
    color: colors.text.primary 
  },
  input: {
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: radius.md,
    padding: spacing.md,
    fontSize: typography.size.body,
    fontFamily: typography.fontFamily.body,
    color: colors.text.primary,
  },
  btn: {
    backgroundColor: colors.primary,
    borderRadius: radius.md,
    padding: spacing.lg,
    alignItems: 'center',
    marginTop: spacing.md,
    ...shadows.md,
  },
  btnDisabled: { opacity: 0.7 },
  btnText: { 
    color: '#fff', 
    fontSize: typography.size.body, 
    fontFamily: typography.fontFamily.bodyBold 
  },
  errorText: { 
    color: colors.triage.red, 
    fontSize: typography.size.small, 
    fontFamily: typography.fontFamily.body,
    marginTop: spacing.xs 
  },
});

