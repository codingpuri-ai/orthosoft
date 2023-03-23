import React from 'react'
import "./BillInvoiceComponent.css"
const BillInvoiceComponent = () => {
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
            <p>Patient ID : #P1enhur</p>
          </div>
        </div>
        <div className="patientInfo">
          <p>Bill to,</p>
          <h3>Makarand Ganesh Chaudhary</h3>
          <p>Shriram Nagar, bhusawal, 425201</p>
        </div>
        <div className="feeTable">
          <table>
            <tr>
              <td>#</td>
              <td>Tests</td>
              <td>Fees</td>
            </tr>
            <tr>
              <td>1</td>
              <td>X-Ray</td>
              <td><input type="number"/></td>
            </tr>
            <tr>
              <td>2</td>
              <td>Plaster</td>
              <td><input type="number"/></td>
            </tr>
            <tr>
              <td>3</td>
              <td>Injection</td>
              <td><input type="number"/></td>
            </tr>
            <tr>
              <td>4</td>
              <td>Procedure</td>
              <td><input type="number"/></td>
            </tr>
            <tr>
              <td>5</td>
              <td>Physiotherapy</td>
              <td><input type="number"/></td>
            </tr>
            <tr>
              <td>6</td>
              <td>Other</td>
              <td><input type="number"/></td>
            </tr>
            <tr>
              <td>7</td>
              <td>Consulting Fees</td>
              <td><input type="number"/></td>
            </tr>
          </table>
        </div>
      </div>
    </div>
  )
}

export default BillInvoiceComponent;
