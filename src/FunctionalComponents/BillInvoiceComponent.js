import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import "./BillInvoiceComponent.css"
import { DummyGenerateData } from './dummyGenerateBillData/DummyGenerateBillData'

const BillInvoiceComponent = () => {
  const params = useParams();
  const dummyarray = DummyGenerateData[0];


  // price calculation X-RAY
  const totalXrayPrice = dummyarray.x_ray.reduce((total, price) => {
    return total = total + price.price;
  }, 0)


  //total amount calculation
  const [total, settotal] = useState()
  const [procedureValue, setProcedureValue] = useState({
    x_ray: totalXrayPrice,
    plaster: dummyarray.plaster.price,
    injection: dummyarray.Injection.price,
    procedure: dummyarray.Procedure.price,
    phisiotherapy: dummyarray.Physiotherapy.price,
    other: dummyarray.Other.price,
    consulting_fees: dummyarray.Consulting_Fees.price,
  })

  useEffect(() => {
    const totalCalHandler = () => {
      let total = 0;
      for (const [key, value] of Object.entries(procedureValue)) {
        total = total + parseInt(value);
      }
      settotal(total);
    }
    totalCalHandler()
  }, [procedureValue])

  const onChangeHandler = (event) => {
    setProcedureValue({
      ...procedureValue,
      [event.target.name]: event.target.value,
    })
  }


  return (
    <div className="mainContainer">
      <div className="subContainer">
        <div className="headerContainer">
          <div className="heading">
            <p>Orthosoft</p>
          </div>
          <div className="headingInfo">
            <h2>Invoice</h2>
            <p>Date : 23/03/2023</p>
            <p>Invoice No. #010101</p>
            <p>Patient ID : {params.id}</p>
          </div>
        </div>
        <div className="patientInfo">
          <p>Bill to,</p>
          <h3>{dummyarray.name}</h3>
          <p>{dummyarray.address}</p>
        </div>
        <div className="feeTable">
          <table>
            <thead>
              <tr>
                <td>#</td>
                <td>Tests</td>
                <td>Fees</td>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>1</td>
                <td>X-RAY</td>
                <td><input type="number" defaultValue={totalXrayPrice} name='x_ray' onChange={(e) => onChangeHandler(e)} /></td>
              </tr>
              <tr>
                <td>2</td>
                <td>Plaster</td>
                <td><input type="number" defaultValue={dummyarray.plaster.price} name='plaster' onChange={(e) => onChangeHandler(e)} /></td>
              </tr>
              <tr>
                <td>3</td>
                <td>Injection</td>
                <td><input type="number" defaultValue={dummyarray.Injection.price} name='injection' onChange={(e) => onChangeHandler(e)} /></td>
              </tr>
              <tr>
                <td>4</td>
                <td>Procedure</td>
                <td><input type="number" defaultValue={dummyarray.Procedure.price} name='procedure' onChange={(e) => onChangeHandler(e)} /></td>
              </tr>
              <tr>
                <td>5</td>
                <td>Physiotherapy</td>
                <td><input type="number" defaultValue={dummyarray.Physiotherapy.price} name='phisiotherapy' onChange={(e) => onChangeHandler(e)} /></td>
              </tr>
              <tr>
                <td>6</td>
                <td>Other</td>
                <td><input type="number" defaultValue={dummyarray.Other.price} name='other' onChange={(e) => onChangeHandler(e)} /></td>
              </tr>
              <tr>
                <td>7</td>
                <td>Consulting Fees</td>
                <td><input type="number" defaultValue={dummyarray.Consulting_Fees.price} name='consulting_fees' onChange={(e) => onChangeHandler(e)} /></td>
              </tr>
            </tbody>
          </table>
        </div>
        <span >Total:{total}</span>
      </div>
    </div>
  )
}

export default BillInvoiceComponent;
