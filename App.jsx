import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import EducationalBackground from './EducationalBackground'
import Personalinformation from './PersonalInformation'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
       <Personalinformation firstname="MARY ANN" lastname="GABANAN" middlename="LILANG" birthdate="JANUARY 5,1991" address="BARANGAY DOS LOBO MAMBURAO OCCIDENTAL MINDORO" />
       <EducationalBackground elementary="MANSALAY ORIENTAL MINDORO" secondary="FE DEL MUNDO NATIONAL HIGH SCHOOL" college= " OMSC"/>

      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
