import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Settings, LogOut, ChevronRight, Bell, ShieldCheck, CreditCard, HelpCircle, Share2, MapPin } from 'lucide-react-native';
import { Colors } from '../../constants/Colors';
import { storage } from '../../utils/storage';

export default function ProfilScreen() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const loadUser = async () => {
      const data = await storage.loadUser();
      if (data) {
        setUser(data);
      }
    };
    loadUser();
  }, []);

  const handleLogout = () => {
    Alert.alert(
      "Log out",
      "Are you sure you want to log out?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Log out", 
          style: "destructive",
          onPress: () => router.replace({ pathname: '/auth/pin', params: { mode: 'login' } } as any)
        }
      ]
    );
  };

  const ProfileItem = ({ icon: Icon, title, subtitle, onPress, color = Colors.primary }: any) => (
    <TouchableOpacity style={styles.item} onPress={onPress}>
      <View style={[styles.iconBg, { backgroundColor: `${color}15` }]}>
        <Icon color={color} size={20} />
      </View>
      <View style={styles.itemContent}>
        <Text style={styles.itemTitle}>{title}</Text>
        {subtitle && <Text style={styles.itemSubtitle}>{subtitle}</Text>}
      </View>
      <ChevronRight color={Colors.gray} size={20} />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <Text style={styles.headerTitle}>My Profile</Text>
        <TouchableOpacity style={styles.notificationButton}>
           <Bell color={Colors.text} size={24} />
           <View style={styles.badge} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
        {/* User Hero */}
        <View style={styles.heroCard}>
          <View style={styles.avatarContainer}>
             <Text style={styles.avatarText}>{user?.name?.charAt(0) || 'U'}</Text>
          </View>
          <View style={styles.heroText}>
            <Text style={styles.heroName}>{user?.name || 'Ahmed Ndiaye'}</Text>
            <Text style={styles.heroPhone}>+221 {user?.phoneNumber || '77 123 45 67'}</Text>
          </View>
          <TouchableOpacity style={styles.editButton} onPress={() => router.push('/edit-profile' as any)}>
            <Text style={styles.editButtonText}>Edit</Text>
          </TouchableOpacity>
        </View>

        {/* Account Section */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Account Security</Text>
          <View style={styles.card}>
            <ProfileItem 
              icon={ShieldCheck} 
              title="Identity Verification" 
              subtitle="Verified with ID" 
              color="#10b981"
            />
            <View style={styles.divider} />
            <ProfileItem 
              icon={Settings} 
              title="Settings" 
              subtitle="PIN, Privacy, Permissions" 
              onPress={() => router.push('/settings' as any)}
            />
             <View style={styles.divider} />
            <ProfileItem 
              icon={CreditCard} 
              title="Saved Methods" 
              subtitle="Bank accounts & cards" 
              color="#a855f7"
              onPress={() => router.push('/cartes' as any)}
            />
          </View>
        </View>

        {/* Support Section */}
        <View style={styles.section}>
          <Text style={styles.sectionLabel}>Tools & Support</Text>
          <View style={styles.card}>
             <ProfileItem 
              icon={MapPin} 
              title="Find an Agent" 
              subtitle="Withdraw or deposit cash" 
              color="#ef4444"
            />
            <View style={styles.divider} />
            <ProfileItem 
              icon={HelpCircle} 
              title="Help Center" 
              onPress={() => router.push('/settings/help' as any)}
            />
            <View style={styles.divider} />
            <ProfileItem 
              icon={Share2} 
              title="Refer a Friend" 
              color="#ea580c"
            />
          </View>
        </View>

        {/* Danger Zone */}
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LogOut color="#ef4444" size={20} />
          <Text style={styles.logoutText}>Log Out Account</Text>
        </TouchableOpacity>

        <Text style={styles.footerText}>Wave Clone v1.0.5 • Made with ❤️</Text>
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
    paddingHorizontal: 20,
    paddingVertical: 15,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '800',
    color: Colors.text,
  },
  notificationButton: {
    padding: 4,
    position: 'relative',
  },
  badge: {
    position: 'absolute',
    top: 4,
    right: 4,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: Colors.primary,
    borderWidth: 2,
    borderColor: Colors.white,
  },
  container: {
    flex: 1,
    padding: 16,
  },
  heroCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 20,
    borderRadius: 24,
    marginBottom: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 2,
  },
  avatarContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: Colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 16,
  },
  avatarText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.white,
  },
  heroText: {
    flex: 1,
  },
  heroName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.text,
  },
  heroPhone: {
    fontSize: 14,
    color: Colors.gray,
    marginTop: 2,
  },
  editButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    backgroundColor: '#f0f9ff',
  },
  editButtonText: {
    color: Colors.primary,
    fontWeight: '700',
    fontSize: 12,
  },
  section: {
    marginBottom: 24,
  },
  sectionLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: Colors.gray,
    marginBottom: 10,
    marginLeft: 4,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 8,
    elevation: 1,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  itemContent: {
    flex: 1,
    marginLeft: 14,
  },
  itemTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
  },
  itemSubtitle: {
    fontSize: 12,
    color: Colors.gray,
    marginTop: 2,
  },
  iconBg: {
    width: 40,
    height: 40,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: Colors.divider,
    marginLeft: 70,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#fff1f2',
    padding: 18,
    borderRadius: 20,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: '#fee2e2',
  },
  logoutText: {
    color: '#ef4444',
    fontSize: 16,
    fontWeight: 'bold',
    marginLeft: 12,
  },
  footerText: {
    textAlign: 'center',
    color: '#cbd5e1',
    fontSize: 12,
    marginBottom: 100, // Extra space for tab bar
  },
});
