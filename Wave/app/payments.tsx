import React, { useMemo, useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, TextInput, ScrollView, Modal, KeyboardAvoidingView, Platform } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Search } from 'lucide-react-native';
import { Colors } from '../constants/Colors';

type BillItem = {
  id: string;
  name: string;
  category: 'Favorites' | 'Bills';
};

const ITEMS: BillItem[] = [
  { id: 'fav-1', name: 'Aquatech', category: 'Favorites' },
  { id: 'fav-2', name: 'Auchan', category: 'Favorites' },
  { id: 'bill-1', name: 'Oolu', category: 'Bills' },
  { id: 'bill-2', name: 'Rapido', category: 'Bills' },
  { id: 'bill-3', name: 'Canal+', category: 'Bills' },
  { id: 'bill-4', name: "Sen'eau", category: 'Bills' },
  { id: 'bill-5', name: 'EDM SA', category: 'Bills' },
  { id: 'bill-6', name: 'StarTimes', category: 'Bills' },
];

export default function PaymentsScreen() {
  const router = useRouter();
  const [q, setQ] = useState('');
  const [selectedItem, setSelectedItem] = useState<BillItem | null>(null);
  const [amount, setAmount] = useState('');

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return ITEMS;
    return ITEMS.filter((i) => i.name.toLowerCase().includes(needle));
  }, [q]);

  const favorites = filtered.filter((i) => i.category === 'Favorites');
  const bills = filtered.filter((i) => i.category === 'Bills');

  const handlePay = () => {
    if (!selectedItem || !amount) return;
    
    router.replace({
      pathname: '/(tabs)',
      params: { 
        newTxName: selectedItem.name, 
        newTxAmount: amount, 
        addedTxId: Date.now().toString(),
        txType: 'Payment'
      }
    } as any);
  };

  const renderRow = (item: BillItem, idx: number, total: number) => (
    <TouchableOpacity 
      key={item.id} 
      style={[styles.row, idx === total - 1 ? styles.rowLast : null]}
      onPress={() => setSelectedItem(item)}
    >
      <View style={styles.avatar} />
      <Text style={styles.rowText}>{item.name}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft color={Colors.text} size={22} />
        </TouchableOpacity>
        <Text style={styles.title}>Payments</Text>
        <View style={{ width: 22 }} />
      </View>

      <View style={styles.search}>
        <Search color={Colors.gray} size={18} />
        <TextInput
          value={q}
          onChangeText={setQ}
          placeholder="Search by name"
          placeholderTextColor={Colors.gray}
          style={styles.searchInput}
        />
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {!!favorites.length && (
          <>
            <Text style={styles.sectionTitle}>Favorites</Text>
            <View style={styles.card}>
              {favorites.map((item, idx) => renderRow(item, idx, favorites.length))}
            </View>
          </>
        )}

        <Text style={styles.sectionTitle}>Bills</Text>
        <View style={styles.card}>
          {bills.map((item, idx) => renderRow(item, idx, bills.length))}
        </View>
      </ScrollView>

      {/* Payment Modal */}
      <Modal
        visible={!!selectedItem}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedItem(null)}
      >
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.modalOverlay}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Pay Bill: {selectedItem?.name}</Text>
            <Text style={styles.modalSubtitle}>Enter the amount to pay</Text>
            
            <TextInput
              style={styles.modalInput}
              placeholder="Amount (FCFA)"
              keyboardType="numeric"
              value={amount}
              onChangeText={setAmount}
              autoFocus
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setSelectedItem(null)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.payButton, !amount && styles.payButtonDisabled]} 
                onPress={handlePay}
                disabled={!amount}
              >
                <Text style={styles.payButtonText}>Pay Now</Text>
              </TouchableOpacity>
            </View>
          </View>
        </KeyboardAvoidingView>
      </Modal>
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
    padding: 6,
  },
  title: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
  search: {
    flexDirection: 'row',
    alignItems: 'center',
    marginHorizontal: 16,
    marginBottom: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#f3f4f6',
  },
  searchInput: {
    marginLeft: 8,
    flex: 1,
    color: Colors.text,
    fontSize: 14,
    padding: 0,
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 4,
  },
  sectionTitle: {
    marginTop: 10,
    marginBottom: 8,
    fontSize: 12,
    fontWeight: '700',
    color: Colors.gray,
  },
  card: {
    borderRadius: 14,
    backgroundColor: Colors.white,
    borderWidth: 1,
    borderColor: Colors.divider,
    overflow: 'hidden',
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  rowLast: {
    borderBottomWidth: 0,
  },
  avatar: {
    width: 28,
    height: 28,
    borderRadius: 8,
    backgroundColor: '#e5e7eb',
    marginRight: 12,
  },
  rowText: {
    fontSize: 14,
    color: Colors.text,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: Colors.white,
    padding: 24,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  modalSubtitle: {
    fontSize: 14,
    color: Colors.gray,
    marginBottom: 20,
  },
  modalInput: {
    backgroundColor: '#f3f4f6',
    borderRadius: 12,
    padding: 16,
    fontSize: 18,
    color: Colors.text,
    marginBottom: 24,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cancelButton: {
    flex: 1,
    padding: 16,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: Colors.gray,
    fontSize: 16,
    fontWeight: '600',
  },
  payButton: {
    flex: 2,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  payButtonDisabled: {
    backgroundColor: '#93c5fd',
  },
  payButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
