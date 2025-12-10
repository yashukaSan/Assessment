import { useState } from 'react'
import { UserData } from './UserData.jsx'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      
      <section>
        <UserData />
      </section>
    </>
  )
}

export default App
