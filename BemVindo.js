import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  TouchableOpacity,
} from 'react-native';

export default function BemVindo({ navigation }) {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <TouchableOpacity style={styles.logoutButton} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Seja bem-vindo(a)!</Text>
        <Text style={styles.subtitle}>É um prazer ter você aqui.</Text>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Escala de Serviços - Próximas Missas</Text>

          <View style={styles.eventCard}>
            <Text style={styles.eventTitle}>19/03 - Quinta-feira - 19h</Text>
            <Text style={styles.eventText}><Text style={styles.eventLabel}>Ofertório: </Text>Matheus e Camila</Text>
            <Text style={styles.eventText}><Text style={styles.eventLabel}>Sino: </Text>Matheus</Text>
          </View>

          <View style={styles.eventCard}>
            <Text style={[styles.eventTitle, styles.eventTitleBold]}>21/03 - Sábado - 19h</Text>
            <Text style={styles.eventText}><Text style={styles.eventLabel}>Cruz:</Text> Pedro</Text>
            <Text style={styles.eventText}><Text style={styles.eventLabel}>Velas:</Text> Ana e Maria</Text>
            <Text style={styles.eventText}><Text style={styles.eventLabel}>Servir:</Text> Pedro, Ana e Maria</Text>
            <Text style={styles.eventText}><Text style={styles.eventLabel}>Sino:</Text> Pedro</Text>
            <Text style={styles.eventText}><Text style={styles.eventLabel}>Missal:</Text> Marina</Text>
          </View>

          <View style={styles.eventCard}>
            <Text style={[styles.eventTitle, styles.eventTitleBold]}>22/03 - Domingo - 08h</Text>
            <Text style={styles.eventText}><Text style={styles.eventLabel}>Turíbulo:</Text> Matheus</Text>
            <Text style={styles.eventText}><Text style={styles.eventLabel}>Naveta:</Text> Camila</Text>
            <Text style={styles.eventText}><Text style={styles.eventLabel}>Cruz:</Text> Pedro</Text>
            <Text style={styles.eventText}><Text style={styles.eventLabel}>Velas:</Text> Ana e Maria</Text>
            <Text style={styles.eventText}><Text style={styles.eventLabel}>Servir:</Text> Pedro, Ana e Maria</Text>
            <Text style={styles.eventText}><Text style={styles.eventLabel}>Sino:</Text> Pedro</Text>
            <Text style={styles.eventText}><Text style={styles.eventLabel}>Missal:</Text> Marina</Text>
          </View>

          <View style={styles.eventCard}>
            <Text style={[styles.eventTitle, styles.eventTitleBold]}>22/03 - Domingo - 19h</Text>
            <Text style={styles.eventText}><Text style={styles.eventLabel}>Cruz:</Text> Pedro</Text>
            <Text style={styles.eventText}><Text style={styles.eventLabel}>Velas:</Text> Ana e Maria</Text>
            <Text style={styles.eventText}><Text style={styles.eventLabel}>Servir:</Text> Pedro, Ana e Maria</Text>
            <Text style={styles.eventText}><Text style={styles.eventLabel}>Sino:</Text> Pedro</Text>
            <Text style={styles.eventText}><Text style={styles.eventLabel}>Missal:</Text> Marina</Text>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#fff' },
  container: { flex: 1, alignItems: 'center', justifyContent: 'flex-start', paddingTop: 40, paddingHorizontal: 20 },
  title: { fontSize: 28, fontWeight: 'bold', color: '#000', textAlign: 'center' },
  subtitle: { fontSize: 16, color: '#000', marginTop: 8, textAlign: 'center' },
  section: { width: '100%', marginTop: 28 },
  sectionTitle: { fontSize: 20, fontWeight: 'bold', color: '#000', marginBottom: 12, textAlign: 'center' },
  eventCard: { backgroundColor: '#f2f2f2', borderRadius: 10, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: '#ccc' },
  eventLabel: { fontSize: 14, fontWeight: 'bold', color: '#333' },
  logoutButton: { position: 'absolute', top: 12, right: 12, padding: 8, backgroundColor: '#C62828', borderRadius: 6 },
  logoutText: { color: '#fff', fontWeight: 'bold' },
  eventTitle: { fontSize: 16, fontWeight: 'bold', marginBottom: 6, color: '#333' },
  eventText: { fontSize: 14, color: '#333', marginBottom: 2 },
  eventLabel: { fontWeight: 'bold', color: '#333' },
  eventTitleBold: { fontWeight: 'bold' },
});
