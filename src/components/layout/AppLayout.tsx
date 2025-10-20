import { SidebarProvider, useSidebar } from "../../context/SidebarContext";
import AppSidebar from "./AppSidebar";
import AppHeader from "./AppHeader";
import { Outlet } from "react-router-dom";

const LayoutContent = () => {
    return (
        <div className="min-h-screen flex">
            <AppSidebar/>
            <div className="flex-1 flex-col">
                <AppHeader/>
                <Outlet/>
            </div>
        </div> 
    )
}
const AppLayout=()=>{
    return(
        <SidebarProvider>
            <LayoutContent/>
        </SidebarProvider>
    )
}
export default AppLayout;