import { useState } from 'react'
import './App.css'
import './styles/variables.css'
import './styles/globals.css'
import Header from './components/Header/Header'
import Button from './components/Button/Button'
import BottomNavBar from './components/BottomNavBar/BottomNavBar'

function App() {
  const [count, setCount] = useState(0)
  
  return (
    <>
      <div className='container'>
        <Header />
        <Button />
        <BottomNavBar />
      </div>  
    </>
  )
}

export default App
