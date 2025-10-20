import { Bell, Menu, Search, Sun} from "lucide-react";
import { useSidebar } from "../../context/SidebarContext";
import UserDropDown from "../header/UserDropdown";

const AppHeader = () => {
    const {isMobileOpen, setIsMobileOpen } = useSidebar();
    return (
        <header className="px-3 py-4 border-b">
            <div className="flex justify-between">
                <div className="flex gap-3">
                    <button
                        className="lg:hidden"
                        onClick={() => setIsMobileOpen(!isMobileOpen)}
                    >
                        <Menu />
                    </button>
                    <div className="lg:w-96 hidden md:flex md:w-80 items-center justify-center border border-gray-200 text-gray-800  px-6 py-2 rounded-xl ">
                        <Search
                            className="h-5 w-5 mr-4 text-gray-400"
                        />
                        <input
                            className="flex-1 outline-none bg-transparent placeholder-gray-400"
                            placeholder="Type message..."
                        />
                    </div>

                </div>
                <div className=" flex justify-between items-center gap-2">
                    <div className="flex gap-2 items-center">
                        <button
                            className="h-10 w-10 bg-white/70  flex justify-center items-center"
                        >
                            <Sun className="text-gray-500"/>
                        </button>
                        <button
                            className="h-10 w-10 bg-white/70  flex justify-center items-center"
                        >
                            <Bell className="text-gray-500"/>
                        </button>
                    </div>
                    <UserDropDown/>
                </div>

            </div>



        </header>
    )
}
export default AppHeader;