import React, { useState } from 'react';
import {
  View,
  TextInput,
  Pressable,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Lock, Mail, User, Store } from 'lucide-react-native';

import { AppText } from '../../../components/ui';
import { useAuthStore } from '../store/auth.store';

export default function SignUpScreen({ navigation }: any) {
  const register = useAuthStore((s) => s.register);
  const isLoading = useAuthStore((s) => s.isLoading);
  const error = useAuthStore((s) => s.error);

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [organizationName, setOrganizationName] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [localError, setLocalError] = useState<string | null>(null);

  const isFormValid =
    firstName.trim() &&
    lastName.trim() &&
    email.trim() &&
    organizationName.trim() &&
    password.length >= 8 &&
    password === confirmPassword;

  const handleSignUp = async () => {
    setLocalError(null);

    if (password.length < 8) {
      setLocalError('Password must be at least 8 characters');
      return;
    }
    if (password !== confirmPassword) {
      setLocalError('Passwords do not match');
      return;
    }

    try {
      await register({
        organizationName: organizationName.trim(),
        email: email.trim().toLowerCase(),
        password,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
      });
      // ✅ Auto-redirect : AppNavigator bascule car isAuthenticated devient true
    } catch {
      // L'erreur est déjà dans le store, on l'affiche via `displayError`
    }
  };

  const displayError = localError || error;

  return (
    <SafeAreaView className="flex-1 bg-[#F8FAF5]" edges={['top']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        className="flex-1"
      >
        {/* Header */}
        <View className="flex-row items-center px-4 h-14 bg-white border-b border-[#E5E7EB]">
          <Pressable
            onPress={() => navigation.goBack()}
            className="h-10 w-10 items-center justify-center rounded-full"
          >
            <ArrowLeft size={23} color="#14532D" />
          </Pressable>
          <AppText variant="titleMd" color="primary" className="ml-2">
            Create Account
          </AppText>
        </View>

        <ScrollView
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={{
            paddingHorizontal: 24,
            paddingTop: 24,
            paddingBottom: 40,
          }}
        >
          <AppText variant="headlineMd" color="primary">
            Join StockManager
          </AppText>
          <AppText variant="bodyMd" color="textSecondary" className="mt-2 mb-6">
            Create your account and start managing your inventory.
          </AppText>

          {/* --- PERSONAL INFO --- */}
          <AppText variant="labelMd" color="textSecondary" className="mb-3">
            PERSONAL INFORMATION
          </AppText>

          <View className="mb-6 gap-3">
            {/* First + Last name côte à côte */}
            <View className="flex-row gap-3">
              <View className="flex-1">
                <AppText variant="labelMd" color="textSecondary" className="mb-2">
                  FIRST NAME
                </AppText>
                <View className="h-[48px] bg-white border border-[#E5E7EB] rounded-[10px] flex-row items-center px-3">
                  <User size={18} color="#6B7280" />
                  <TextInput
                    value={firstName}
                    onChangeText={setFirstName}
                    placeholder="Jane"
                    placeholderTextColor="#9CA3AF"
                    className="flex-1 ml-2 text-[15px] text-[#1F2937]"
                  />
                </View>
              </View>
              <View className="flex-1">
                <AppText variant="labelMd" color="textSecondary" className="mb-2">
                  LAST NAME
                </AppText>
                <View className="h-[48px] bg-white border border-[#E5E7EB] rounded-[10px] flex-row items-center px-3">
                  <User size={18} color="#6B7280" />
                  <TextInput
                    value={lastName}
                    onChangeText={setLastName}
                    placeholder="Doe"
                    placeholderTextColor="#9CA3AF"
                    className="flex-1 ml-2 text-[15px] text-[#1F2937]"
                  />
                </View>
              </View>
            </View>

            {/* Email */}
            <View>
              <AppText variant="labelMd" color="textSecondary" className="mb-2">
                EMAIL
              </AppText>
              <View className="h-[48px] bg-white border border-[#E5E7EB] rounded-[10px] flex-row items-center px-4">
                <Mail size={18} color="#6B7280" />
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="manager@store.com"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  autoCorrect={false}
                  className="flex-1 ml-2 text-[15px] text-[#1F2937]"
                />
              </View>
            </View>
          </View>

          {/* --- STORE INFO --- */}
          <AppText variant="labelMd" color="textSecondary" className="mb-3">
            STORE INFORMATION
          </AppText>

          <View className="mb-6">
            <AppText variant="labelMd" color="textSecondary" className="mb-2">
              STORE NAME
            </AppText>
            <View className="h-[48px] bg-white border border-[#E5E7EB] rounded-[10px] flex-row items-center px-4">
              <Store size={18} color="#6B7280" />
              <TextInput
                value={organizationName}
                onChangeText={setOrganizationName}
                placeholder="Botanical Store"
                placeholderTextColor="#9CA3AF"
                className="flex-1 ml-2 text-[15px] text-[#1F2937]"
              />
            </View>
            <AppText variant="bodySm" color="textSecondary" className="mt-2">
              You will be the admin of this store.
            </AppText>
          </View>

          {/* --- SECURITY --- */}
          <AppText variant="labelMd" color="textSecondary" className="mb-3">
            SECURITY
          </AppText>

          <View className="mb-4 gap-3">
            {/* Password */}
            <View>
              <AppText variant="labelMd" color="textSecondary" className="mb-2">
                PASSWORD
              </AppText>
              <View className="h-[48px] bg-white border border-[#E5E7EB] rounded-[10px] flex-row items-center px-4">
                <Lock size={18} color="#6B7280" />
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="Min. 8 characters"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry
                  className="flex-1 ml-2 text-[15px] text-[#1F2937]"
                />
              </View>
            </View>

            {/* Confirm password */}
            <View>
              <AppText variant="labelMd" color="textSecondary" className="mb-2">
                CONFIRM PASSWORD
              </AppText>
              <View
                className={`h-[48px] bg-white border rounded-[10px] flex-row items-center px-4 ${
                  confirmPassword && password !== confirmPassword
                    ? 'border-[#DC2626]'
                    : 'border-[#E5E7EB]'
                }`}
              >
                <Lock size={18} color="#6B7280" />
                <TextInput
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  placeholder="Repeat password"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry
                  className="flex-1 ml-2 text-[15px] text-[#1F2937]"
                />
              </View>
              {confirmPassword && password !== confirmPassword && (
                <AppText variant="bodySm" style={{ color: '#DC2626', marginTop: 4 }}>
                  Passwords do not match
                </AppText>
              )}
            </View>
          </View>

          {/* Erreur (locale ou backend) */}
          {displayError && (
            <View className="p-3 bg-[#FEE2E2] rounded-lg border border-[#FCA5A5] mb-4">
              <AppText variant="bodySm" style={{ color: '#DC2626' }}>
                {displayError}
              </AppText>
            </View>
          )}

          {/* Submit */}
          <Pressable
            onPress={handleSignUp}
            disabled={!isFormValid || isLoading}
            className={`items-center justify-center rounded-[12px] border-2 border-white shadow-md ${
              !isFormValid || isLoading ? 'bg-gray-300' : 'bg-[#14532D]'
            }`}
            style={{ height: 52 }}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <AppText variant="labelLg" color="textInverse">
                Create Account
              </AppText>
            )}
          </Pressable>

          {/* Lien vers Sign In */}
          <View className="flex-row items-center justify-center mt-6">
            <AppText variant="bodySm" color="textSecondary">
              Already have an account?{' '}
            </AppText>
            <Pressable onPress={() => navigation.goBack()}>
              <AppText variant="labelLg" color="primary">
                Sign In
              </AppText>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}