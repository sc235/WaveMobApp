import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, SafeAreaView, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Colors } from '../constants/Colors';
import { LogOut, ChevronLeft, ShieldAlert, CircleHelp } from 'lucide-react-native';

export default function SettingsScreen() {
  const router = useRouter();

  const handleLogout = () => {
    Alert.alert(
      "Log out",
      "Are you sure you want to log out of your account?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Log out", 
          style: "destructive",
          onPress: () => {
            // On garde le compte local, on revient juste à l'écran de connexion
            router.replace({ pathname: '/auth/pin', params: { mode: 'login' } } as any);
          }
        }
      ]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ChevronLeft color={Colors.text} size={28} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Settings</Text>
        <View style={styles.placeholder} />
      </View>

      <View style={styles.container}>
        
        <View style={styles.group}>
          <TouchableOpacity style={styles.item} onPress={() => router.push('/settings/privacy')}>
            <ShieldAlert color={Colors.gray} size={24} />
            <Text style={styles.itemText}>Privacy and security</Text>
          </TouchableOpacity>
          <View style={styles.divider} />
          <TouchableOpacity style={styles.item} onPress={() => router.push('/settings/help')}>
             <CircleHelp color={Colors.gray} size={24} />
            <Text style={styles.itemText}>Help and support</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.group}>
          <TouchableOpacity style={styles.logoutItem} onPress={handleLogout}>
            <LogOut color="red" size={24} />
            <Text style={styles.logoutText}>Log out</Text>
          </TouchableOpacity>
        </View>

      </View>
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
    paddingTop: 20,
    paddingBottom: 15,
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.text,
  },
  placeholder: {
    width: 36,
  },
  container: {
    flex: 1,
    padding: 20,
  },
  group: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    marginBottom: 20,
    overflow: 'hidden',
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
  },
  itemText: {
    fontSize: 16,
    color: Colors.text,
    marginLeft: 16,
  },
  divider: {
    height: 1,
    backgroundColor: Colors.divider,
    marginLeft: 56, // Push past icon
  },
  logoutItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    justifyContent: 'center',
  },
  logoutText: {
    fontSize: 16,
    color: 'red',
    fontWeight: 'bold',
    marginLeft: 12,
  },
});
