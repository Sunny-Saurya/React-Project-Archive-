import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import WeatherCard from './components/WeatherCard'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='bg-[#212121] h-screen justify-items-center md-0 flex items-center justify-center'>
      <WeatherCard/>
    </div>
  )
}

export default App
