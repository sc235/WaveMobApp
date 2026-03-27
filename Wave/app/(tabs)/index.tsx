import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, SafeAreaView, Platform, StatusBar, Image } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Colors } from '../../constants/Colors';
import QuickAction from '../../components/QuickAction';
import TransactionItem from '../../components/TransactionItem';
import FakeQr from '../../components/FakeQr';
import { storage } from '../../utils/storage';
import { 
  User, Settings, Eye, EyeOff, 
  Send, Receipt, Smartphone, Building2, 
  CreditCard, ArrowUpRight, ArrowDownLeft, FileText,
  ChevronRight
} from 'lucide-react-native';

const TRANSACTIONS = [
  { id: '1', title: 'To Amadou Diallo', type: 'Transfer', date: 'Today, 14:20', amount: -5000, status: 'SUCCESS', icon: <ArrowUpRight color={Colors.primary} size={24} />, iconBg: Colors.iconBgBlue },
  { id: '2', title: 'From Fatou Sow', type: 'Transfer', date: 'Today, 09:15', amount: 12000, status: 'SUCCESS', icon: <ArrowDownLeft color={Colors.success} size={24} />, iconBg: Colors.iconBgGreen },
  { id: '3', title: 'Orange Airtime', type: '77 123 45 67', date: 'Yesterday', amount: -2000, status: 'SUCCESS', icon: <Smartphone color="#a855f7" size={24} />, iconBg: Colors.iconBgPurple },
  { id: '4', title: 'Senelec Bill', type: 'Electricity', date: 'Yesterday', amount: -15400, status: 'SUCCESS', icon: <FileText color={Colors.primary} size={24} />, iconBg: Colors.iconBgBlue },
  { id: '5', title: 'To Moussa Ndiaye', type: 'Transfer', date: '2 Mar', amount: -1000, status: 'SUCCESS', icon: <ArrowUpRight color={Colors.primary} size={24} />, iconBg: Colors.iconBgBlue },
];

export default function DashboardScreen() {
  const [balanceVisible, setBalanceVisible] = useState(true);
  const [currentBalance, setCurrentBalance] = useState(45750);
  const router = useRouter();
  const params = useLocalSearchParams();
  const [transactions, setTransactions] = useState<any[]>(TRANSACTIONS);
  const [processedTxIds, setProcessedTxIds] = useState<string[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load transactions on mount
  React.useEffect(() => {
    const loadData = async () => {
      const savedTransactions = await storage.loadTransactions();
      if (savedTransactions) {
        // Need to recreate the React elements for the icons since they can't be stringified
        const restoredTransactions = savedTransactions.map((tx: any) => ({
          ...tx,
          icon: getIconForType(tx.iconType, tx.iconColor),
        }));
        setTransactions(restoredTransactions);
        // Also add existing IDs to processed so we don't duplicate on reload
        setProcessedTxIds(restoredTransactions.map((t: any) => t.id));
      }

      const savedBalance = await storage.loadBalance(45750);
      setCurrentBalance(savedBalance);

      setIsLoaded(true);
    };
    loadData();
  }, []);

  // Helper to restore icons
  const getIconForType = (type: string, color: string) => {
    switch(type) {
      case 'ArrowUpRight': return <ArrowUpRight color={color} size={24} />;
      case 'ArrowDownLeft': return <ArrowDownLeft color={color} size={24} />;
      case 'Smartphone': return <Smartphone color={color} size={24} />;
      case 'FileText': return <FileText color={color} size={24} />;
      case 'Receipt': return <Receipt color={color} size={24} />;
      default: return <ArrowUpRight color={color} size={24} />;
    }
  };

  // Handle incoming new transactions
  React.useEffect(() => {
    if (isLoaded && params.addedTxId && !processedTxIds.includes(params.addedTxId as string)) {
      const type = (params.txType as string) || 'Transfer';
      let title = `To ${params.newTxName}`;
      let iconType = 'ArrowUpRight';
      let iconColor = Colors.primary;
      let iconBg = Colors.iconBgBlue;

      if (type === 'Bank') {
        title = params.newTxName as string;
        iconType = 'FileText'; 
        iconColor = Colors.success;
        iconBg = Colors.iconBgGreen;
      } else if (type === 'Airtime') {
        title = `Airtime: ${params.newTxName}`;
        iconType = 'Smartphone';
        iconColor = "#a855f7";
        iconBg = Colors.iconBgPurple;
      } else if (type === 'Payment') {
        title = `Paid: ${params.newTxName}`;
        iconType = 'Receipt';
        iconColor = "#ea580c";
        iconBg = Colors.iconBgOrange;
      }

      const newTx = {
        id: params.addedTxId as string,
        title,
        type,
        date: "Just now",
        amount: -parseInt(params.newTxAmount as string),
        status: 'SUCCESS',
        icon: getIconForType(iconType, iconColor),
        iconBg,
        iconType, 
        iconColor,
      };
      
      const newTransactions = [newTx, ...transactions];
      setTransactions(newTransactions);
      setProcessedTxIds(prev => [...prev, params.addedTxId as string]);
      
      // Update balance
      const txAmount = parseInt(params.newTxAmount as string);
      // Fee calculation: Bank and Airtime might have different fees, but for demo we stay with 1% for transfers, 0 for airtime?
      // Wave Airtime is usually free (0 fee), Bank might have a fee.
      let fee = 0;
      if (type === 'Transfer') {
        fee = Math.min(Math.ceil(txAmount * 0.01), 5000);
      } else if (type === 'Bank') {
        fee = 500; // Fixed fee for bank?
      } else if (type === 'Payment') {
        fee = 0; // Wave bill payments are usually free
      }
      
      const totalDebit = txAmount + fee;
      const newBalance = currentBalance - totalDebit;
      setCurrentBalance(newBalance);
      
      // Save the updated list and balance to storage
      storage.saveTransactions(newTransactions);
      storage.saveBalance(newBalance);
    }
  }, [params, processedTxIds, isLoaded, transactions, currentBalance]);

  // Make sure default transactions have the icon info for storage serialization
  const mapDefaultTransactions = () => {
     return TRANSACTIONS.map(tx => {
       let iconType = 'ArrowUpRight';
       let iconColor = Colors.primary;
       
       if (tx.title.includes('From')) { iconType = 'ArrowDownLeft'; iconColor = Colors.success; }
       if (tx.title.includes('Airtime')) { iconType = 'Smartphone'; iconColor = "#a855f7"; }
       if (tx.title.includes('Bill')) { iconType = 'FileText'; iconColor = Colors.primary; }

       return { ...tx, iconType, iconColor };
     });
  };

  // Give default transactions the iconType on first load if we save them
  React.useEffect(() => {
    if (isLoaded && transactions === TRANSACTIONS) {
       storage.saveTransactions(mapDefaultTransactions());
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isLoaded]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.header} />
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* Header Section */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <TouchableOpacity style={styles.profileButton} onPress={() => router.push('/(tabs)/profil' as any)}>
              <User color={Colors.white} size={20} />
            </TouchableOpacity>
            
            <View style={styles.greetingContainer}>
              <Text style={styles.greetingText}>Hello,</Text>
              <Text style={styles.nameText}>Ahmed Ndiaye</Text>
            </View>

            <TouchableOpacity style={styles.settingsButton} onPress={() => router.push('/settings' as any)}>
              <Settings color={Colors.white} size={24} />
            </TouchableOpacity>
          </View>

          <View style={styles.balanceContainer}>
            <View style={styles.balanceHeader}>
              <Text style={styles.balanceLabel}>Current balance</Text>
              <TouchableOpacity onPress={() => setBalanceVisible(!balanceVisible)} style={styles.eyeButton}>
                {balanceVisible ? <Eye color={Colors.white} size={18} /> : <EyeOff color={Colors.white} size={18} />}
              </TouchableOpacity>
            </View>
            <Text style={styles.balanceAmount}>
              {balanceVisible ? `${currentBalance.toLocaleString('fr-FR')} F` : '••••••••'}
            </Text>
          </View>
        </View>

        <View style={styles.qrWrapper}>
          <View style={styles.patternContainer}>
            <View style={styles.patternLine1} />
            <View style={styles.patternLine2} />
          </View>
          <View style={styles.qrCard}>
            <View style={styles.qrCardInner}>
              <FakeQr size={150} />
              <View style={styles.scanButton}>
                <Smartphone color={Colors.text} size={16} style={{ transform: [{ rotate: '90deg' }] }} />
                <Text style={styles.qrHint}>Scan</Text>
              </View>
            </View>
          </View>
          <Image 
            source={{ uri: 'file:///C:/Users/HP/.gemini/antigravity/brain/46649561-3d7e-4b88-8af4-b94e7d4064b5/wave_mascot_penguin_v2_1774471816830.png' }}
            style={styles.mascot}
            resizeMode="contain"
          />
        </View>

        {/* Elements below header have white background to match mockup */}
        <View style={styles.content}>
          {/* Quick Actions Grid */}
          <View style={styles.quickActionsContainer}>
            <QuickAction title="Send" backgroundColor={Colors.iconBgBlue} icon={<Send color={Colors.primary} size={24} />} onPress={() => router.push('/envoyer' as any)} />
            <QuickAction title="Payments" backgroundColor={Colors.iconBgOrange} icon={<Receipt color="#ea580c" size={24} />} onPress={() => router.push('/payments' as any)} />
            <QuickAction title="Airtime" backgroundColor={Colors.iconBgPurple} icon={<Smartphone color="#a855f7" size={24} />} onPress={() => router.push('/airtime' as any)} />
            <QuickAction title="Bank" backgroundColor={Colors.iconBgGreen} icon={<Building2 color={Colors.success} size={24} />} onPress={() => router.push('/bank' as any)} />
          </View>

          {/* New Feature Banner */}
          <View style={styles.bannerContainer}>
            <View style={styles.bannerTextContainer}>
              <Text style={styles.bannerSubtitle}>New feature</Text>
              <Text style={styles.bannerTitle}>Manage your bank cards here</Text>
            </View>
            <View style={styles.bannerIconContainer}>
               <CreditCard color={Colors.white} size={32} />
            </View>
          </View>

          {/* Transactions List */}
          <View style={styles.transactionsContainer}>
            <View style={styles.transactionsHeader}>
              <Text style={styles.transactionsTitle}>Transactions</Text>
              <TouchableOpacity style={styles.seeAllButton} onPress={() => router.push('/transactions' as any)}>
                <Text style={styles.seeAllText}>See all</Text>
                <ChevronRight color={Colors.primary} size={16} />
              </TouchableOpacity>
            </View>

            {transactions.map((tx) => (
              <TransactionItem 
                key={tx.id} 
                transaction={tx} 
                onPress={() => router.push(`/transaction/${tx.id}` as any)}
              />
            ))}
          </View>
        </View>

      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.header, // Keeps the top status bar area deep blue
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.header,
    paddingTop: Platform.OS === 'android' ? 20 : 10,
    paddingHorizontal: 20,
    paddingBottom: 60, // Extra padding for the overlapping QR button
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  headerTop: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 30,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  greetingContainer: {
    flex: 1,
  },
  greetingText: {
    color: 'rgba(255,255,255,0.8)',
    fontSize: 14,
  },
  nameText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
  },
  settingsButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  balanceContainer: {
    alignItems: 'center',
  },
  balanceHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  balanceLabel: {
    color: Colors.white,
    fontSize: 16,
    marginRight: 8,
  },
  eyeButton: {
    padding: 4,
  },
  balanceAmount: {
    color: Colors.white,
    fontSize: 42,
    fontWeight: 'bold',
  },
  qrWrapper: {
    alignItems: 'center',
    marginTop: -40, // overlap
    zIndex: 10,
    width: '100%',
    height: 170, // Fixed height to contain mascot
  },
  patternContainer: {
    ...StyleSheet.absoluteFillObject,
    opacity: 0.1,
    overflow: 'hidden',
  },
  patternLine1: {
    position: 'absolute',
    top: -50,
    left: -50,
    width: 200,
    height: 200,
    borderWidth: 20,
    borderColor: Colors.white,
    borderRadius: 100,
    transform: [{ rotate: '45deg' }],
  },
  patternLine2: {
    position: 'absolute',
    bottom: -50,
    right: -50,
    width: 200,
    height: 200,
    borderWidth: 20,
    borderColor: Colors.white,
    borderRadius: 100,
    transform: [{ rotate: '45deg' }],
  },
  qrCard: {
    width: 260,
    height: 170,
    borderRadius: 24,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 8,
  },
  qrCardInner: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  scanButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  qrHint: {
    marginLeft: 6,
    fontSize: 16,
    color: Colors.text,
    fontWeight: 'bold',
  },
  mascot: {
    position: 'absolute',
    right: 15,
    bottom: -15,
    width: 90,
    height: 100,
    zIndex: 11,
  },
  headerLogo: {
    alignSelf: 'center',
    width: 38,
    height: 38,
    marginTop: 5,
    marginBottom: -10,
    tintColor: Colors.white,
    opacity: 0.9,
  },
  content: {
    backgroundColor: Colors.background,
    paddingHorizontal: 20,
    paddingTop: 30, // Space below QR
    paddingBottom: 40,
  },
  quickActionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 30,
  },
  bannerContainer: {
    backgroundColor: Colors.cardBanner,
    borderRadius: 24,
    padding: 24,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 30,
  },
  bannerTextContainer: {
    flex: 1,
  },
  bannerSubtitle: {
    color: '#9ca3af',
    fontSize: 12,
    marginBottom: 6,
  },
  bannerTitle: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
    lineHeight: 24,
  },
  bannerIconContainer: {
    width: 60,
    height: 60,
    borderRadius: 16,
    backgroundColor: 'rgba(255,255,255,0.1)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  transactionsContainer: {
    flex: 1,
  },
  transactionsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  transactionsTitle: {
    fontSize: 22,
    fontWeight: '900',
    color: Colors.text,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllText: {
    color: Colors.primary,
    fontWeight: '600',
    fontSize: 14,
    marginRight: 4,
  },
});
