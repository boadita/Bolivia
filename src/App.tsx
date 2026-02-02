import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Departamento from "./pages/Departamento"
import Provincia from "./pages/Provincia"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/departamento/:id" element={<Departamento />} />
        <Route path="/provincia/:id" element={<Provincia />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
