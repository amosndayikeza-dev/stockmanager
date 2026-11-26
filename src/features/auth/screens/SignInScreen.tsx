import React, { useState } from 'react';
import { View, TextInput, Pressable, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArrowLeft, Lock, Mail } from 'lucide-react-native';
import { AppText } from '../../../components/ui';
import { useAuthStore } from '../store/auth.store';

export default function SignInScreen({ navigation }: any) {
  const login = useAuthStore((s) => s.login);
  const isLoading = useAuthStore((s) => s.isLoading);
  const error = useAuthStore((s) => s.error);

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    try {
      await login({ email: email.trim(), password });
      // La navigation bascule automatiquement grâce à useAuthStore dans AppNavigator
    } catch {
      // L'erreur est déjà dans le store, on peut l'afficher
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F8FAF5]">
      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'} className="flex-1">
        <View className="flex-row items-center px-4 h-14 bg-white border-b border-[#E5E7EB]">
          <Pressable onPress={() => navigation.goBack()} className="h-10 w-10 items-center justify-center rounded-full">
            <ArrowLeft size={23} color="#14532D" />
          </Pressable>
        </View>

        <View className="flex-1 px-6 pt-10">
          <AppText variant="headlineMd" color="primary">Welcome Back</AppText>
          <AppText variant="bodyMd" color="textSecondary" className="mt-2 mb-8">
            Sign in to manage your store's inventory.
          </AppText>

          <View className="gap-4">
            <View>
              <AppText variant="labelMd" color="textSecondary" className="mb-2">EMAIL</AppText>
              <View className="h-[48px] bg-white border border-[#E5E7EB] rounded-[10px] flex-row items-center px-4">
                <Mail size={20} color="#6B7280" />
                <TextInput
                  value={email}
                  onChangeText={setEmail}
                  placeholder="manager@store.com"
                  placeholderTextColor="#9CA3AF"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  className="flex-1 ml-3 text-[16px] text-[#1F2937]"
                />
              </View>
            </View>

            <View>
              <AppText variant="labelMd" color="textSecondary" className="mb-2">PASSWORD</AppText>
              <View className="h-[48px] bg-white border border-[#E5E7EB] rounded-[10px] flex-row items-center px-4">
                <Lock size={20} color="#6B7280" />
                <TextInput
                  value={password}
                  onChangeText={setPassword}
                  placeholder="••••••••"
                  placeholderTextColor="#9CA3AF"
                  secureTextEntry
                  className="flex-1 ml-3 text-[16px] text-[#1F2937]"
                />
              </View>
            </View>
          </View>

          {/* ✅ Affichage de l'erreur backend */}
          {error && (
            <View className="mt-4 p-3 bg-[#FEE2E2] rounded-lg border border-[#FCA5A5]">
              <AppText variant="bodySm" style={{ color: '#DC2626' }}>{error}</AppText>
            </View>
          )}

          <Pressable
            onPress={handleLogin}
            disabled={!email || !password || isLoading}
            className={`mt-8 items-center justify-center rounded-[12px] border-2 border-white shadow-md ${
              (!email || !password || isLoading) ? 'bg-gray-300' : 'bg-[#14532D]'
            }`}
            style={{ height: 52 }}
          >
            {isLoading ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <AppText variant="labelLg" color="textInverse">Sign In</AppText>
            )}
          </Pressable>

          {/* ✅ Lien vers SignUp - AJOUTÉ ICI */}
          <View className="flex-row items-center justify-center mt-6">
            <AppText variant="bodySm" color="textSecondary">
              Don't have an account?{' '}
            </AppText>
            <Pressable onPress={() => navigation.navigate('SignUp')}>
              <AppText variant="labelLg" color="primary">
                Sign Up
              </AppText>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}