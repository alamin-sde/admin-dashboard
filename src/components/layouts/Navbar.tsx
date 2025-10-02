import { Bell, ChevronDown, Menu, Search } from "lucide-react";

const Navbar = () => {
    return (
        <div className="bg-white/10 px-8 py-6 border-b border-white/20 backdrop-blur-xl">
            <div className="flex items-center justify-between">
                <div className="flex items-center space-x-6">
                    <button
                        className="lg:hidden text-white/70 hover:text-white hover:bg-white/10 p-2 rounded-xl transition-all"
                    >
                        <Menu className="w-6 h-6" />
                    </button>
                    <div>
                        <h2 className="text-3xl bg-gradient-to-r from-white to-white/70 font-bold bg-clip-text text-transparent capitalize">Active Tab</h2>
                        <p className="text-sm text-white/60 mt-1">Date</p>
                    </div>
                </div>
                <div className="flex items-center">
                    <div className=" hidden md:flex items-center bg-white/10 px-6 py-3 w-96 rounded-2xl backdrop-blur-2xl
                    border border-white/20 hover:bg-white/20 transition-all duration-300 group
                    ">
                        <Search className="w-5 h-5 text-white/50 mr-5 group-hover:text-white/70 transition-all" />
                        <input
                            className="flex-1 bg-transparent focus:outline-none placeholder-white/50 text-white"
                            placeholder="Search anything with AI..."
                        />
                    </div>
                    <div className="flex items-center space-x-2">
                        <button
                            className="relative p-3 text-white/70 rounded-2xl hover:bg-white/10 transition-all duration-300 group ml-1"
                        >
                            <Bell className="h-6 w-6" />
                            <span
                                className="absolute  h-5 w-5 -top-1 -right-1 text-xs text-white flex items-center justify-center
                             bg-gradient-to-r from-pink-500 to-red-500 rounded-full
                             "
                            >
                                3
                            </span>
                        </button>
                        <div className="flex items-center space-x-3 ml-4 bg-white/10 px-4 py-2 rounded-2xl border border-white/20
                        hover:bg-white/20 transition-all duration-300 cursor-pointer group
                        ">
                            <div className="text-right">
                                <p className="text-white font-semibold">Alamin Islam</p>
                                <p className="text-xs text-white/60"> System Administrator</p>
                            </div>
                            <div className="relative">
                                <div className="h-12 w-12 bg-gradient-to-r from-cyan-400 to-blue-500 flex 
                                items-center justify-center rounded-2xl shadow-xl group-hover:scale-110 transition-all duration-300"
                                >
                                    <span className=" text-white font-bold">AI</span>

                                </div>
                                <div className="absolute -right-1 -bottom-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse" />


                                <ChevronDown className="h-4 w-4 text-white/60 group-hover:text-white transition-all" />

                            </div>
                        </div>

                    </div>

                </div>
               

            </div>
        </div>
    )
}
export default Navbar;