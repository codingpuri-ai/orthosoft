import React, { useEffect } from 'react'
import shortid from 'shortid';
import { useState }from 'react'
import "./PatientEntryForm.css";
import { PatientDataArray } from './PatientData/PatientDataArray';
import { PatientDataObject } from './PatientData/PatientData';
import { PatientEntriesArray } from './PatientData/PatientDataArray';

const PatientEntryForm = () => {
  const [showPatientIdInput, setShowPatientIdInput] = useState(false);
  const [saveData,setSaveData]=useState();
  useEffect(()=>{
    setSaveData(PatientDataObject);
  })


const onChangeHandler =(e)=>{
  console.log(saveData);
  let obj = saveData;
  obj[e.target.name] = e.target.value;
  setSaveData(obj);
  if (e.target.value === "yes" && e.target.name === "oldNew") {
    setShowPatientIdInput(true);
    document.getElementById("adharNumber").setAttribute("disabled", true);
  } else if(e.target.value === "no" && e.target.name === "oldNew"){
    setShowPatientIdInput(false);
    document.getElementById("adharNumber").removeAttribute("disabled");
  }
};


const CreateNewId=()=>{
  let newID=shortid.generate();
  return newID;
}
 
// const handleRadioChange = (event) => {
//     const value = event.target.value;
//     setSaveData({
//       ...saveData,
//       [event.target.name] : event.target.value
//     })
//     if (value === "yes" && event.target.name === "oldNew") {
//       setShowPatientIdInput(true);
//       document.getElementById("adharNumber").setAttribute("disabled", true);
//     } else if(value === "no" && event.target.name === "oldNew"){
//       setShowPatientIdInput(false);
//       document.getElementById("adharNumber").removeAttribute("disabled");
//     }
//   };

const submitPatientData=()=>{
let obj=saveData;
obj.id=CreateNewId();
setSaveData(obj);
  console.log("called");
  console.log(saveData);
  let entries = localStorage.getItem("entries") ? JSON.parse(localStorage.getItem("entries")): [];
  if(saveData.patientType === "no"){
   let patients = localStorage.getItem("patients") ? JSON.parse(localStorage.getItem("patients")) : [];
   patients.push(saveData);
   localStorage.setItem("patients",JSON.stringify(patients));
  }
   entries.push(saveData);
   localStorage.setItem("entries",JSON.stringify(entries));
   
}



  return (
    <div>
    <div className="container">
      <div className="flex-parent-container">
        <div className="flex-personal-detail">
          <h1>Patient Details</h1>
        </div>
        <form>
          
          <div className="flex-fields">
            <div className="flex-containes">
              <label for="firstname">First Name:</label>
              <input type="text" name="firstName" onChange={(e)=>onChangeHandler(e)}></input>
            </div>
            <div className="flex-containes">
              <label for="middlename">Middle Name:</label>
              <input type="text" name="middleName" onChange={(e)=>onChangeHandler(e)}></input>
            </div>
            <div className="flex-containes">
              <label for="lastname">Last Name:</label>
              <input type="text" name="lastName" onChange={(e)=>onChangeHandler(e)}></input>
            </div>
            <div className="flex-containes">
              <label for="mobileno">Mobile No:</label>
              <input type="number" name="mobileNumber" onChange={(e)=>onChangeHandler(e)}></input>
            </div>
            <div className="flex-containes">
              <label for="adharno">Adhar No:</label>
              <input type="number" name="aadharNumber" id="adharNumber" onChange={(e)=>onChangeHandler(e)}></input>
            </div>
            <div className="flex-containes">
              <label for="email">Email:</label>
              <input type="email" name="email" onChange={(e)=>onChangeHandler(e)}></input>
            </div>
            <div className="flex-containes">
              <label for="age">Age:</label>
              <input type="number" name="age" onChange={(e)=>onChangeHandler(e)}></input>
            </div>
            <div className="flex-containes">
              <label for="gender">Gender:</label>
              <select className="selectgender" name="gender" onChange={(e)=>onChangeHandler(e)}> 
                <option selected>select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            <div className="flex-containes">
              <label for="city">city:</label>
              <input type="text" name="city" onChange={(e)=>onChangeHandler(e)}></input>
            </div>
            <div className="patient-details-radio">
              <div for="oldpatient" className="old-new-patient">
                <div className="label-radio-old-new">
                  <input
                    type="radio"
                    id="radio-1"
                    name="patientType"
                    value="yes"
                    onClick={(e)=>onChangeHandler(e)}
                  />
                  <label for="radio-1" className="yesno">
                    yes
                  </label>
                </div>
                <div className="label-radio-old-new">
                  <input
                    type="radio"
                    id="radio-2"
                    name="patientType"
                    value="no"
                    onClick={(e)=>onChangeHandler(e)}
                  />
                  <label for="radio-2" className="yesno">
                    No
                  </label>
                </div>
              </div>
              <label>Old Patient</label>
            </div>
            <div className="patient-details-radio">
              <div for="oldpatient" className="old-new-patient">
                <div className="label-radio-old-new" >
                  <input
                    type="radio"
                    id="radio-3"
                    name="mlc"
                    value="yes"
                    onClick={(e)=>onChangeHandler(e)}
                  />
                  <label for="radio-3" className="yes-mlc-no">
                    yes
                  </label>
                </div>
                <div className="label-radio-old-new">
                  <input
                    type="radio"
                    id="radio-4"
                    name="mlc"
                    value="no"
                    onClick={(e)=>onChangeHandler(e)}
                  />
                  <label for="radio-4" className="yes-mlc-no">
                    No
                  </label>
                </div>
              </div>
              <label>MLC(Medico Legal Case)</label>
            </div>
            <div className="flex-containes">
              <label for="refered">Refered By:</label>
              <input type="text" name="refferedBy"  onChange={(e)=>onChangeHandler(e)}></input>
            </div>
            {showPatientIdInput && (
              <div className="flex-containes">
                <label for="oldpatient">Old Patient Id:</label>
                <input type="number" name="oldpatient"></input>
              </div>
            )}
          </div>
          <button type="button" className="form-action">
            Back
          </button>
          <button type="button" className="form-action" onClick={()=>submitPatientData()}>
            Submit
          </button>
        </form>
      </div>
    </div>
    </div>
   )
}
export default PatientEntryForm;