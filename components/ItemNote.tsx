import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import useTheme from '../hooks/useTheme';

export interface Note {
    id: string;
    text: string;
    done: boolean;
}

interface ItemNoteProps {
    item: Note;
    onDelete: (id: string) => void;
    onToggle: (id: string) => void;
}

export default function ItemNote({ item, onDelete, onToggle }: ItemNoteProps) {
    const { colors } = useTheme();

    return (
        <View style={[styles.item, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <TouchableOpacity
                style={styles.textContainer}
                onPress={() => onToggle(item.id)}
            >
                <Text style={[
                    styles.text,
                    { color: colors.text },
                    item.done && { textDecorationLine: 'line-through', color: 'gray' }
                ]}>
                    {item.text}
                </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => onDelete(item.id)}>
                <Ionicons name="trash-outline" size={24} color={colors.danger} />
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    item: {
        padding: 15,
        borderRadius: 10,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
        borderWidth: 1,
    },
    textContainer: {
        flex: 1,
    },
    text: {
        fontSize: 16,
    },
});