import React, { useMemo, useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, TextInput, Modal, KeyboardAvoidingView, Platform, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Plus, Search } from 'lucide-react-native';
import * as Contacts from 'expo-contacts';
import { Colors } from '../constants/Colors';

export default function AirtimeScreen() {
  const router = useRouter();
  const [q, setQ] = useState('');
  const [selectedContact, setSelectedContact] = useState<any | null>(null);
  const [amount, setAmount] = useState('');
  const [contacts, setContacts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [permissionGranted, setPermissionGranted] = useState<boolean | null>(null);

  useEffect(() => {
    (async () => {
      const { status } = await Contacts.requestPermissionsAsync();
      setPermissionGranted(status === 'granted');
      
      if (status === 'granted') {
        const { data } = await Contacts.getContactsAsync({
          fields: [Contacts.Fields.Name, Contacts.Fields.PhoneNumbers],
        });

        if (data.length > 0) {
          const formattedContacts = data
            .filter(c => c.name && c.phoneNumbers && c.phoneNumbers.length > 0)
            .map(c => ({
              id: c.id,
              name: c.name,
              phone: c.phoneNumbers![0].number,
              favorite: false,
            }));
          setContacts(formattedContacts);
        }
      }
      setLoading(false);
    })();
  }, []);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return contacts;
    return contacts.filter((c) => c.name.toLowerCase().includes(needle) || c.phone.toLowerCase().includes(needle));
  }, [q, contacts]);

  const favorites = filtered.filter((c) => c.favorite);
  const others = filtered.filter((c) => !c.favorite);

  const handleBuy = () => {
    if (!selectedContact || !amount) return;
    
    import('../utils/notifications').then(n => {
      n.sendLocalNotification(
        "Airtime Purchase Successful!",
        `You bought ${amount} F airtime for ${selectedContact.name}.`
      );
    });

    router.replace({
      pathname: '/(tabs)',
      params: { 
        newTxName: selectedContact.name, 
        newTxAmount: amount, 
        addedTxId: Date.now().toString(),
        txType: 'Airtime'
      }
    } as any);
  };

  const renderContact = (c: any) => (
    <TouchableOpacity key={c.id} style={styles.contactRow} onPress={() => setSelectedContact(c)}>
      <View style={styles.avatar} />
      <View style={styles.contactText}>
        <Text style={styles.contactName}>{c.name}</Text>
        <Text style={styles.contactPhone}>{c.phone}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft color={Colors.text} size={22} />
        </TouchableOpacity>
        <Text style={styles.title}>Buy Airtime</Text>
        <View style={{ width: 22 }} />
      </View>

      <View style={styles.inputRow}>
        <TextInput
          value={q}
          onChangeText={setQ}
          placeholder="To"
          placeholderTextColor={Colors.gray}
          style={styles.toInput}
        />
        <View style={styles.underline} />
      </View>

      <TouchableOpacity style={styles.diffRecipient}>
        <View style={styles.plusIcon}>
          <Plus color={Colors.primary} size={18} />
        </View>
        <Text style={styles.diffRecipientText}>Send to a different recipient</Text>
      </TouchableOpacity>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.searchPill}>
          <Search color={Colors.gray} size={18} />
          <TextInput
            value={q}
            onChangeText={setQ}
            placeholder="Search"
            placeholderTextColor={Colors.gray}
            style={styles.searchInput}
          />
        </View>

        {loading ? (
          <View style={{ marginTop: 40 }}>
            <ActivityIndicator color={Colors.primary} size="large" />
          </View>
        ) : permissionGranted === false ? (
          <View style={{ marginTop: 40, alignItems: 'center' }}>
            <Text style={{ color: Colors.gray, textAlign: 'center' }}>Permission to access contacts was denied.</Text>
            <TouchableOpacity onPress={() => Contacts.requestPermissionsAsync()} style={{ marginTop: 12 }}>
              <Text style={{ color: Colors.primary, fontWeight: 'bold' }}>Grant Permission</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <View>
            {!!favorites.length && (
              <View>
                <Text style={styles.sectionTitle}>Favorites</Text>
                {favorites.map(renderContact)}
              </View>
            )}

            <Text style={styles.sectionTitle}>Contacts</Text>
            {others.length > 0 ? (
              <View>
                {others.map(renderContact)}
              </View>
            ) : (
              <Text style={{ color: Colors.gray, fontStyle: 'italic', textAlign: 'center', marginTop: 20 }}>No contacts found</Text>
            )}
          </View>
        )}
      </ScrollView>

      {/* Buy Modal */}
      <Modal
        visible={!!selectedContact}
        transparent
        animationType="slide"
        onRequestClose={() => setSelectedContact(null)}
      >
        <KeyboardAvoidingView 
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          style={styles.modalOverlay}
        >
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Buy airtime for {selectedContact?.name}</Text>
            <Text style={styles.modalSubtitle}>{selectedContact?.phone}</Text>
            
            <TextInput
              style={styles.modalInput}
              placeholder="Amount (FCFA)"
              keyboardType="numeric"
              value={amount}
              onChangeText={setAmount}
              autoFocus
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity style={styles.cancelButton} onPress={() => setSelectedContact(null)}>
                <Text style={styles.cancelButtonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={[styles.buyButton, !amount && styles.buyButtonDisabled]} 
                onPress={handleBuy}
                disabled={!amount}
              >
                <Text style={styles.buyButtonText}>Buy</Text>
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
  inputRow: {
    paddingHorizontal: 16,
    paddingTop: 8,
  },
  toInput: {
    height: 32,
    color: Colors.text,
    fontSize: 16,
    padding: 0,
  },
  underline: {
    height: 2,
    backgroundColor: Colors.primary,
    borderRadius: 2,
  },
  diffRecipient: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
  },
  plusIcon: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: '#eaf7ff',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  diffRecipientText: {
    color: Colors.text,
    fontSize: 14,
    fontWeight: '600',
  },
  container: {
    flex: 1,
    paddingHorizontal: 16,
  },
  searchPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 10,
    backgroundColor: '#f3f4f6',
    marginBottom: 14,
  },
  searchInput: {
    marginLeft: 8,
    flex: 1,
    color: Colors.text,
    fontSize: 14,
    padding: 0,
  },
  sectionTitle: {
    marginTop: 6,
    marginBottom: 10,
    fontSize: 12,
    fontWeight: '700',
    color: Colors.gray,
  },
  contactRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: '#fee2e2',
    marginRight: 12,
  },
  contactText: {
    flex: 1,
  },
  contactName: {
    fontSize: 14,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 2,
  },
  contactPhone: {
    fontSize: 12,
    color: Colors.gray,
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
  buyButton: {
    flex: 2,
    backgroundColor: Colors.primary,
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  buyButtonDisabled: {
    backgroundColor: '#93c5fd',
  },
  buyButtonText: {
    color: Colors.white,
    fontSize: 16,
    fontWeight: 'bold',
  },
});
