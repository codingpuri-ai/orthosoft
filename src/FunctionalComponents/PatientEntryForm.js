import React from 'react'
import { useState }from 'react'
import "./PatientEntryForm.css";
const PatientEntryForm = () => {
  const [showPatientIdInput, setShowPatientIdInput] = useState(false);
  const [saveData,setSaveData]=useState({
    firstname:'',
    middlename:'',
    lastname:'',
    mobileno:'',
    adharno:'',
    email:'',
    age:'',
    gender:'',
    city:'',
    refered:'',
    oldNew:'',
    mlc:'',
  });
const onChangeHandler =(e)=>{
  console.log(e);
  setSaveData({
    ...saveData,
    [e.target.name]:e.target.value,
  });
};
<<<<<<< HEAD
 
=======
 console.log(saveData);
>>>>>>> 2875a253da64918a81cd7fd8075135e617cf48d1
const handleRadioChange = (event) => {
    const value = event.target.value;
    setSaveData({
      ...saveData,
      [event.target.name] : event.target.value
    })
    if (value === "yes" && event.target.name === "oldNew") {
      setShowPatientIdInput(true);
      document.getElementById("adharNumber").setAttribute("disabled", true);
    } else if(value === "no" && event.target.name === "oldNew"){
      setShowPatientIdInput(false);
      document.getElementById("adharNumber").removeAttribute("disabled");
    }
  };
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
              <input type="text" name="firstname" onChange={onChangeHandler}></input>
            </div>
            <div className="flex-containes">
              <label for="middlename">Middle Name:</label>
              <input type="text" name="middlename" onChange={onChangeHandler}></input>
            </div>
            <div className="flex-containes">
              <label for="lastname">Last Name:</label>
              <input type="text" name="lastname" onChange={onChangeHandler}></input>
            </div>
            <div className="flex-containes">
              <label for="mobileno">Mobile No:</label>
              <input type="number" name="mobileno" onChange={onChangeHandler}></input>
            </div>
            <div className="flex-containes">
              <label for="adharno">Adhar No:</label>
              <input type="number" name="adharno" id="adharNumber" onChange={onChangeHandler}></input>
            </div>
            <div className="flex-containes">
              <label for="email">Email:</label>
              <input type="email" name="email" onChange={onChangeHandler}></input>
            </div>
            <div className="flex-containes">
              <label for="age">Age:</label>
              <input type="number" name="age" onChange={onChangeHandler}></input>
            </div>
            <div className="flex-containes">
              <label for="gender">Gender:</label>
              <select className="selectgender" name="gender" onChange={onChangeHandler}> 
                <option selected>select</option>
                <option>Male</option>
                <option>Female</option>
                <option>Other</option>
              </select>
            </div>
            <div className="flex-containes">
              <label for="city">city:</label>
              <input type="text" name="city" onChange={onChangeHandler}></input>
            </div>
            <div className="patient-details-radio">
              <div for="oldpatient" className="old-new-patient">
                <div className="label-radio-old-new">
                  <input
                    type="radio"
                    id="radio-1"
                    name="oldNew"
                    value="yes"
                    onChange={(e)=>handleRadioChange(e)}
                  />
                  <label for="radio-1" className="yesno">
                    yes
                  </label>
                </div>
                <div className="label-radio-old-new">
                  <input
                    type="radio"
                    id="radio-2"
                    name="oldNew"
                    value="no"
                    onChange={(e)=>handleRadioChange(e)}
                  />
                  <label for="radio-2" className="yesno">
                    No
                  </label>
                </div>
              </div>
              <label>Old Patient or NOT..?</label>
            </div>
            <div className="patient-details-radio">
              <div for="oldpatient" className="old-new-patient">
                <div className="label-radio-old-new" >
                  <input
                    type="radio"
                    id="radio-3"
                    name="mlc"
                    value="yes"
                    onChange={(e)=>handleRadioChange(e)}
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
                    onChange={(e)=>handleRadioChange(e)}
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
              <input type="text" name="refered"  onChange={onChangeHandler}></input>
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
          <button type="submit" className="form-action">
            Submit
          </button>
        </form>
      </div>
    </div>
    </div>
   )
}
export default PatientEntryForm;