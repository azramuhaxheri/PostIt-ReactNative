import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function WelcomeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>Post It</Text>
      <Text style={styles.tagline}>Share moments. Stay connected.</Text>

      <TouchableOpacity
        style={styles.primary}
        onPress={() => navigation.replace('MainTabs')}
      >
        <Text style={styles.primaryText}>Continue as Guest</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff', padding: 20 },
  logo: { fontSize: 48, fontWeight: 'bold', color: '#FF8501', marginBottom: 10 },
  tagline: { color: '#555', marginBottom: 40, textAlign: 'center' },
  primary: { backgroundColor: '#FF8501', padding: 16, borderRadius: 12, width: '80%' },
  primaryText: { color: '#fff', fontWeight: 'bold', textAlign: 'center', fontSize: 18 },
});
