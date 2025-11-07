import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Image, Alert, ScrollView } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as ImagePicker from 'expo-image-picker';
import { v4 as uuidv4 } from 'uuid';

const STORAGE_KEY = 'events';

export default function AddEventScreen({ navigation }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [photoUri, setPhotoUri] = useState(null);

  async function pickImage() {
    const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso denegado', 'Permiso para acceder a la galería denegado.');
      return;
    }
    const result = await ImagePicker.launchImageLibraryAsync({ quality: 0.6, base64: false });
    if (!result.cancelled) setPhotoUri(result.uri);
  }

  async function takePhoto() {
    const { status } = await ImagePicker.requestCameraPermissionsAsync();
    if (status !== 'granted') {
      Alert.alert('Permiso denegado', 'Permiso para usar la cámara denegado.');
      return;
    }
    const result = await ImagePicker.launchCameraAsync({ quality: 0.6, base64: false });
    if (!result.cancelled) setPhotoUri(result.uri);
  }

  async function save() {
    if (!title.trim()) {
      Alert.alert('Validación', 'El título es obligatorio.');
      return;
    }
    const newEvent = {
      id: uuidv4(),
      date: new Date().toISOString(),
      title: title.trim(),
      description: description.trim(),
      photo: photoUri || null
    };
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      const list = raw ? JSON.parse(raw) : [];
      list.push(newEvent);
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(list));
      navigation.goBack();
    } catch (e) {
      console.error('Error saving event', e);
      Alert.alert('Error', 'No se pudo guardar el evento.');
    }
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.label}>Título</Text>
      <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="Ej. Incendio en bodega" />
      <Text style={styles.label}>Descripción</Text>
      <TextInput style={[styles.input, { height: 100 }]} multiline value={description} onChangeText={setDescription} placeholder="Detalles..." />
      <View style={styles.photoRow}>
        <Button title="Tomar foto" onPress={takePhoto} />
        <View style={{ width: 12 }} />
        <Button title="Elegir de galería" onPress={pickImage} />
      </View>
      {photoUri ? <Image source={{ uri: photoUri }} style={styles.preview} /> : null}
      <View style={{ height: 12 }} />
      <Button title="Guardar evento" onPress={save} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 12 },
  label: { fontWeight: '600', marginTop: 8 },
  input: { borderWidth: 1, borderColor: '#ccc', padding: 8, borderRadius: 6, marginTop: 6 },
  photoRow: { flexDirection: 'row', marginTop: 12 },
  preview: { marginTop: 12, width: '100%', height: 240, borderRadius: 6 }
});
