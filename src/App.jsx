import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import GradientBackground from "./components/GradientBackground";
import Home from "./pages/Home";

function App() {
  const [count, setCount] = useState(0)

  return (
    <div style={{ minHeight: "100vh", fontFamily: "sans-serif" }}>
      <GradientBackground />
      <Home />
    </div>
  )
}

export default App
