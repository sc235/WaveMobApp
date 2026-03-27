import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../constants/Colors';
import { ArrowLeft, Building2 } from 'lucide-react-native';

export default function BankScreen() {
  const router = useRouter();
  const [rib, setRib] = useState('');
  const [amount, setAmount] = useState('');

  const handleTransfer = () => {
    // Basic validation
    if (!rib || !amount) {
      alert('Please fill in all fields');
      return;
    }
    
    import('../utils/notifications').then(n => {
      n.sendLocalNotification(
        "Bank Transfer Successful!",
        `You have sent ${amount} F to account ${rib.substring(0, 8)}...`
      );
    });

    // In a real app we'd trigger an API call, but we simulate success and return to dashboard
    router.replace({
      pathname: '/(tabs)',
      params: { 
        newTxName: `Bank: ${rib.substring(0, 8)}...`, 
        newTxAmount: amount, 
        addedTxId: Date.now().toString(),
        txType: 'Bank'
      }
    } as any);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Header */}
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <ArrowLeft color={Colors.white} size={24} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Bank Transfer</Text>
          <View style={{ width: 40 }} /> {/* Spacer */}
        </View>

        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <View style={styles.iconCircle}>
              <Building2 color={Colors.success} size={40} />
            </View>
            <Text style={styles.subtitle}>Transfer to a bank account</Text>
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Account Number / IBAN</Text>
            <TextInput
              style={styles.input}
              placeholder="SN000 0000 0000 0000 0000 00"
              placeholderTextColor="#9ca3af"
              value={rib}
              onChangeText={setRib}
              autoCapitalize="characters"
            />
          </View>

          <View style={styles.formGroup}>
            <Text style={styles.label}>Amount (FCFA)</Text>
            <TextInput
              style={styles.input}
              placeholder="0"
              placeholderTextColor="#9ca3af"
              value={amount}
              onChangeText={setAmount}
              keyboardType="numeric"
            />
          </View>

          <TouchableOpacity 
            style={[styles.button, (!rib || !amount) && styles.buttonDisabled]} 
            onPress={handleTransfer}
            activeOpacity={0.8}
          >
            <Text style={styles.buttonText}>Confirm transfer</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.header,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.header,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    paddingTop: Platform.OS === 'android' ? 40 : 10,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
  },
  headerTitle: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  content: {
    flex: 1,
    padding: 24,
  },
  iconContainer: {
    alignItems: 'center',
    marginBottom: 40,
    marginTop: 20,
  },
  iconCircle: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: Colors.iconBgGreen,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  subtitle: {
    fontSize: 16,
    color: Colors.gray,
    textAlign: 'center',
  },
  formGroup: {
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
  },
  input: {
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.divider,
    borderRadius: 12,
    padding: 16,
    fontSize: 16,
    color: Colors.text,
  },
  button: {
    backgroundColor: Colors.primary,
    borderRadius: 30,
    padding: 16,
    alignItems: 'center',
    marginTop: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  buttonDisabled: {
    backgroundColor: '#93c5fd', // Lighter blue to indicate disabled state
    elevation: 0,
    shadowOpacity: 0,
  },
  buttonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
