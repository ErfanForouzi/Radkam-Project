"use client";
import useTheme from "@/app/hooks/useTheme";
import { MdDarkMode, MdLightMode } from "react-icons/md";


export const Theme = () => {
    const {theme,handleChangeTheme} = useTheme()
    return (
        <div onClick={handleChangeTheme} className="cursor-pointer">
            {theme === 'dark' ? <MdLightMode size={20} /> : <MdDarkMode size={20} />}
        </div>
    )
}