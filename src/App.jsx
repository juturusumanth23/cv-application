import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Profile from './Profile'
import Education from './Education'
import Experience from './Experience'
import Preview from './Preview'

function App() {
  const [content, setContent] = useState({
    profile: {
      firstName: '',
      email: '',
      phone: '',
    },
    education: {
      schoolName: '',
      studyTitle: '',
      studyDate: ''
    },
    experience: {
      companyName: '',
      positionTitle: '',
      responsibilities: '',
      fromDate: '',
      toDate: '',
    }
  });
  const handleChange = (str1)=>(e,str2)=>{

    setContent({...content, [str1]: {...content[str1], [str2] : e.target.value}});
  }
  return (
    <div className='container'>
      <div className='flex-items'>
        <Profile profileInfo ={content.profile} onChange = {handleChange("profile")}/>
        <Education educationInfo ={content.education} onChange = {handleChange("education")}/>
        <Experience experienceInfo ={content.experience} onChange = {handleChange("experience")}/>
      </div>
      <div className='flex-items big-screen'>
        <Preview state={content} />
      </div>
    </div>
  )
}

export default App
