import React from 'react'
import { Routes,Route } from 'react-router-dom';
import PatientEntryForm from './PatientEntryForm';
import PatientTestsForm from './PatientTestsForm';
import PatientInformation from './PatientInformation';
const BodyComponent = () => {
  return (
    <div className='bodyDiv'>
      {/* <img src='./images/doc.png'/> */}
      <Routes>
        <Route path='/' element={<img src='./images/doc.png'/> }/>
        <Route path='/patient-entry-form' element={<PatientEntryForm/>}/>
        <Route path='/patient-tests-form' element={<PatientTestsForm/>}/>
        <Route path='/patient-information' element={<PatientInformation/>}/>

      </Routes>
    </div>
  )
}

export default BodyComponent;

