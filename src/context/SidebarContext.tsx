import { createContext, useContext, useState } from "react"
import { SidebarContextType } from "../types/sidebar-context-type";
import { ContextPropsType } from "../types/context-type";

const sidebarContext = createContext<SidebarContextType>({} as SidebarContextType)
export const useSidebar=()=>{
    const context = useContext(sidebarContext)
    if(!context){

    }
    return context
}
export const SidebarProvider=({children}:ContextPropsType)=>{
    const [isExpanded, setIsExpanded] = useState(true);
    const [isMobileOpen, setIsMobileOpen] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const [isHovered, setIsHovered] = useState(false);
    const [activeItem, setActiveItem] = useState<string | null>(null);
    const [openSubmenu, setOpenSubmenu] = useState<string | null>(null);
    const value:SidebarContextType={
        isExpanded,
        isHovered,
        isMobileOpen,
        activeItem,openSubmenu,
        setIsMobileOpen,
        setIsExpanded
    }
    
    return(
        <sidebarContext.Provider value={value}>
            {children}
        </sidebarContext.Provider>
    )
}
