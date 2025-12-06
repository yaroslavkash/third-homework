import React, { useState, useEffect } from 'react';
import { StyleSheet, View, SafeAreaView, Text, FlatList } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import ItemNote, { Note } from '../../components/ItemNote';
import ModalNotes from '../../components/ModalNotes';
import CustomButton from '../../components/CustomButton';
import useTheme from '../../hooks/useTheme';

export default function NotesApp() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [modalVisible, setModalVisible] = useState<boolean>(false);
  const [textNote, setTextNote] = useState<string>('');
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  const { colors } = useTheme();

  useEffect(() => {
    const loadNotes = async () => {
      try {
        const storedNotes = await AsyncStorage.getItem('notes');
        if (storedNotes) {
          setNotes(JSON.parse(storedNotes));
        }
      } catch (error) {
        console.log('Error loading notes:', error);
      } finally {
        setIsLoaded(true);
      }
    };
    loadNotes();
  }, []);

  useEffect(() => {
    const saveNotes = async () => {
      if (isLoaded) {
        try {
          await AsyncStorage.setItem('notes', JSON.stringify(notes));
        } catch (error) {
          console.log('Error saving notes:', error);
        }
      }
    };
    saveNotes();
  }, [notes, isLoaded]);

  const addNoteHandler = () => {
    if (textNote.trim().length === 0) return;

    const newNote: Note = {
      id: Math.random().toString(),
      text: textNote,
      done: false
    };

    setNotes(currentNotes => [newNote, ...currentNotes]);
    setTextNote('');
    setModalVisible(false);
  };

  const deleteNoteHandler = (id: string) => {
    setNotes(currentNotes => currentNotes.filter(note => note.id !== id));
  };

  const toggleNoteHandler = (id: string) => {
    setNotes(currentNotes =>
      currentNotes.map(note =>
        note.id === id ? { ...note, done: !note.done } : note
      )
    );
  };

  return (
    <SafeAreaView style={[styles.screen, { backgroundColor: colors.bg }]}>
      <View style={styles.header}>
        <Text style={[styles.headerTitle, { color: colors.text }]}>Мої нотатки</Text>
        <CustomButton
          title="+ Додати"
          onPress={() => setModalVisible(true)}
        />
      </View>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ItemNote
            item={item}
            onDelete={deleteNoteHandler}
            onToggle={toggleNoteHandler}
          />
        )}
      />

      <ModalNotes
        visible={modalVisible}
        onClose={() => setModalVisible(false)}
        textNote={textNote}
        setTextNote={setTextNote}
        onAddNote={addNoteHandler}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: 20,
  },
  header: {
    marginBottom: 20,
    marginTop: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: 'bold',
  },
});