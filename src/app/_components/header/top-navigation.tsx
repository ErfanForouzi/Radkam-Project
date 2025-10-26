"use client";
import Link from "next/link"
import { usePathname } from 'next/navigation'


const menuItems:NavigationMenuItem[] = [
    {
        title:"صفحه اصلی",
        href:"/"
    }
]
export const TopNavigation:React.FC = ()=>{
    const pathname = usePathname();
    return(
        <ul className="flex gap-x-8">
            {menuItems.map((item)=>{
            const isActive = pathname === item.href;
                return (
                    <li key={`navigation-${item.href}`}>
                        <Link className={`hover:text-primary transition-colors pb-2 ${isActive && 'border-b-2 text-primary border-primary/30'}`} href={item.href}>
                            {item.title}
                        </Link>
                    </li>
                )
            })}
        </ul>
    )
}