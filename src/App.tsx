import { useState } from "react";
import Sidebar from "./components/layouts/Sidebar"
import Navbar from "./components/layouts/Navbar";
function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(true);
  const [activeTab, setActiveTab] = useState<string>("overview")
  return (

    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900 relative overflow-hidden">
      <div className="flex min-h-screen relative z-10">
        <Sidebar
          isSidebarOpen={isSidebarOpen}
          setIsSidebarOpen={setIsSidebarOpen}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
        <div
          className="flex-1"
        //  className="flex-1 bg-red-700 flex flex-col overflow-hidden"
        >
          <Navbar />

        </div>
      </div>

    </div>

  )
}

export default App
