import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { COLORS } from '../styles/theme';

export default function MobileHeader({ title = 'Gestión Deportiva', navigation }) {
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);

    try {
      await AsyncStorage.removeItem('sesion_deportes');
    } catch (e) {
      console.error(e);
    } finally {
      setLoggingOut(false);
    }

    const navTarget = navigation?.getParent ? navigation.getParent() : navigation;
    if (navTarget?.reset) {
      navTarget.reset({
        index: 0,
        routes: [{ name: 'Login' }],
      });
    } else if (navigation?.replace) {
      navigation.replace('Login');
    }
  };

  return (
    <View style={styles.header}>
      <Text style={styles.title} numberOfLines={1}>
        {title}
      </Text>

      <TouchableOpacity
        onPress={handleLogout}
        style={[styles.logoutBtn, loggingOut && { opacity: 0.7 }]}
        disabled={loggingOut}
      >
        <Text style={styles.logoutText}>{loggingOut ? 'Saliendo...' : 'Salir'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: COLORS.text,
    paddingTop: 46,
    paddingBottom: 14,
    paddingHorizontal: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '700',
    flex: 1,
    marginRight: 10,
  },
  logoutBtn: {
    backgroundColor: COLORS.primary,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 18,
  },
  logoutText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
  },
});