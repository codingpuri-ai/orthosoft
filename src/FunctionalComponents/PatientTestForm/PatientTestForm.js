import React, { useState } from 'react'
import './PatientTestForm.css'
//import { PatientTestData } from '../PatientData/PatientTestData';
import { useEffect } from 'react';
import { patientTestData } from '../PatientData/patientTestDataNew';

const plasterArray = ['Select Type',"POP",'RESIN','FIBER','SLAB/CHEST'];
const physiotherapy = ['Select Type',"TRACTION",'IFT'];
const PatientTestForm = () => {
  const [saveData,setSaveData]=useState();
  const removeItem = (index, param) => {
    setSaveData((prevState) => ({
      ...prevState,
      [param]: prevState[param].filter((_, i) => i !== index),
    }));
  };

  const setMet = (param) =>{
    let obj = saveData;
    if(param !== "patientID"){
    let updateObject = {type:document.getElementById(param).value, price:document.getElementById(`${param}-price`).value};
    (Array.isArray(obj[param])) ? obj[param].push(updateObject) : obj[param] = updateObject;
    } else {
      obj[param] = document.getElementById(param).value;
    }
    setSaveData((prevState) => ({
      ...prevState,
      [param]: obj[param],
      testDate:new Date().toISOString().slice(0, 10)
    }))
  }
  
  useEffect(()=>{
    setSaveData(patientTestData);
  },[])
  
  const sendPatientsTestData = () =>{
    let allPatientsArray = localStorage.getItem("allPatientsArray") ? JSON.parse(localStorage.getItem("allPatientsArray")) : [];
    allPatientsArray.push(saveData);
    localStorage.setItem("allPatientsArray", JSON.stringify(allPatientsArray));
  }
  return (
    <>
      <div className='patient-test-form-main-container'>
        <div className='patient-test-form-header'>
          <h1>Patient Test Form</h1>
        </div>
        <form>
          <div className="patient-test-form">
            <div className='patient-test-form-id'>
              <label htmlFor='patientID'>Patient ID:</label>
              <input type='text' id='patientID' name='patientID' onChange={()=>setMet('patientID')} />
            </div>
            <div className='patient-test-form-contain'>
              <div className="patient-test-form-items ">
                <div className='patient-test-form-item manual-type-input'>
                  <label htmlFor='xray'>X-Ray:</label>
                  <input type='text' id='xray' placeholder='Add X-Ray' name="Xray"/>
                  <input type='number' id="xray-price" placeholder='Price' name='XrayPrice'/>
                  <button type='button' onClick={() => setMet('xray')}>Add+</button>
                </div>
                <div className='patient-test-form-item2'>
                  <ol>
                    {saveData && saveData.xray.map((item, index) => {
                      return (
                        <li key={index}>
                          {item.type}
                          <button type='button' className='remove-item' onClick={() => removeItem(index, "xray")}>Remove</button>
                        </li>
                      )
                    })}
                  </ol> 
                </div>
              </div>

              <div className="patient-test-form-items">
                <div className='patient-test-form-item'>
                  <label>Plaster:</label>
                  <select id='plaster' name='Plaster' onChange={(e)=>setMet('plaster')}>
                    {plasterArray && plasterArray.map(item => <option value={item}>{item}</option>)}
                  </select>
                  <input type='number' id='plaster-price' placeholder='Price' onChange={()=>setMet('plaster')} />
                </div>
              </div>

              <div className="patient-test-form-items">
                <div className='patient-test-form-item manual-type-input' >
                  <label htmlFor='injection'>Injection:</label>
                  <input type='text' id='injection' placeholder='Add Injection' name='Injection'/>
                  <input type='number' id='injection-price' placeholder='Price' name='InjectionPrice'/>
                  <button type='button' onClick={() => setMet('injection')}>Add+</button>
                </div>
                <div className='patient-test-form-item2'>
                  <ol>
                    {saveData && saveData.injection && saveData.injection.map((item, index) => {
                      return (
                        <li key={index}>
                          {item.type}
                          <button type='button' className='remove-item' onClick={() => removeItem(index, "injection")}>Remove</button>
                        </li>
                      )
                    })}
                  </ol>
                </div>
              </div>

              <div className="patient-test-form-items">
                <label>Procedure:</label>
                <textarea id='procedure' name='Procedure' onChange={()=>setMet("procedure")}/>
                <input type='number' id='procedure-price' placeholder='price' name="ProcedurePrice" onChange={()=>setMet("procedure")}/>
              </div>

              <div className="patient-test-form-items">
                <label>Other:</label>
                <textarea id='other' name="Other" onChange={()=>setMet("other")}/>
                <input type='number' id='other-price' placeholder='price' name="OtherPrice" onChange={()=>setMet("other")}/>
              </div>
              <div className="patient-test-form-items">
                <div className='patient-test-form-item'>
                  <label>Physiotherapy:</label>
                  <select id='physiotherapy' name="physiotherapy" onChange={()=>setMet('physiotherapy')}>
                    {physiotherapy && physiotherapy.map(item=> <option value={item}>{item}</option>)}
                  </select>
                  <input type='number' id='physiotherapy-price' placeholder='Price' onChange={()=>setMet('physiotherapy')}/>
                </div>
              </div>

            </div>
          </div>
          <button className='testFormBtn' type='submit' onClick={()=>sendPatientsTestData()}>Submit</button>
        </form>
      </div>
    </>
  )
}

export default PatientTestForm