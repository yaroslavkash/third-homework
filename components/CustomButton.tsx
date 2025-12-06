import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle } from 'react-native';

interface CustomButtonProps {
    title: string;
    onPress: () => void;
    variant?: 'primary' | 'secondary' | 'danger';
    style?: ViewStyle;
}

export default function CustomButton({
    title,
    onPress,
    variant = 'primary',
    style
}: CustomButtonProps) {

    let backgroundColor = '#007AFF';
    if (variant === 'secondary') backgroundColor = '#8E8E93';
    if (variant === 'danger') backgroundColor = '#FF3B30';

    return (
        <TouchableOpacity
            style={[styles.button, { backgroundColor }, style]}
            onPress={onPress}
            activeOpacity={0.7}
        >
            <Text style={styles.text}>{title}</Text>
        </TouchableOpacity>
    );
}

const styles = StyleSheet.create({
    button: {
        paddingVertical: 12,
        paddingHorizontal: 20,
        borderRadius: 10,
        alignItems: 'center',
        justifyContent: 'center',
        marginVertical: 5,
    },
    text: {
        color: 'white',
        fontSize: 16,
        fontWeight: '600',
    },
});