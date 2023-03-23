import React from 'react'
import { Routes,Route } from 'react-router-dom';
import PatientEntryForm from './PatientEntryForm';
import PatientTestsForm from './PatientTestsForm';
import PatientInformation from './PatientInformation';
import PatientTestTable from './PatientTestTable';
import BillInvoiceComponent from "./BillInvoiceComponent"
const BodyComponent = () => {
  return (
    <div className='bodyDiv'>
      <Routes>
        <Route path='/' element={<img src='./images/doc.png'/> }/>
        <Route path='/patient-entry-form' element={<PatientEntryForm/>}/>
        <Route path='/patient-tests-form' element={<PatientTestsForm/>}/>
        <Route path='/patient-information' element={<PatientInformation/>}/>
        <Route path='/patienttesttable/:id' element={<PatientTestTable/>}/>
        <Route path='/bill' element={<BillInvoiceComponent/>}/>
      </Routes>
    </div>
  )
}

export default BodyComponent;

