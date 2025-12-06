import React from 'react';
import { Modal, View, TextInput, StyleSheet, Text, KeyboardAvoidingView, Platform } from 'react-native';
import CustomButton from '../components/CustomButton';
import useTheme from '../hooks/useTheme';

interface ModalNotesProps {
    visible: boolean;
    onClose: () => void;
    textNote: string;
    setTextNote: (text: string) => void;
    onAddNote: () => void;
}

export default function ModalNotes({
    visible,
    onClose,
    textNote,
    setTextNote,
    onAddNote
}: ModalNotesProps) {

    const { colors } = useTheme();

    return (
        <Modal visible={visible} animationType="slide" transparent={true}>
            <KeyboardAvoidingView
                behavior={Platform.OS === "ios" ? "padding" : "height"}
                style={styles.centeredView}
            >
                <View style={[styles.modalView, { backgroundColor: colors.bg, borderColor: colors.border }]}>
                    <Text style={[styles.title, { color: colors.text }]}>Нова нотатка</Text>

                    <TextInput
                        placeholder="Введіть текст..."
                        placeholderTextColor="gray"
                        style={[
                            styles.input,
                            {
                                backgroundColor: colors.card,
                                color: colors.text,
                                borderColor: colors.border
                            }
                        ]}
                        value={textNote}
                        onChangeText={setTextNote}
                    />

                    <View style={styles.buttonContainer}>
                        <CustomButton
                            title="Додати"
                            onPress={onAddNote}
                            variant="primary"
                            style={{ flex: 1, marginRight: 5 }}
                        />

                        <CustomButton
                            title="Відміна"
                            onPress={onClose}
                            variant="danger"
                            style={{ flex: 1, marginLeft: 5 }}
                        />
                    </View>
                </View>
            </KeyboardAvoidingView>
        </Modal>
    );
}

const styles = StyleSheet.create({
    centeredView: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: 'rgba(0,0,0,0.5)',
    },
    modalView: {
        width: '90%',
        padding: 20,
        borderRadius: 20,
        borderWidth: 1,
        alignItems: 'center',
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.25,
        shadowRadius: 4,
        elevation: 5,
    },
    title: {
        fontSize: 24,
        fontWeight: 'bold',
        marginBottom: 20,
    },
    input: {
        width: '100%',
        borderWidth: 1,
        padding: 15,
        marginBottom: 20,
        borderRadius: 10,
    },
    buttonContainer: {
        flexDirection: 'row',
        width: '100%',
        justifyContent: 'space-between',
    }
});