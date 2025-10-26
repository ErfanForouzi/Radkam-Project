"use client";
import { useEffect, useState } from "react"
import ThemeContext from "../context/ThemeContext";

type ThemeProviderProps = {
    children:React.ReactNode
}
type Theme = 'light'| 'dark'

 const ThemeProvider:React.FC<ThemeProviderProps> = ({children}:ThemeProviderProps)=>{
    const [theme,setTheme] = useState<Theme>("dark");

    function handleChangeTheme(){
        setTheme((prevTheme)=>prevTheme ==='dark'?'light':'dark')
    }

    useEffect(()=>{
      const theme = localStorage.theme ?? 'dark';
      setTheme(theme)
      window.addEventListener("storage",(e:StorageEvent)=>{
        if(e.key === 'theme'){
            if(e.newValue === 'light' || e.newValue === 'dark'){
                setTheme(e.newValue)
            }
        }
    })
    },[])

    useEffect(()=>{
      localStorage.theme = theme;
      if(theme === 'dark'){
        document.documentElement.classList.add('dark')
        document.documentElement.classList.remove('light')
    }else{
        
        document.documentElement.classList.add('light')
        document.documentElement.classList.remove('dark')
    }
    },[theme])


    return (
        <ThemeContext.Provider value={{theme,handleChangeTheme}}>
            {children}
        </ThemeContext.Provider>
    )
}

export default ThemeProvider