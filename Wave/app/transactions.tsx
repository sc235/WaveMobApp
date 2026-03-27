import React, { useState, useEffect, useMemo } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, TextInput, Platform, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Search, ArrowUpRight, ArrowDownLeft, Smartphone, FileText, Receipt } from 'lucide-react-native';
import { Colors } from '../constants/Colors';
import TransactionItem from '../components/TransactionItem';
import { storage } from '../utils/storage';

export default function TransactionsScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
  const [transactions, setTransactions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Helper to restore icons (reused from Dashboard)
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

  useEffect(() => {
    const fetchAll = async () => {
      const saved = await storage.loadTransactions();
      if (saved) {
        const restored = saved.map((tx: any) => ({
          ...tx,
          icon: getIconForType(tx.iconType, tx.iconColor),
        }));
        setTransactions(restored);
      }
      setLoading(false);
    };
    fetchAll();
  }, []);

  const filteredTransactions = useMemo(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) return transactions;
    return transactions.filter(tx => 
      tx.title.toLowerCase().includes(query) || 
      tx.type.toLowerCase().includes(query)
    );
  }, [searchQuery, transactions]);

  return (
    <SafeAreaView style={styles.safeArea}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft color={Colors.text} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>All Transactions</Text>
        <View style={{ width: 40 }} />
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchBar}>
          <Search color={Colors.gray} size={20} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search by name or type..."
            placeholderTextColor={Colors.gray}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* List */}
      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator color={Colors.primary} size="large" />
        </View>
      ) : (
        <ScrollView style={styles.container} contentContainerStyle={styles.listContent}>
          {filteredTransactions.length > 0 ? (
            filteredTransactions.map((tx) => (
              <TransactionItem 
                key={tx.id} 
                transaction={tx} 
                onPress={() => router.push(`/transaction/${tx.id}` as any)}
              />
            ))
          ) : (
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No transactions found.</Text>
            </View>
          )}
        </ScrollView>
      )}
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
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  searchContainer: {
    padding: 16,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: Platform.OS === 'ios' ? 12 : 6,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 16,
    color: Colors.text,
  },
  container: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyContainer: {
    marginTop: 40,
    alignItems: 'center',
  },
  emptyText: {
    color: Colors.gray,
    fontSize: 16,
  },
});
