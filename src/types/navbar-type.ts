import type { SetStateAction } from "react";

export type NavbarPropsType={
     activeTab:string,
     currentTime:Date,
     setIsSidebarOpen:React.Dispatch<SetStateAction<boolean>>
}