import { useContext } from "react";
import { ThemeContext, type Theme } from "../model/ThemeContext";

export const useTheme = (): Theme => {

    const theme = useContext(ThemeContext)

    return theme

}
