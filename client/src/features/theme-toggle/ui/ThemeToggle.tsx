import { useContext } from "react";
import { ThemeContext } from "../model/ThemeContext";


function ThemeToggle() {

    const { theme, themeToggle } = useContext(ThemeContext)

    return (
        <>
            <div>{theme}</div>
            <button onClick={() => themeToggle()}>Изменить тему</button>
        </>
    );
}

export default ThemeToggle;
