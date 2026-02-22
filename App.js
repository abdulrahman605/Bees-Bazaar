import React from 'react';
import { SafeAreaView, View, Text, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { StatusBar } from 'expo-status-bar';

const SECTIONS = [
  {
    title: 'E-Services',
    items: ['Electric Bill', 'Telephone Bill', 'Birth Certificate', 'Passport', 'And etc.']
  },
  {
    title: 'Travels',
    items: ['Train Tickets', 'Bus Tickets', 'Flight Tickets', 'National Tours', 'International Tours']
  },
  {
    title: 'Transport',
    items: ['Auto Booking', 'Car Booking', 'Bus Timings', 'Train Timing']
  },
  {
    title: 'Daily Fresh',
    items: ['Meat', 'Chicken', 'Fish', 'Fruits', 'Vegetables', 'Groceries', 'Chocolates', 'Ice Cream', 'Fresh Milk']
  }
];

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <StatusBar style="auto" />
      <View style={styles.header}>
        <TouchableOpacity activeOpacity={0.8} style={styles.logoWrap}>
          <Text style={styles.logo}>🐝</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Bees Bazaar</Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {SECTIONS.map((section) => (
          <View key={section.title} style={styles.card}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.itemsRow}>
              {section.items.map((item) => (
                <View key={item} style={styles.chip}>
                  <Text style={styles.chipText}>{item}</Text>
                </View>
              ))}
            </View>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 16, backgroundColor: '#fff' },
  logoWrap: { width: 48, height: 48, borderRadius: 24, backgroundColor: '#FFF7E6', alignItems: 'center', justifyContent: 'center' },
  logo: { fontSize: 28 },
  title: { fontSize: 20, marginLeft: 12, fontWeight: '700' },
  content: { padding: 16, paddingBottom: 40 },
  card: { marginBottom: 14, padding: 12, borderRadius: 8, backgroundColor: '#FAFAFA', shadowColor: '#000', shadowOpacity: 0.03, shadowRadius: 4 },
  sectionTitle: { fontSize: 16, fontWeight: '600', marginBottom: 8 },
  itemsRow: { flexDirection: 'row', flexWrap: 'wrap' },
  chip: { backgroundColor: '#FFF', paddingVertical: 6, paddingHorizontal: 10, marginRight: 8, marginBottom: 8, borderRadius: 16, borderWidth: 1, borderColor: '#EEE' },
  chipText: { fontSize: 13 }
});
