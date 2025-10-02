import type { SetStateAction } from "react"

export type SidebarPropType={
    isSidebarOpen:boolean,
    setIsSidebarOpen:React.Dispatch<SetStateAction<boolean>>,
    activeTab:string,
    setActiveTab:React.Dispatch<SetStateAction<string>>
}