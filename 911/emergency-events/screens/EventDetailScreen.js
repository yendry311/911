import React from 'react';
import { View, Text, Image, StyleSheet, ScrollView } from 'react-native';

export default function EventDetailScreen({ route }) {
  const { event } = route.params;
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>{event.title}</Text>
      <Text style={styles.date}>{new Date(event.date).toLocaleString()}</Text>
      {event.photo ? <Image source={{ uri: event.photo }} style={styles.photo} /> : null}
      <Text style={styles.desc}>{event.description || 'Sin descripción.'}</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12 },
  title: { fontSize: 20, fontWeight: '700' },
  date: { color: '#666', marginTop: 4 },
  photo: { marginTop: 12, width: '100%', height: 300, borderRadius: 6 },
  desc: { marginTop: 12, fontSize: 16 }
});
