'use client';

import {
    createContext,
    useCallback,
    useContext,
    useMemo,
    useState,
    type ReactNode,
} from 'react';

type Theme = 'light' | 'dark';

type ThemeApi = {
    theme: Theme;
    setTheme: (theme: Theme) => void;
    toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeApi | null>(null);

/**
 * Port of `global/ThemeManager.js`.
 *
 * The theme lives on `<html class="dark">`; the default is light, matching the
 * reference (`:root` holds the light tokens, `.dark` overrides them). There is
 * no persistence in the reference either, so the initial state is always light.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
    const [theme, setThemeState] = useState<Theme>('light');

    const applyTheme = useCallback((next: Theme) => {
        const root = document.documentElement;
        const duration = Number.parseFloat(
            getComputedStyle(root).getPropertyValue('--theme-change-duration'),
        );

        root.classList.add('theme-transitioning');
        root.classList.toggle('dark', next === 'dark');

        window.setTimeout(() => {
            root.classList.remove('theme-transitioning');
        }, Number.isFinite(duration) ? duration : 400);
    }, []);

    const setTheme = useCallback(
        (next: Theme) => {
            setThemeState(next);
            applyTheme(next);
        },
        [applyTheme],
    );

    const api = useMemo<ThemeApi>(
        () => ({
            theme,
            setTheme,
            toggleTheme: () => setTheme(theme === 'dark' ? 'light' : 'dark'),
        }),
        [theme, setTheme],
    );

    return <ThemeContext.Provider value={api}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeApi {
    const context = useContext(ThemeContext);

    if (!context) {
        throw new Error('useTheme must be used inside <ThemeProvider>');
    }

    return context;
}
