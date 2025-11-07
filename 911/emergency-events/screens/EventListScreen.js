import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet, Button } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'events';

export default function EventListScreen({ navigation }) {
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', loadEvents);
    loadEvents();
    return unsubscribe;
  }, [navigation]);

  async function loadEvents() {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      const list = raw ? JSON.parse(raw) : [];
      list.sort((a,b) => new Date(b.date) - new Date(a.date));
      setEvents(list);
    } catch (e) {
      console.error('Error loading events', e);
    }
  }

  function renderItem({ item }) {
    return (
      <TouchableOpacity style={styles.item} onPress={() => navigation.navigate('EventDetail', { event: item })}>
        <Text style={styles.title}>{item.title}</Text>
        <Text style={styles.date}>{new Date(item.date).toLocaleString()}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={styles.container}>
      <Button title="Añadir evento" onPress={() => navigation.navigate('AddEvent')} />
      {events.length === 0 ? (
        <View style={styles.empty}>
          <Text>No hay eventos registrados.</Text>
        </View>
      ) : (
        <FlatList
          data={events}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 12 },
  item: { padding: 12, borderBottomWidth: 1, borderBottomColor: '#ddd' },
  title: { fontSize: 16, fontWeight: '600' },
  date: { fontSize: 12, color: '#666', marginTop: 4 },
  empty: { flex:1, alignItems: 'center', justifyContent: 'center' }
});
