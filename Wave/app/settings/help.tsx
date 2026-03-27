import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Alert, Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { ChevronLeft, Phone, MessageSquare, HelpCircle, AlertTriangle, ChevronRight } from 'lucide-react-native';
import { Colors } from '../../constants/Colors';

export default function HelpScreen() {
  const router = useRouter();

  const handleCall = () => {
    Alert.alert('Call Support', 'Do you want to call Wave customer service at 2111?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Call', onPress: () => Linking.openURL('tel:2111') }
    ]);
  };

  const supportItems = [
    { 
      id: 'call', 
      title: 'Call us', 
      subtitle: 'Available 24/7 (Free from a Wave line)',
      icon: <Phone color={Colors.primary} size={22} />,
      onPress: handleCall
    },
    { 
      id: 'chat', 
      title: 'Chat with us', 
      subtitle: 'Talk to an agent on WhatsApp',
      icon: <MessageSquare color={Colors.success} size={22} />,
      onPress: () => Alert.alert('Chat', 'Opening WhatsApp support...')
    },
  ];

  const infoItems = [
    { 
      id: 'faq', 
      title: 'Frequently Asked Questions', 
      subtitle: 'Common questions about Wave',
      icon: <HelpCircle color="#a855f7" size={22} />,
      onPress: () => Alert.alert('FAQ', 'Redirecting to FAQ page...')
    },
    { 
      id: 'fraud', 
      title: 'Report a fraud', 
      subtitle: 'Suspect an unusual activity?',
      icon: <AlertTriangle color="#ef4444" size={22} />,
      onPress: () => Alert.alert('Report Fraud', 'Contact our emergency security team immediately.')
    },
  ];

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ChevronLeft color={Colors.text} size={28} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Help & Support</Text>
        <View style={{ width: 40 }} />
      </View>

      <ScrollView style={styles.container}>
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Contact Us</Text>
          <View style={styles.card}>
            {supportItems.map((item, index) => (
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
                {index < supportItems.length - 1 && <View style={styles.divider} />}
              </React.Fragment>
            ))}
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Resources</Text>
          <View style={styles.card}>
            {infoItems.map((item, index) => (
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
                {index < infoItems.length - 1 && <View style={styles.divider} />}
              </React.Fragment>
            ))}
          </View>
        </View>
        
        <Text style={styles.versionHeader}>WAVE CLONE v1.0.4</Text>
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
    borderRadius: 10,
    backgroundColor: '#f8fafc',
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
  versionHeader: {
    textAlign: 'center',
    fontSize: 12,
    color: '#cbd5e1',
    marginTop: 10,
    marginBottom: 30,
    fontWeight: '600',
  },
});
