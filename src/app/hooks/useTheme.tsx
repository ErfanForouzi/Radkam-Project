"use client";
import { useContext } from "react";
import ThemeContext, { ThemeContextI } from "../context/ThemeContext";

export default function useTheme():ThemeContextI{
    const context = useContext(ThemeContext)
    if(!context) {throw new Error('useTheme must be used with ThemeProvider')}
    return context;
}