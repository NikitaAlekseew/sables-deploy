import React, { useState } from "react";
import { ThemeContext, type Theme } from "@/features/theme-toggle";

const ThemeProvider: React.FC<{children: React.ReactNode}> = ({ children }) => {

    const [theme, setTheme] = useState<Theme['theme']>('light')

    const themeToggle = () => {
        setTheme((prev) => prev === 'light' ? 'dark' : 'light')
    }

    return (
        <ThemeContext.Provider value={{theme, themeToggle}}>
            {children}
        </ThemeContext.Provider>
    );
}

export default ThemeProvider;
