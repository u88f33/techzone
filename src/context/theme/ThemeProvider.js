"use client";

import { useState } from 'react'

import ThemeContext from './themeContext';

function ThemeProvider({ children }) {
  const [ theme, setTheme ] = useState( "light" );

  function toggleTheme() {
    setTheme( prevTheme => {
      return ( prevTheme === "light" ) ? "dark" : "light";
    } );
  }

  return (
    <ThemeContext value={{theme, toggleTheme}}>
      { children }
    </ThemeContext>
  )
}

export default ThemeProvider;