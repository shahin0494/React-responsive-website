import { useState } from 'react'
import './App.css'
import Head from './Components/Head';
import Footer from './Components/Footer';
import LandinPage from './LandinPage';

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Head />
      <LandinPage/>
    <Footer/>
    </>
  )
}

export default App
