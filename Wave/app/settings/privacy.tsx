import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Switch, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, ShieldCheck, Fingerprint, Smartphone, FileText, ChevronRight } from 'lucide-react-native';
import { Colors } from '../../constants/Colors';

export default function PrivacyScreen() {
  const router = useRouter();
  const [biometricsEnabled, setBiometricsEnabled] = useState(true);

  const securityItems = [
    { 
      id: 'pin', 
      title: 'Change PIN code', 
      subtitle: 'Last changed 3 months ago',
      icon: <ShieldCheck color={Colors.primary} size={22} />,
      onPress: () => Alert.alert('Information', 'This feature will be available soon.')
    },
    { 
      id: 'devices', 
      title: 'Trusted devices', 
      subtitle: 'Manage devices that can access your account',
      icon: <Smartphone color={Colors.primary} size={22} />,
      onPress: () => Alert.alert('Trusted Devices', 'Current Device: Samsung Galaxy S21 (This device)')
    },
    { 
      id: 'policy', 
      title: 'Privacy Policy', 
      subtitle: 'How we protect your data',
      icon: <FileText color={Colors.primary} size={22} />,
      onPress: () => Alert.alert('Privacy Policy', 'Standard Wave Privacy Policy v2.1')
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ChevronLeft color={Colors.text} size={28} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Privacy & Security</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.container}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Login Security</Text>
          <View style={styles.card}>
            <View style={styles.item}>
              <View style={styles.iconContainer}>
                <Fingerprint color={Colors.primary} size={22} />
              </View>
              <View style={styles.itemTextContainer}>
                <Text style={styles.itemTitle}>Biometric Authentication</Text>
                <Text style={styles.itemSubtitle}>Use fingerprint or face ID to log in</Text>
              </View>
              <Switch 
                value={biometricsEnabled} 
                onValueChange={setBiometricsEnabled}
                trackColor={{ false: '#d1d5db', true: Colors.primary }}
              />
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account Protection</Text>
          <View style={styles.card}>
            {securityItems.map((item, index) => (
              <React.Fragment key={item.id}>
                <TouchableOpacity style={styles.item} onPress={item.onPress}>
                  <View style={styles.iconContainer}>
                    {item.icon}
                  </View>
                  <View style={styles.itemTextContainer}>
                    <Text style={styles.itemTitle}>{item.title}</Text>
                    <Text style={styles.itemSubtitle}>{item.subtitle}</Text>
                  </View>
                  <ChevronRight color={Colors.gray} size={20} />
                </TouchableOpacity>
                {index < securityItems.length - 1 && <View style={styles.divider} />}
              </React.Fragment>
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
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  container: {
    flex: 1,
    padding: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: Colors.gray,
    marginBottom: 8,
    marginLeft: 4,
    textTransform: 'uppercase',
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f9ff',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  itemTextContainer: {
    flex: 1,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  itemSubtitle: {
    fontSize: 13,
    color: Colors.gray,
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.divider,
    marginLeft: 68,
  },
});
