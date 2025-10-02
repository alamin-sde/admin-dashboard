import { Crown, Rocket, Sparkles, X } from "lucide-react"
import type { SidebarPropType } from "../../types/sidebar-type"
import { menuItems } from "../../assets/data"

const Sidebar = ({ isSidebarOpen, setIsSidebarOpen, activeTab, setActiveTab }: SidebarPropType) => {
    return (
        <div
            className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} fixed inset-y-0 w-80 bg-white/10 backdrop-blur-2xl border-r border-white/20
            tranform transition-all duration-500 ease-out lg:translate-x-0 lg:static lg:inset-0
        `}
        >
            <div className="flex items-center justify-between h-20 border-b border-white/20 px-8">
                <div className="flex items-center space-x-4">
                    <div
                        className="relative"
                    >
                        <div className="w-12 h-12  bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl flex items-center justify-center shadow-2xl">
                            <Sparkles className="h-7 w-7 text-white" />
                        </div>

                    </div>
                    <div>
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
                            NexsusFlow
                        </h1>
                        <p className="text-xs text-white/60 font-medium">
                            Premium Suite
                        </p>
                    </div>

                </div>
                <button
                    className="lg:hidden text-white/70 rounded-xl hover:text-white hover:bg-white/10 p-2"
                    onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                >
                    <X className="h-6 w-6" />
                </button>
            </div>
            <nav className="mt-8 px-6 space-y-2">
                {menuItems.map((item) => {
                    return (
                        <button
                            key={item.id}
                            className={`w-full flex items-center transform transition-all duration-300 rounded-2xl py-4 px-6
                            ${activeTab === item.id ? 'bg-white/20 text-white scale-105 shadow-2xl' : ' hover:text-white hover:bg-white/10 hover:scale-105'}  group relative overflow-hidden text-left`}
                            onClick={() => setActiveTab(item.id)}
                        >
                            {activeTab === item.id && (
                                <div
                                    className={` absolute inset-0 bg-gradient-to-r ${item.gradient} opacity-30 rounded-2xl`}
                                >
                                   
                                </div>
                            )}
                            <div className={`p-2 mr-4 rounded-xl bg-gradient-to-r ${item.gradient} group-hover: scale-110 transform transition-all duration-300`}>
                                {<item.icon className="h-5 w-5 text-white" />}
                            </div>
                            <span className="font-semibold ">{item.label}</span>

                        </button>
                    )
                })}

            </nav>
            <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="relative overflow-hidden bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-3xl p-6 backdrop-blur border border-white/20">
                    <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-white/10 to-transparent rounded-full transform translate-x-10 -transale-y-10" />
                    <div className="relative">
                        <div className="flex items-center space-x-3 mb-4">
                            <div className="bg-gradient-to-r from-yellow-400 to-orange-500 p-2 rounded-xl">
                                <Crown className="h-6 w-6 text-white" />
                            </div>
                            <div>
                                <h3 className="text-white font-bold">Ultra Pro</h3>
                                <p className="text-white/60 text-xs">Advanced Analytics</p>
                            </div>
                        </div>
                        <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-2xl py-3 font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300">

                            <Rocket className="w-4 h-4 inline mr-2" />
                            Upgrade Now
                        </button>
                    </div>


                </div>

            </div>

        </div>
    )
}
export default Sidebar