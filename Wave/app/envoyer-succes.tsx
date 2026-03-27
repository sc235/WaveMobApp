import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { CheckCircle2 } from 'lucide-react-native';
import { Colors } from '../constants/Colors';

export default function EnvoyerSuccesScreen() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const name = params.name as string || 'Contact';
  const amountStr = params.amount as string || '0';
  
  const amount = parseInt(amountStr) || 0;
  // A fake new balance calculation for the sake of UI
  const currentBalance = 45750;
  const newBalance = currentBalance - amount - Math.ceil(amount * 0.01);
  const formattedNewBalance = newBalance.toLocaleString('fr-FR');
  const formattedAmount = amount.toLocaleString('fr-FR');

  React.useEffect(() => {
    import('../utils/notifications').then(n => {
      n.sendLocalNotification(
        "Transfer Successful!",
        `You have sent ${formattedAmount} F to ${name}.`
      );
    });
  }, [formattedAmount, name]);

  const handleDone = () => {
    // Navigate back to the main dashboard
    router.replace({
      pathname: '/(tabs)',
      params: { 
        newTxName: name, 
        newTxAmount: amount, 
        addedTxId: Date.now().toString(),
        txType: 'Transfer'
      }
    } as any);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.success} />
      
      <View style={styles.container}>
        <View style={styles.content}>
          <View style={styles.iconContainer}>
            <CheckCircle2 color={Colors.white} size={80} />
          </View>
          
          <Text style={styles.amountText}>{formattedAmount} F</Text>
          <Text style={styles.successText}>Transfer successful</Text>
          
          <View style={styles.detailsCard}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>To</Text>
              <Text style={styles.detailValue}>{name}</Text>
            </View>
            <View style={styles.divider} />
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>New balance</Text>
              <Text style={styles.detailValue}>{formattedNewBalance} F</Text>
            </View>
          </View>
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.doneButton} onPress={handleDone}>
            <Text style={styles.doneButtonText}>Done</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.success,
  },
  container: {
    flex: 1,
    justifyContent: 'space-between',
    padding: 20,
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconContainer: {
    marginBottom: 24,
  },
  amountText: {
    fontSize: 48,
    fontWeight: 'bold',
    color: Colors.white,
    marginBottom: 8,
  },
  successText: {
    fontSize: 20,
    fontWeight: '600',
    color: 'rgba(255,255,255,0.9)',
    marginBottom: 40,
  },
  detailsCard: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    width: '100%',
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
  },
  detailLabel: {
    fontSize: 16,
    color: Colors.gray,
  },
  detailValue: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.divider,
  },
  buttonContainer: {
    paddingBottom: 20,
  },
  doneButton: {
    backgroundColor: Colors.white,
    borderRadius: 30,
    paddingVertical: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },
  doneButtonText: {
    color: Colors.success,
    fontSize: 18,
    fontWeight: 'bold',
  },
});
