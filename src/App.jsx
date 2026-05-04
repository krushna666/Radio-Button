import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const [gender,setGender]=useState('male');
  const[city,setCity]=useState();
  return (
    <>
      <input type='radio' onChange={(Event)=>{setGender(Event.target.value)}} name='gender' value={'male'} id='male' checked={gender=='male'} />

      <label htmlFor='male'>Male</label>
      <input type='radio' onChange={(Event)=>{setGender(Event.target.value)}} name='gender' value='Female' id='Female'/>

      <label htmlFor='Female'>Female</label>

      <h1 > Gender:{gender}</h1>
    <h1> Enter the City :{city}</h1>
      <select defaultValue='MH' onChange={(Event)=>{setCity(Event.target.value)}}>
        <option>Delhi</option>
        <option> MH</option>
        <option> UP</option>
      </select>

    
    </>
  )
}

export default App
