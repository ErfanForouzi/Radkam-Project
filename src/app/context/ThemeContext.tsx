"use client";
import {createContext} from "react"

export interface ThemeContextI {
    theme: "dark" | "light",
    handleChangeTheme:()=>void
}

const ThemeContext = createContext<ThemeContextI | undefined>(undefined)

export default ThemeContext;