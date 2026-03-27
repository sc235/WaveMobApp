import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Platform } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Colors } from '../../constants/Colors';
import { ArrowLeft, Share2, HelpCircle, CheckCircle2 } from 'lucide-react-native';
import { storage } from '../../utils/storage';

export default function TransactionDetailsScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [transaction, setTransaction] = useState<any>(null);

  useEffect(() => {
    const fetchTx = async () => {
      const saved = await storage.loadTransactions();
      const tx = saved?.find((t: any) => t.id === id);
      if (tx) {
        setTransaction(tx);
      }
    };
    fetchTx();
  }, [id]);

  if (!transaction) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
           <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
              <ArrowLeft color={Colors.white} size={24} />
           </TouchableOpacity>
        </View>
        <View style={styles.loadingContainer}>
          <Text style={styles.loadingText}>Loading...</Text>
        </View>
      </SafeAreaView>
    );
  }

  const isPositive = transaction.amount > 0;
  const formattedAmount = `${isPositive ? '+' : ''}${Math.abs(transaction.amount).toLocaleString('en-US')}`.replace(/,/g, ' ') + ' F';

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <ArrowLeft color={Colors.white} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Receipt</Text>
        <TouchableOpacity style={styles.backButton}>
           <Share2 color={Colors.white} size={22} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.container} bounces={false}>
        <View style={styles.receiptCard}>
          <View style={styles.receiptTop}>
            <View style={styles.successIconContainer}>
               <CheckCircle2 color={Colors.success} size={48} />
            </View>
            <Text style={styles.amountText}>{formattedAmount}</Text>
            <Text style={styles.statusText}>{transaction.status}</Text>
          </View>

          <View style={styles.divider} />

          <View style={styles.detailsList}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Recipient / Source</Text>
              <Text style={styles.detailValue}>{transaction.title}</Text>
            </View>
            
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Type</Text>
              <Text style={styles.detailValue}>{transaction.type}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Fee</Text>
              <Text style={styles.detailValue}>0 F</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Total amount</Text>
              <Text style={[styles.detailValue, { fontWeight: 'bold' }]}>{formattedAmount}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Date and Time</Text>
              <Text style={styles.detailValue}>{transaction.date}</Text>
            </View>

            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Transaction ID</Text>
              <Text style={styles.detailValue}>{transaction.id || 'WAV-84729103'}</Text>
            </View>
          </View>

          <View style={styles.divider} />
          
          <TouchableOpacity style={styles.helpButton}>
             <HelpCircle color={Colors.primary} size={20} />
             <Text style={styles.helpText}>Report an issue</Text>
          </TouchableOpacity>
        </View>

      </ScrollView>

    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.header,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  loadingText: {
    color: Colors.gray,
    fontSize: 16,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  receiptCard: {
    margin: 20,
    backgroundColor: Colors.white,
    borderRadius: 24,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
  },
  receiptTop: {
    alignItems: 'center',
    marginBottom: 20,
  },
  successIconContainer: {
    marginBottom: 16,
  },
  amountText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 8,
  },
  statusText: {
    fontSize: 16,
    color: Colors.success,
    fontWeight: '600',
  },
  divider: {
    width: '100%',
    height: 1,
    backgroundColor: Colors.divider,
    marginVertical: 20,
    borderStyle: 'dashed',
  },
  detailsList: {
    gap: 16,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    fontSize: 14,
    color: Colors.gray,
  },
  detailValue: {
    fontSize: 14,
    color: Colors.text,
    fontWeight: '500',
    maxWidth: '60%',
    textAlign: 'right',
  },
  helpButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingTop: 8,
  },
  helpText: {
    color: Colors.primary,
    fontSize: 16,
    fontWeight: '600',
  },
});
