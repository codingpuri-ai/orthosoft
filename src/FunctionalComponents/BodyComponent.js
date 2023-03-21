import React from 'react'
import { Routes,Route } from 'react-router-dom';
import PatientEntryForm from './PatientEntryForm';
import PatientTestsForm from './PatientTestsForm';
import PatientInformation from './PatientInformation';
import PatientTestTable from './PatientTestTable';
const BodyComponent = () => {
  return (
    <div className='bodyDiv'>
      <Routes>
        <Route path='/' element={<img src='./images/doc.png'/> }/>
        <Route path='/patient-entry-form' element={<PatientEntryForm/>}/>
        <Route path='/patient-tests-form' element={<PatientTestsForm/>}/>
        <Route path='/patient-information' element={<PatientInformation/>}/>
        <Route path='/patienttesttable/:id' element={<PatientTestTable/>}/>
      </Routes>
    </div>
  )
}

export default BodyComponent;

