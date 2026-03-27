import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TextInput, ScrollView, TouchableOpacity, SafeAreaView, KeyboardAvoidingView, Platform, StatusBar, Image, ActivityIndicator } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowLeft, Search, User, Phone } from 'lucide-react-native';
import * as Contacts from 'expo-contacts';
import { Colors } from '../constants/Colors';

export default function EnvoyerScreen() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState('');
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
              isFavorite: false, // We'll just use the first few as "Recent" for now
            }));
          setContacts(formattedContacts);
        }
      }
      setLoading(false);
    })();
  }, []);

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.phone.includes(searchQuery)
  );

  const renderContact = ({ item }: { item: any }) => (
    <TouchableOpacity 
      style={styles.contactItem}
      onPress={() => router.push({
        pathname: '/envoyer-montant',
        params: { name: item.name, phone: item.phone }
      } as any)}
    >
      <View style={styles.contactAvatar}>
        <User color={Colors.white} size={24} />
      </View>
      <View style={styles.contactInfo}>
        <Text style={styles.contactName}>{item.name}</Text>
        <Text style={styles.contactPhone}>{item.phone}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor={Colors.background} />
      
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft color={Colors.text} size={24} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Send money</Text>
        <Image
          source={require('../assets/images/wave-transfer.png')}
          style={styles.headerLogo}
          resizeMode="contain"
          accessibilityLabel="Logo Wave"
        />
      </View>

      <KeyboardAvoidingView 
        style={styles.container} 
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView style={styles.content} showsVerticalScrollIndicator={false} stickyHeaderIndices={[2]}>
          
          {/* Send to new number */}
          <TouchableOpacity style={styles.newNumberButton}>
            <View style={styles.newNumberAvatar}>
              <Phone color={Colors.white} size={20} />
            </View>
            <Text style={styles.newNumberText}>To a new number</Text>
          </TouchableOpacity>

          <View style={styles.divider} />

          {/* Search Bar - Sticky */}
          <View style={styles.searchContainerWrapper}>
            <View style={styles.searchContainer}>
              <Text style={styles.searchLabel}>To</Text>
              <TextInput
                style={styles.searchInput}
                placeholder="Search for a contact"
                placeholderTextColor={Colors.gray}
                value={searchQuery}
                onChangeText={setSearchQuery}
              />
              <Search color={Colors.gray} size={20} />
            </View>
          </View>

          {/* Contacts List */}
          <View style={styles.listContainer}>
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
              <>
                <Text style={styles.sectionTitle}>Recent contacts</Text>
                {filteredContacts.length > 0 ? (
                  <View>
                    {filteredContacts.slice(0, 3).map(item => (
                      <React.Fragment key={item.id}>
                        {renderContact({ item })}
                      </React.Fragment>
                    ))}
                  </View>
                ) : (
                  <Text style={{ color: Colors.gray, fontStyle: 'italic', marginBottom: 20 }}>No contacts found</Text>
                )}

                <Text style={[styles.sectionTitle, { marginTop: 24 }]}>All contacts</Text>
                <View>
                  {filteredContacts.map(item => (
                    <React.Fragment key={item.id}>
                      {renderContact({ item })}
                    </React.Fragment>
                  ))}
                </View>
              </>
            )}
          </View>

        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}



const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.background,
  },
  backButton: {
    padding: 8,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: Colors.text,
  },
  headerLogo: {
    width: 28,
    height: 28,
  },
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
  },
  newNumberButton: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  newNumberAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  newNumberText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary,
  },
  divider: {
    height: 8,
    backgroundColor: '#f3f4f6', // light gray
  },
  searchContainerWrapper: {
    backgroundColor: Colors.background,
    paddingHorizontal: 20,
    paddingVertical: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 5,
    elevation: 2,
  },
  searchLabel: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginRight: 12,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    color: Colors.text,
    padding: 0, // fix for Android
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.gray,
    marginBottom: 16,
    textTransform: 'uppercase',
  },
  contactItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  contactAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: '#cbd5e1', // slate-300
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  contactInfo: {
    flex: 1,
  },
  contactName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  contactPhone: {
    fontSize: 14,
    color: Colors.gray,
  },
});
