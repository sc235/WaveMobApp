import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

const TRANSACTIONS_KEY = '@wave_transactions';
const USER_KEY = '@wave_user';

// In-memory fallback for when native storage fails (prevents crashes)
const memoryStorage: Record<string, string> = {};

export type WaveUser = {
  name?: string;
  phoneNumber: string;
  pin: string;
  createdAt: number;
};

// Internal safe storage helper
const getStorageItem = async (key: string) => {
  try {
    if (Platform.OS === 'web') return localStorage.getItem(key);
    return await AsyncStorage.getItem(key);
  } catch (e: any) {
    if (e?.message?.includes('Native module is null')) {
      console.warn(`AsyncStorage native module missing, using memory for ${key}`);
      return memoryStorage[key] || null;
    }
    throw e;
  }
};

const setStorageItem = async (key: string, value: string) => {
  try {
    if (Platform.OS === 'web') {
      localStorage.setItem(key, value);
    } else {
      await AsyncStorage.setItem(key, value);
    }
  } catch (e: any) {
    if (e?.message?.includes('Native module is null')) {
      console.warn(`AsyncStorage native module missing, using memory for ${key}`);
      memoryStorage[key] = value;
      return;
    }
    throw e;
  }
};

const removeStorageItem = async (key: string) => {
  try {
    if (Platform.OS === 'web') {
      localStorage.removeItem(key);
    } else {
      await AsyncStorage.removeItem(key);
    }
  } catch (e: any) {
    if (e?.message?.includes('Native module is null')) {
      delete memoryStorage[key];
      return;
    }
    throw e;
  }
};

export const storage = {
  saveTransactions: async (transactions: any[]) => {
    try {
      const serializableTransactions = transactions.map(({ icon, ...rest }) => rest);
      await setStorageItem(TRANSACTIONS_KEY, JSON.stringify(serializableTransactions));
    } catch (e) {
      console.error('Error saving transactions', e);
    }
  },

  loadTransactions: async () => {
    try {
      const jsonValue = await getStorageItem(TRANSACTIONS_KEY);
      return jsonValue != null ? JSON.parse(jsonValue) : null;
    } catch (e) {
      console.error('Error loading transactions', e);
      return null;
    }
  },

  clearTransactions: async () => {
    try {
      await removeStorageItem(TRANSACTIONS_KEY);
    } catch (e) {
      console.error('Error clearing transactions', e);
    }
  },

  saveUser: async (user: WaveUser) => {
    try {
      await setStorageItem(USER_KEY, JSON.stringify(user));
    } catch (e) {
      console.error('Error saving user', e);
    }
  },

  loadUser: async (): Promise<WaveUser | null> => {
    try {
      const jsonValue = await getStorageItem(USER_KEY);
      return jsonValue != null ? (JSON.parse(jsonValue) as WaveUser) : null;
    } catch (e) {
      console.error('Error loading user', e);
      return null;
    }
  },

  clearUser: async () => {
    try {
      await removeStorageItem(USER_KEY);
    } catch (e) {
      console.error('Error clearing user', e);
    }
  },

  saveBalance: async (balance: number) => {
    try {
      await setStorageItem('@wave_balance', balance.toString());
    } catch (e) {
      console.error('Error saving balance', e);
    }
  },

  loadBalance: async (defaultBalance: number = 45750) => {
    try {
      const value = await getStorageItem('@wave_balance');
      return value != null ? parseInt(value) : defaultBalance;
    } catch (e) {
      console.error('Error loading balance', e);
      return defaultBalance;
    }
  },
};
