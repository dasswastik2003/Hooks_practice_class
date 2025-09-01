import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Increment from './hooks/useState/increment'
import ColorPick from './hooks/useState/colorPick'
import StatePick from './hooks/useState/statePick'
import ClassTask from './hooks/useState/classTask'
import ColorChange from './hooks/useState/colorChange'
import Faq from './hooks/useState/faq'
import FormInput from './hooks/useState/formInput'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      {/* <Increment/> */}
      {/* <ColorPick/> */}
      {/* <StatePick/> */}
      {/* <ClassTask/> */}
      {/* <ColorChange/> */}
      <Faq/>
      <FormInput/>
    </>
  )
}

export default App
