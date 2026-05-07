export interface ThemeColors {
  bg: string;
  fg: string;
  muted: string;
  surface: string;
  border: string;
  accent: string;
}

export interface ThemeFonts {
  headline: string;
}

export interface Theme {
  colors: ThemeColors;
  fonts: ThemeFonts;
  cardStyle: 'outlined' | 'filled' | 'minimal';
}

export const defaultTheme: Theme = {
  colors: {
    bg: '#FFFFFF',
    fg: '#1A1A1A',
    muted: '#555555',
    surface: '#F8F8F6',
    border: '#E5E5E5',
    accent: '#1B4FD8',
  },
  fonts: {
    headline: 'var(--font-playfair), Georgia, serif',
  },
  cardStyle: 'outlined',
};
