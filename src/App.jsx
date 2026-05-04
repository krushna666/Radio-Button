import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const [gender,setGender]=useState('male');
  return (
    <>
      <input type='radio' onChange={(Event)=>{setGender(Event.target.value)}} name='gender' value={'male'} id='male' checked={gender=='male'} />

      <label htmlFor='male'>Male</label>
      <input type='radio' onChange={(Event)=>{setGender(Event.target.value)}} name='gender' value='Female' id='Female'/>

      <label htmlFor='Female'>Female</label>

      <h1 > Gender:{gender}</h1>

    
    </>
  )
}

export default App
