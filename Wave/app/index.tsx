import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, SafeAreaView, Platform, KeyboardAvoidingView, Alert } from "react-native";
import { useRouter } from "expo-router";
import { Colors } from "../constants/Colors";
import { storage } from "../utils/storage";

export default function PhoneScreen() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const router = useRouter();
  const [hasAccount, setHasAccount] = useState(false);
  const [loading, setLoading] = useState(true);

  const isPhoneValid = phoneNumber.length === 9;

  useEffect(() => {
    const load = async () => {
      const user = await storage.loadUser();
      if (user?.phoneNumber) {
        setHasAccount(true);
        setPhoneNumber(user.phoneNumber);
        // If an account exists, go straight to login
        router.replace({
          pathname: "/auth/pin",
          params: { mode: "login" },
        } as any);
      }
      setLoading(false);
    };
    load();
  }, [router]);

  const handleCreateAccount = () => {
    if (!isPhoneValid) return;
    router.push({
      pathname: "/auth/pin",
      params: { mode: "create", phone: phoneNumber },
    } as any);
  };

  const handleLogin = () => {
    if (!hasAccount) {
      Alert.alert("No account", "Please create an account with your number first.");
      return;
    }
    if (!isPhoneValid) {
      Alert.alert("Invalid number", "Phone number must be exactly 9 digits.");
      return;
    }
    router.push({
      pathname: "/auth/pin",
      params: { mode: "login" },
    } as any);
  };

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView 
        style={styles.content} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <Text style={styles.logoText}>Wave</Text>
        </View>

        <View style={styles.inputContainer}>
          <View style={styles.countryCodeContainer}>
            <Text style={styles.flagEmoji}>🇸🇳</Text>
            <Text style={styles.countryCode}>+221</Text>
          </View>
          <TextInput
            style={styles.input}
            placeholder="Phone number"
            keyboardType="phone-pad"
            value={phoneNumber}
            onChangeText={setPhoneNumber}
            maxLength={9}
            placeholderTextColor={Colors.gray}
          />
        </View>

        {phoneNumber.length > 0 && !isPhoneValid ? (
          <View style={styles.validationHint}>
            <Text style={styles.validationText}>Must be 9 digits</Text>
          </View>
        ) : (
          <View style={styles.validationHint} />
        )}

        <View style={styles.spacer} />

        <TouchableOpacity
          style={[styles.button, (!isPhoneValid || loading) && styles.buttonDisabled]}
          onPress={handleCreateAccount}
          disabled={!isPhoneValid || loading}
        >
          <Text style={styles.buttonText}>Create an account</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.secondaryButton, (!hasAccount || loading) && styles.secondaryButtonDisabled]}
          onPress={handleLogin}
          disabled={!hasAccount || loading}
        >
          <Text style={[styles.secondaryButtonText, (!hasAccount || loading) && styles.secondaryButtonTextDisabled]}>
            Log in
          </Text>
        </TouchableOpacity>
      </KeyboardAvoidingView>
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
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginBottom: 60,
  },
  logoText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 2,
    borderBottomColor: Colors.primary,
    paddingBottom: 8,
  },
  countryCodeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginRight: 10,
  },
  flagEmoji: {
    fontSize: 24,
    marginRight: 4,
  },
  countryCode: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
  },
  input: {
    flex: 1,
    fontSize: 18,
    color: Colors.text,
    paddingVertical: 8,
  },
  validationHint: {
    marginTop: 8,
    height: 20,
  },
  validationError: {
    // Opacity or color change
  },
  validationText: {
    fontSize: 12,
    color: 'red',
  },
  spacer: {
    flex: 1,
  },
  button: {
    backgroundColor: Colors.primary,
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
  },
  buttonDisabled: {
    backgroundColor: '#bbf0ff',
  },
  buttonText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButton: {
    marginTop: 12,
    backgroundColor: Colors.white,
    paddingVertical: 16,
    borderRadius: 30,
    alignItems: 'center',
    borderWidth: 2,
    borderColor: Colors.primary,
  },
  secondaryButtonDisabled: {
    borderColor: Colors.divider,
  },
  secondaryButtonText: {
    color: Colors.primary,
    fontSize: 18,
    fontWeight: 'bold',
  },
  secondaryButtonTextDisabled: {
    color: Colors.gray,
  },
});

