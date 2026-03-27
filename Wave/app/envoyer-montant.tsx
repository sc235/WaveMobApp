import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { ArrowLeft } from 'lucide-react-native';
import { Colors } from '../constants/Colors';
import CustomKeypad from '../components/CustomKeypad';

export default function EnvoyerMontantScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const name = params.name as string || 'Contact';
  const phone = params.phone as string || '';

  const [amountStr, setAmountStr] = useState('');

  const handlePressNumber = (num: string) => {
    if (amountStr.length < 8) {
      if (amountStr === '' && num === '0') return; // no leading zeros
      setAmountStr(prev => prev + num);
    }
  };

  const handlePressBackspace = () => {
    setAmountStr(prev => prev.slice(0, -1));
  };

  const amount = parseInt(amountStr) || 0;
  const fee = Math.min(Math.ceil(amount * 0.01), 5000);
  const receiveAmount = Math.max(0, amount - fee);

  const formattedAmount = amountStr ? parseInt(amountStr).toLocaleString('fr-FR') : '';
  const formattedReceive = receiveAmount > 0 ? receiveAmount.toLocaleString('fr-FR') : '';

  const handleSend = () => {
    router.push({
      pathname: '/envoyer-succes',
      params: { name, amount: amountStr, phone }
    } as any);
  };

  const isAmountValid = amount > 0;

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.white} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft color={Colors.text} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Send Money</Text>
        <View style={{ width: 24 }} /> {/* Spacer */}
      </View>

      <View style={styles.container}>
        <View style={styles.toContainer}>
          <Text style={styles.toLabel}>To</Text>
          <View style={styles.toDetails}>
            <Text style={styles.toName}>{name}</Text>
            {!!phone && <Text style={styles.toPhone}>+221 {phone}</Text>}
          </View>
        </View>

        <View style={styles.fieldContainer}>
          <Text style={styles.fieldLabel}>Send Amount</Text>
          <View style={styles.fieldRow}>
            <Text style={styles.fieldValue}>{formattedAmount}</Text>
          </View>
          <View style={styles.fieldUnderline} />
        </View>

        <View style={[styles.fieldContainer, { marginTop: 18 }]}>
          <Text style={styles.fieldLabel}>Receive Amount</Text>
          <View style={styles.fieldRow}>
            <Text style={styles.fieldValueMuted}>{formattedReceive}</Text>
          </View>
          <View style={[styles.fieldUnderline, styles.fieldUnderlineMuted]} />
        </View>

        <View style={styles.feesInfo}>
          <Text style={styles.feesInfoText}>Wave&apos;s fee = 1%</Text>
          <Text style={styles.feesInfoText}>Maximum fee: 5.000F</Text>
        </View>

        <View style={styles.bottomArea}>
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={[styles.sendButton, !isAmountValid && styles.sendButtonDisabled]}
              disabled={!isAmountValid}
              onPress={handleSend}
            >
              <Text style={styles.sendButtonText}>Send</Text>
            </TouchableOpacity>
          </View>

          <CustomKeypad onPressNumber={handlePressNumber} onPressBackspace={handlePressBackspace} />
        </View>

      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.white,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
  },
  container: {
    flex: 1,
    paddingTop: 8,
  },
  toContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    paddingTop: 8,
    paddingBottom: 18,
  },
  toLabel: {
    fontSize: 14,
    color: Colors.gray,
    width: 36,
    paddingTop: 2,
  },
  toDetails: {
    flex: 1,
  },
  toName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  toPhone: {
    marginTop: 2,
    fontSize: 13,
    color: Colors.gray,
  },
  fieldContainer: {
    paddingHorizontal: 20,
  },
  fieldLabel: {
    fontSize: 12,
    color: Colors.gray,
    marginBottom: 6,
  },
  fieldRow: {
    minHeight: 34,
    justifyContent: 'center',
  },
  fieldValue: {
    fontSize: 20,
    color: Colors.text,
    fontWeight: '600',
  },
  fieldValueMuted: {
    fontSize: 20,
    color: Colors.gray,
    fontWeight: '600',
  },
  fieldUnderline: {
    height: 2,
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  fieldUnderlineMuted: {
    height: 1,
    backgroundColor: Colors.divider,
  },
  feesInfo: {
    alignItems: 'center',
    marginTop: 22,
  },
  feesInfoText: {
    fontSize: 13,
    color: Colors.primary,
    fontWeight: '600',
    marginBottom: 4,
  },
  bottomArea: {
    marginTop: 'auto',
    paddingBottom: 10,
    backgroundColor: '#e5e7eb',
    paddingTop: 10,
  },
  buttonContainer: {
    paddingHorizontal: 20,
    paddingBottom: 10,
  },
  sendButton: {
    backgroundColor: Colors.primary,
    borderRadius: 14,
    paddingVertical: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  sendButtonDisabled: {
    backgroundColor: '#93c5fd', // lighter blue
  },
  sendButtonText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
});
