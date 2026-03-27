import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, ScrollView } from 'react-native';
import { Colors } from '../../constants/Colors';
import { Landmark, UserPlus, ReceiptText, ChevronRight } from 'lucide-react-native';

interface OptionItemProps {
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  subtitle: string;
  onPress?: () => void;
}

const OptionItem = ({ icon, iconBg, title, subtitle, onPress }: OptionItemProps) => (
  <TouchableOpacity style={styles.optionContainer} onPress={onPress}>
    <View style={[styles.iconContainer, { backgroundColor: iconBg }]}>
      {icon}
    </View>
    <View style={styles.textContainer}>
      <Text style={styles.optionTitle}>{title}</Text>
      <Text style={styles.optionSubtitle}>{subtitle}</Text>
    </View>
    <ChevronRight color={Colors.gray} size={20} />
  </TouchableOpacity>
);

export default function AjouterScreen() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Add</Text>
      </View>
      
      <ScrollView style={styles.container}>
        <Text style={styles.sectionTitle}>What do you want to add?</Text>
        
        <View style={styles.cardContainer}>
          <OptionItem 
            icon={<Landmark color={Colors.primary} size={24} />}
            iconBg={Colors.iconBgBlue}
            title="Add money"
            subtitle="Via UBA or another bank card"
          />
          <View style={styles.divider} />
          
          <OptionItem 
            icon={<UserPlus color={Colors.success} size={24} />}
            iconBg={Colors.iconBgGreen}
            title="New recipient"
            subtitle="Add a number to send money"
          />
          <View style={styles.divider} />
          
          <OptionItem 
            icon={<ReceiptText color="#ea580c" size={24} />}
            iconBg={Colors.iconBgOrange}
            title="New biller"
            subtitle="To pay Senelec, Sen'Eau, or Canal+"
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: Colors.white,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.text,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    padding: 20,
  },
  sectionTitle: {
    fontSize: 16,
    color: Colors.gray,
    marginBottom: 15,
    marginTop: 10,
  },
  cardContainer: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    paddingVertical: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  optionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  iconContainer: {
    width: 48,
    height: 48,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  textContainer: {
    flex: 1,
  },
  optionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 4,
  },
  optionSubtitle: {
    fontSize: 13,
    color: Colors.gray,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.divider,
    marginLeft: 80, // Align with text
  },
});
