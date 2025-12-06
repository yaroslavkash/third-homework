import { useColorScheme } from 'react-native';

interface ThemeColors {
    text: string;
    bg: string;
    card: string;
    border: string;
    primary: string;
    danger: string;
}

const Colors: { light: ThemeColors; dark: ThemeColors } = {
    light: {
        text: '#000000',
        bg: '#ffffff',
        card: '#f9f9f9',
        border: '#cccccc',
        primary: '#007AFF',
        danger: '#FF3B30',
    },
    dark: {
        text: '#ffffff',
        bg: '#121212',
        card: '#1E1E1E',
        border: '#333333',
        primary: '#0A84FF',
        danger: '#FF453A',
    },
};

export default function useTheme() {
    const colorScheme = useColorScheme();
    const theme = colorScheme === 'dark' ? 'dark' : 'light';

    return {
        colors: Colors[theme],
        isDark: theme === 'dark',
    };
}