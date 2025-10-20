
import Home from "./components/pages/dashboard/Home";
import AppLayout from "./components/layout/AppLayout";
import { Route, Routes } from "react-router-dom";
import Test from "./components/layout/Test";
function App() {
  return (
    <>

      <Routes>
        <Route element={<AppLayout />}>
          <Route index path="/" element={<Home />} />
          <Route path="/test" element={<Test />} />
          <Route path="/totalOrders" element={<Home />} />
          <Route path="/form-elements" element={<Home />} />
          <Route path="/calendar" element={<Home />} />
        </Route>
      </Routes>
    </>

  )
}
export default App;
