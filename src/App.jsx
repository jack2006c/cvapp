import { useState } from 'react'
import EditScreen from './components/EditScreen.jsx'
import SubmitScreen from './components/SubmitScreen.jsx'
import './styles/App.css'

function App() {
  const [edit, setEdit] = useState(true)

  const [info, setInfo] = useState({personal: {name: "hello", email: "", phone: "", city: ""},
    education: [{degree: "", school: "", city: "", country: "", start: "", end: "", id: crypto.randomUUID()}],
    experience: [{jobtitle: "", company: "", start: "", end: "", description: "", id: crypto.randomUUID()}]})

  return (
    <>
      <header>
        <span>my cv</span>
        <button onClick={()=>{setEdit(!edit)}}>{edit ? "submit" : "edit"}</button>
      </header>

      <main>
        {edit ? <EditScreen info={info} setInfo={setInfo}/> : <SubmitScreen info={info}/>}
      </main>
    </>
  )
}

export default App
