import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Alert, Image } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as LocalAuthentication from 'expo-local-authentication';
import { Colors } from '../../constants/Colors';
import CustomKeypad from '../../components/CustomKeypad';
import PinIndicator from '../../components/PinIndicator';
import { storage } from '../../utils/storage';

type PinMode = 'create' | 'confirm' | 'login';

export default function PinScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const requestedMode = params.mode as PinMode | undefined;
  const requestedPhone = params.phone as string | undefined;

  const [mode, setMode] = useState<PinMode>(requestedMode ?? 'create');
  const [pin, setPin] = useState('');
  const [createdPin, setCreatedPin] = useState('');
  const [error, setError] = useState(false);
  const [savedPin, setSavedPin] = useState<string>('');
  const [savedPhone, setSavedPhone] = useState<string>('');

  useEffect(() => {
    // If we come here without params, default to login if an account exists
    const init = async () => {
      const user = await storage.loadUser();
      if (user?.pin) {
        setSavedPin(user.pin);
        setSavedPhone(user.phoneNumber);
        setMode(requestedMode ?? 'login');
      } else {
        setMode(requestedMode ?? 'create');
      }
    };
    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handlePinComplete = React.useCallback(() => {
    const enteredPin = pin; // captured from state at the time of effect
    setTimeout(() => {
      if (mode === 'create') {
        setCreatedPin(enteredPin);
        setPin('');
        setMode('confirm');
      } else if (mode === 'confirm') {
        if (enteredPin === createdPin) {
          const phoneNumber = requestedPhone ?? savedPhone;
          if (!phoneNumber) {
            Alert.alert('Missing number', "Go back to the previous screen and enter your number.");
            setPin('');
            setMode('create');
            return;
          }

          storage.saveUser({ phoneNumber, pin: enteredPin, createdAt: Date.now() });
          router.replace('/(tabs)');
        } else {
          setError(true);
          setTimeout(() => {
            setPin('');
            setError(false);
          }, 1000);
        }
      } else if (mode === 'login') {
        if (savedPin && enteredPin === savedPin) {
          router.replace('/(tabs)');
        } else {
          setError(true);
          setTimeout(() => {
            setPin('');
            setError(false);
          }, 1000);
        }
      }
    }, 300);
  }, [pin, mode, createdPin, router, requestedPhone, savedPhone, savedPin]);

  useEffect(() => {
    if (pin.length === 4) {
      handlePinComplete();
    }
  }, [pin, handlePinComplete]);

  const handleBiometricAuth = async () => {
    try {
      if (mode !== 'login') return;
      const compatible = await LocalAuthentication.hasHardwareAsync();
      const enrolled = await LocalAuthentication.isEnrolledAsync();

      if (!compatible || !enrolled) {
        Alert.alert(
          'Biometrics not available', 
          'Your device does not support biometric authentication or no fingerprint/face is configured.'
        );
        return;
      }

      const result = await LocalAuthentication.authenticateAsync({
        promptMessage: 'Log in to Wave',
        fallbackLabel: 'Use PIN code',
        cancelLabel: 'Cancel',
      });

      if (result.success) {
        // Biometric auth succeeded, bypass PIN and navigate
        router.replace('/(tabs)');
      } else {
        // Did not succeed automatically (canceled or failed)
        // You generally don't show an aggressive error here because they can just use PIN
      }
    } catch (err) {
      console.warn('Biometric auth error:', err);
    }
  };

  const onPressNumber = (num: string) => {
    if (pin.length < 4) {
      setPin((prev) => prev + num);
      setError(false);
    }
  };

  const onPressBackspace = () => {
    if (pin.length > 0) {
      setPin((prev) => prev.slice(0, -1));
      setError(false);
    }
  };

  const getTitle = () => {
    switch (mode) {
      case 'create': return 'Create your PIN code';
      case 'confirm': return 'Confirm your PIN code';
      case 'login': return 'Enter your PIN code';
    }
  };

  const handleForgotPin = () => {
    Alert.alert(
      "Reset code",
      "For the demo, we will delete the local account and allow you to create a new one.",
      [
        {
          text: "OK",
          onPress: () => {
            storage.clearUser();
            setPin('');
            setCreatedPin('');
            setMode('create');
            router.replace('/' as any);
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Image
          source={require('../../assets/images/wave-auth.png')}
          style={styles.logo}
          resizeMode="contain"
          accessibilityLabel="Logo Wave"
        />
        <Text style={styles.title}>{getTitle()}</Text>
        
        {error ? (
          <Text style={styles.errorText}>Incorrect PIN code. Try again.</Text>
        ) : (
          <Text style={styles.subtitle}>
            {mode === 'login'
              ? `Log in ${savedPhone ? `(${savedPhone})` : ''}`
              : 'To secure your account'}
          </Text>
        )}

        <PinIndicator pinLength={pin.length} />

        <View style={styles.spacer} />

        <CustomKeypad onPressNumber={onPressNumber} onPressBackspace={onPressBackspace} />

        {mode === 'login' && (
          <View style={styles.loginOptions}>
            <TouchableOpacity onPress={handleForgotPin}>
              <Text style={styles.loginOptionText}>Forgot PIN code?</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.biometricButton} onPress={handleBiometricAuth}>
              {/* Optional: Add icon later like <ScanFace /> */}
              <Text style={styles.loginOptionText}>Log in with biometrics</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    paddingTop: 80,
    paddingHorizontal: 20,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.gray,
    marginBottom: 20,
  },
  errorText: {
    fontSize: 16,
    color: 'red',
    marginBottom: 20,
  },
  spacer: {
    flex: 1,
  },
  loginOptions: {
    marginTop: 20,
    alignItems: 'center',
    paddingBottom: 20,
  },
  loginOptionText: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '600',
    marginVertical: 10,
  },
  biometricButton: {
    marginTop: 10,
  },
});
