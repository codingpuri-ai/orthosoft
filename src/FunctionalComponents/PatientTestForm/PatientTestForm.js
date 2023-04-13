import React, { useState } from 'react'
import './PatientTestForm.css'
import { PatientTestData } from '../PatientData/PatientTestData';
import { useEffect } from 'react';


const PatientTestForm = () => {
  //for xray and injection
  const [testObject, setTestObject] = useState({});
  const setTestObjectMethod = (param) => {
    const element = document.getElementById(param);
    if (!element) {
      return;
    }
    const type = element.value;
    const price = document.getElementById(`${param}-price`).value;
    setTestObject((prevState) => ({
      ...prevState,
      [param]: Array.isArray(prevState[param]) ? [...prevState[param], { type, price }] : [{ type, price }],
    }));
  };
  const removeItem = (index, param) => {
    setTestObject((prevState) => ({
      ...prevState,
      [param]: prevState[param].filter((_, i) => i !== index),
    }));
  };

  
  
  const onSubmitHandler = (e) => {
    console.log(saveData);
    const patientId = document.getElementById('patient-id').value;
    const plasterType = document.getElementById('plaster').value;
    const procedureType = document.getElementById('procedure').value;
    const otherType = document.getElementById('other').value;

    setTestObject((prevState) => ({
      ...prevState,
      id: patientId,
      plaster: { type: plasterType, price: 500 },
      procedure: { type: procedureType, price: parseFloat(document.getElementById('procedure-price').value) },
      other: { type: otherType, price: parseFloat(document.getElementById('other-price').value) },
    }));
  };
  
  const [saveData,setSaveData]=useState();
  useEffect(()=>{
    setSaveData(PatientTestData);
  })

  const onChangeHandler =(e)=>{
    let obj = saveData;
    obj[e.target.name] = e.target.value;
    setSaveData(obj);
  }
  
  return (
    <>
      <div className='patient-test-form-main-container'>
        <div className='patient-test-form-header'>
          <h2>Patient Test Form</h2>
        </div>
        <form>
          <div className="patient-test-form">
            <div className='patient-test-form-id'>
              <label htmlFor='patient-id'>Patient ID:</label>
              <input type='text' id='patient-id' name='id' onChange={(e)=>onChangeHandler(e)} />
            </div>
            <div className='patient-test-form-contain'>
              <div className="patient-test-form-items ">
                <div className='patient-test-form-item manual-type-input'>
                  <label htmlFor='xray'>X-Ray:</label>
                  <input type='text' id='xray' placeholder='Add X-Ray' name="Xray" onChange={(e)=>onChangeHandler(e)}/>
                  <input type='number' id="xray-price" placeholder='Price' name='XrayPrice' onChange={(e)=>onChangeHandler(e)}/>
                  <button type='button' onClick={() => setTestObjectMethod('xray')}>Add+</button>
                </div>
                <div className='patient-test-form-item2'>
                  <ol>
                    {testObject && testObject.xray && testObject.xray.map((item, index) => {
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
                  <select id='plaster' name='Plaster' onChange={(e)=>onChangeHandler(e)}>
                    <option>Select Type</option>
                    <option>POP</option>
                    <option>Resin</option>
                    <option>Fiber</option>
                    <option>Slab/Cast</option>
                  </select>
                </div>
                <div className='patient-test-form-item3'>
                  <ol className='xray-type-option'>
                    <li>POP</li>
                    <li>Resin</li>
                    <li>Fiber</li>
                    <li>Slab/Cast</li>
                  </ol>
                </div >
              </div>

              <div className="patient-test-form-items">
                <div className='patient-test-form-item manual-type-input' >
                  <label htmlFor='injection'>Injection:</label>
                  <input type='text' id='injection' placeholder='Add Injection' name='Injection' onChange={(e)=>onChangeHandler(e)}/>
                  <input type='number' id='injection-price' placeholder='Price' name='InjectionPrice' onChange={(e)=>onChangeHandler(e)}/>
                  <button type='button' onClick={() => setTestObjectMethod('injection')}>Add+</button>
                </div>
                <div className='patient-test-form-item2'>
                  <ol>
                    {testObject && testObject.injection && testObject.injection.map((item, index) => {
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
                <textarea id='procedure' name='Procedure' onChange={(e)=>onChangeHandler(e)}/>
                <input type='number' id='procedure-price' placeholder='price' name="ProcedurePrice" onChange={(e)=>onChangeHandler(e)}/>
              </div>

              <div className="patient-test-form-items">
                <label>Other:</label>
                <textarea id='other' name="Other" onChange={(e)=>onChangeHandler(e)}/>
                <input type='number' id='other-price' placeholder='price' name="OtherPrice" onChange={(e)=>onChangeHandler(e)}/>
              </div>

              <div className="patient-test-form-items">
                <div className='patient-test-form-item'>
                  <label>Physiotherapy:</label>
                  <select id='physiotherapy' name="Physiotherapy" onChange={(e)=>onChangeHandler(e)}>
                    <option>Select Type</option>
                    <option>Traction</option>
                    <option>IFT</option>
                  </select>
                </div>
                <div className='patient-test-form-item4'>
                  <ol className='xray-type-option'>
                    <li>Traction</li>
                    <li>IFT</li>
                  </ol>
                </div >
              </div>

            </div>
          </div>
          <button type='button' onClick={(e) => onSubmitHandler(e)}>Submit</button>
        </form>
      </div>
    </>
  )
}

export default PatientTestForm