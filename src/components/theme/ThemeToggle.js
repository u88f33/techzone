import ThemeContext from '@/context/theme/themeContext';
import { Sun, Moon } from 'lucide-react';
import { useContext, useEffect } from 'react';

function ThemeToggle({
    classes
}) {

    const { theme, toggleTheme } = useContext( ThemeContext );

    useEffect( () => {
        
        document.documentElement.classList.toggle(
            "dark",
            theme === "dark"
        )

    }, [ theme ] );

    return (
        <button
            className={`p-2 rounded-full cursor-pointer transition-colors ${ classes } ${ theme === "light" ? "bg-neutral-800 text-neutral-200 hover:bg-neutral-700" : "bg-neutral-200 text-neutral-800 hover:bg-neutral-300" }`}
            onClick={ toggleTheme }
        >
            {
                theme === "light" ? <Moon size={21} /> : <Sun size={21} />
            }
        </button>
    )
}

export default ThemeToggle