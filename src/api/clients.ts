import axios, { AxiosError, InternalAxiosRequestConfig } from 'axios';
import * as SecureStore from 'expo-secure-store';
import Constants from 'expo-constants';
import { Platform } from 'react-native';

/**
 * Détecte automatiquement l'URL du backend.
 *
 * - Expo Go sur téléphone physique : utilise l'IP du serveur Metro (= IP du PC)
 * - Émulateur Android : 10.0.2.2 (alias du localhost du PC)
 * - iOS Simulator / Web : localhost
 */
const getBaseURL = (): string => {
  // 📱 Expo Go sur téléphone physique : hostUri ressemble à "192.168.1.42:8081"
  const hostUri = Constants.expoConfig?.hostUri;
  
  if (hostUri) {
    const ip = hostUri.split(':')[0];
    // Si c'est un vrai téléphone, l'IP sera celle du PC (ex: 192.168.x.x)
    // Sur émulateur Android, l'IP peut être 10.0.2.2 ou une IP locale
    return `http://${ip}:8080`;
  }

  // Fallback selon la plateforme
  if (Platform.OS === 'android') {
    return 'http://10.0.2.2:8080';   // Émulateur Android
  }
  return 'http://localhost:8080';    // iOS Simulator / Web
};

export const API_BASE_URL = getBaseURL();

console.log('🌐 API Base URL:', API_BASE_URL);

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
});

// ✅ Interceptor 1 : ajoute le JWT
apiClient.interceptors.request.use(async (config: InternalAxiosRequestConfig) => {
  const token = await SecureStore.getItemAsync('accessToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ✅ Interceptor 2 : gère les 401 (refresh token)
apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;
      try {
        const refreshToken = await SecureStore.getItemAsync('refreshToken');
        if (!refreshToken) throw new Error('No refresh token');

        const { data } = await axios.post(`${API_BASE_URL}/api/v1/auth/refresh`, {
          refreshToken,
        });

        await SecureStore.setItemAsync('accessToken', data.accessToken);
        await SecureStore.setItemAsync('refreshToken', data.refreshToken);

        originalRequest.headers.Authorization = `Bearer ${data.accessToken}`;
        return apiClient(originalRequest);
      } catch (refreshError) {
        await SecureStore.deleteItemAsync('accessToken');
        await SecureStore.deleteItemAsync('refreshToken');
        await SecureStore.deleteItemAsync('user');
        const { useAuthStore } = await import('../features/auth/store/auth.store');
        useAuthStore.getState().logout();
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

// 🐛 Logs pour debug
apiClient.interceptors.request.use((config) => {
  console.log('🟢 [API REQUEST]', config.method?.toUpperCase(), `${config.baseURL}${config.url}`);
  return config;
});

apiClient.interceptors.response.use(
  (response) => {
    console.log('✅ [API RESPONSE]', response.status, response.config.url);
    return response;
  },
  (error) => {
    console.log('❌ [API ERROR]', {
      message: error.message,
      code: error.code,
      status: error.response?.status,
      url: `${error.config?.baseURL}${error.config?.url}`,
      data: error.response?.data,
    });
    return Promise.reject(error);
  }
);