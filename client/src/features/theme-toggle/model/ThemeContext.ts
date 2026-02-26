import React from "react"

export type Theme = {
   theme: 'light' | 'dark',
   themeToggle: () => void
}

export const ThemeContext = React.createContext<Theme>(
    {theme: 'light', themeToggle: () => {} }
)
