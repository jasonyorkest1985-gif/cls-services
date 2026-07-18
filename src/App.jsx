import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "@/pages/Home"
import Dashboard from "@/pages/Dashboard"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        {/* Internal — needs auth before real use, see Dashboard.jsx notes */}
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
