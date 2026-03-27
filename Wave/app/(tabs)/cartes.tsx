import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { Colors } from '../../constants/Colors';
import { Eye, Settings, Snowflake, CreditCard, ShieldCheck, Globe, SmartphoneNfc } from 'lucide-react-native';

export default function CartesScreen() {
  const [isFrozen, setIsFrozen] = useState(false);
  const [onlineEnabled, setOnlineEnabled] = useState(true);
  const [contactlessEnabled, setContactlessEnabled] = useState(true);
  const [showDetails, setShowDetails] = useState(false);

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Wave Card</Text>
      </View>
      
      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        
        {/* Virtual Card Rendering */}
        <View style={styles.cardContainer}>
          <View style={[styles.card, isFrozen && styles.cardFrozen]}>
            <View style={styles.cardTop}>
              <Text style={styles.cardBrand}>Wave</Text>
              <CreditCard color={Colors.white} size={24} />
            </View>
            
            <View style={styles.cardMiddle}>
              <Text style={styles.cardNumber}>
                {showDetails ? '4132 5678 9012 3456' : '•••• •••• •••• 3456'}
              </Text>
            </View>
            
            <View style={styles.cardBottom}>
              <View>
                <Text style={styles.cardLabel}>CARDHOLDER</Text>
                <Text style={styles.cardValue}>AHMED NDIAYE</Text>
              </View>
              <View>
                <Text style={styles.cardLabel}>EXPIRES</Text>
                <Text style={styles.cardValue}>{showDetails ? '12/28' : '••/••'}</Text>
              </View>
              <View>
                <Text style={styles.cardLabel}>CVV</Text>
                <Text style={styles.cardValue}>{showDetails ? '123' : '•••'}</Text>
              </View>
            </View>

            {isFrozen && (
              <View style={styles.frozenOverlay}>
                <Snowflake color={Colors.white} size={40} />
                <Text style={styles.frozenText}>Card frozen</Text>
              </View>
            )}
          </View>
        </View>

        {/* Quick Actions for Card */}
        <View style={styles.actionsContainer}>
          <TouchableOpacity 
            style={styles.actionButton} 
            onPress={() => setIsFrozen(!isFrozen)}
          >
            <View style={[styles.actionIcon, isFrozen ? styles.actionIconActive : null]}>
              <Snowflake color={isFrozen ? Colors.primary : Colors.text} size={24} />
            </View>
            <Text style={styles.actionText}>{isFrozen ? 'Unfreeze' : 'Freeze'}</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.actionButton}
            onPress={() => setShowDetails(!showDetails)}
          >
            <View style={[styles.actionIcon, showDetails ? styles.actionIconActive : null]}>
              <Eye color={showDetails ? Colors.primary : Colors.text} size={24} />
            </View>
            <Text style={styles.actionText}>{showDetails ? 'Hide' : 'Details'}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionButton}>
             <View style={styles.actionIcon}>
              <Settings color={Colors.text} size={24} />
            </View>
            <Text style={styles.actionText}>Settings</Text>
          </TouchableOpacity>
        </View>

        {/* Card Settings */}
        <View style={styles.settingsContainer}>
          <Text style={styles.settingsTitle}>Security & Limits</Text>
          
          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIconBg, { backgroundColor: Colors.iconBgBlue }]}>
                <Globe color={Colors.primary} size={20} />
              </View>
              <View>
                <Text style={styles.settingName}>Online payments</Text>
                <Text style={styles.settingDesc}>Buy on the internet</Text>
              </View>
            </View>
            <Switch 
              value={onlineEnabled} 
              onValueChange={setOnlineEnabled}
              trackColor={{ false: '#d1d5db', true: Colors.primary }}
              thumbColor={Colors.white}
              disabled={isFrozen}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIconBg, { backgroundColor: Colors.iconBgPurple }]}>
                <SmartphoneNfc color="#a855f7" size={20} />
              </View>
               <View>
                <Text style={styles.settingName}>Contactless payment</Text>
                <Text style={styles.settingDesc}>Pay via POS terminals</Text>
              </View>
            </View>
            <Switch 
              value={contactlessEnabled} 
              onValueChange={setContactlessEnabled}
              trackColor={{ false: '#d1d5db', true: Colors.primary }}
              thumbColor={Colors.white}
              disabled={isFrozen}
            />
          </View>

          <View style={styles.settingItem}>
            <View style={styles.settingLeft}>
              <View style={[styles.settingIconBg, { backgroundColor: Colors.iconBgGreen }]}>
                <ShieldCheck color={Colors.success} size={20} />
              </View>
               <View>
                <Text style={styles.settingName}>Weekly limit</Text>
                <Text style={styles.settingDesc}>250 000 F / 500 000 F</Text>
              </View>
            </View>
            <TouchableOpacity>
               <Text style={styles.modifyText}>Edit</Text>
            </TouchableOpacity>
          </View>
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
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: Colors.white,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  cardContainer: {
    padding: 20,
    alignItems: 'center',
    marginTop: 10,
  },
  card: {
    width: '100%',
    height: 220,
    backgroundColor: Colors.cardBanner,
    borderRadius: 24,
    padding: 24,
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.25,
    shadowRadius: 15,
    elevation: 10,
    overflow: 'hidden',
  },
  cardFrozen: {
    opacity: 0.8,
  },
  frozenOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 10,
  },
  frozenText: {
    color: Colors.white,
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 8,
  },
  cardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cardBrand: {
    color: Colors.white,
    fontSize: 24,
    fontWeight: '900',
    letterSpacing: 1,
  },
  cardMiddle: {
    alignItems: 'center',
    marginTop: 20,
  },
  cardNumber: {
    color: Colors.white,
    fontSize: 22,
    fontWeight: 'bold',
    letterSpacing: 2,
  },
  cardBottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
  },
  cardLabel: {
    color: 'rgba(255,255,255,0.6)',
    fontSize: 10,
    marginBottom: 4,
  },
  cardValue: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: 30,
    paddingVertical: 20,
    paddingHorizontal: 20,
    backgroundColor: Colors.white,
    marginBottom: 20,
  },
  actionButton: {
    alignItems: 'center',
  },
  actionIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 8,
  },
  actionIconActive: {
    backgroundColor: Colors.iconBgBlue,
  },
  actionText: {
    fontSize: 13,
    fontWeight: '500',
    color: Colors.text,
  },
  settingsContainer: {
    backgroundColor: Colors.white,
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 40,
  },
  settingsTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: 16,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIconBg: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  settingName: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 4,
  },
  settingDesc: {
    fontSize: 13,
    color: Colors.gray,
  },
  modifyText: {
    color: Colors.primary,
    fontWeight: '600',
    fontSize: 14,
  },
});
