import React, { useState } from 'react'
import './PatientTestForm.css'



//dumm plaster type array
const dummXrayType = ['one', 'two', 'three', 'four/five'];
const dummyPhisiotherapy = ['one', 'two']

const PatientTestForm = () => {
  //For plaster
  const [XrayArray, setXrayArray] = useState(dummXrayType)
  const [newArray, setNewArray] = useState([])
  const removeInputFields = (index) => {
    let rows = [...XrayArray]
    let newArray2 = newArray;
    newArray2.push(rows[index]);
    rows.splice(index, 1);
    setNewArray(newArray2)
    setXrayArray(rows)
  }
  const handleRemoveItem = (index) => {
    const item = newArray.splice(index, 1)[0];

    const originalIndex = dummXrayType.indexOf(item);
    const copy = [...XrayArray];
    copy.splice(originalIndex, 0, item);
    setXrayArray(copy);
  };

  //for phisotherapy
  const [PhysiotherapyArray, setPhysiotherapyArray] = useState(dummyPhisiotherapy)
  const [newPhisotherapy, setNewPhisotherapy] = useState([])
  const removePhisotherapy = (index) => {
    let rows = [...PhysiotherapyArray]
    let newArray2 = newPhisotherapy;
    newArray2.push(rows[index]);
    rows.splice(index, 1);
    setNewPhisotherapy(newArray2)
    setPhysiotherapyArray(rows)
  }
  const handleRemovePhisotherapy = (index) => {
    const item = newPhisotherapy.splice(index, 1)[0];

    const originalIndex = dummyPhisiotherapy.indexOf(item);
    const copy = [...PhysiotherapyArray];
    copy.splice(originalIndex, 0, item);
    setPhysiotherapyArray(copy);
  };

  return (
    <>
      <div className='patient-test-form-header'>
        <h2>Patient Test Form</h2>
      </div>
      <div className='patient-test-form-main-container'>
        <form>
          <div className="patient-test-form">
            <div className='patient-test-form-id'>
              <label htmlFor='patient-id'>Patient ID:</label>
              <input type='text' id='patient-id' />
            </div>
            <div className='patient-test-form-contain'>
              <div className="patient-test-form-items ">
                <div className='patient-test-form-item manual-type-input'>
                  <label htmlFor='x-ray'>X-Ray:</label>
                  <input type='text' id='x-ray' placeholder='Type' />
                  <input type='number' placeholder='Price' />
                  <button type='button'>Submit</button>
                </div>
                <div className='patient-test-form-item2'>
                  <p>for manually typed output</p>
                </div>
              </div>

              <div className="patient-test-form-items">
                <div className='patient-test-form-item'>
                  <label>Plaster:</label>
                  <ul className='xray-option-selected'>
                    {newArray && newArray.map((item, index) => {
                      return (
                        <li key={index} onClick={() => handleRemoveItem(index)}>{item}</li>
                      )
                    })}
                  </ul>
                </div>
                <div className='patient-test-form-item3'>
                  <ol className='xray-type-option'>
                    {XrayArray && XrayArray.map((item, index) => {
                      return (
                        <li key={index} onClick={() => removeInputFields(index)}>{item}</li>
                      )
                    })}
                  </ol>
                </div >
              </div>

              <div className="patient-test-form-items">
                <div className='patient-test-form-item manual-type-input' >
                  <label htmlFor='injection'>Injection:</label>
                  <input type='text' id='injection' placeholder='Type' />
                  <input type='number' placeholder='Price' />
                  <button type='button'>Submit</button>
                </div>
                <div className='patient-test-form-item2'>
                  <p>for manually typed output</p>
                </div>
              </div>

              <div className="patient-test-form-items">
                <label>Procedure:</label>
                <textarea />
              </div>

              <div className="patient-test-form-items">
                <label>Other:</label>
                <textarea />
              </div>

              <div className="patient-test-form-items">
                <div className='patient-test-form-item'>
                  <label>Physiotherapy:</label>
                  <ul className='xray-option-selected'>
                    {newPhisotherapy && newPhisotherapy.map((item, index) => {
                      return (
                        <li key={index} onClick={() => handleRemovePhisotherapy(index)}>{item}</li>
                      )
                    })}
                  </ul>
                </div>
                <div className='patient-test-form-item4'>
                  <ol className='xray-type-option'>
                    {PhysiotherapyArray && PhysiotherapyArray.map((item, index) => {
                      return (
                        <li key={index} onClick={() => removePhisotherapy(index)}>{item}</li>
                      )
                    })}
                  </ol>
                </div>
              </div>

            </div>
          </div>
        </form>
      </div>
    </>
  )
}

export default PatientTestForm