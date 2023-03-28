import React from "react";
import "./PrintBillComponent.css";
const PrintBillComponent = () => {
  return (
    <div className="main-container">
      <div className="header">
        <div className="header-orthosoft">
          <p>Orthosoft</p>
        </div>
        <div className="header-invoice">
          <h2>Invoice</h2>
          <p>Date:nov 11,2022</p>
          <p>Invoice #08077</p>
          <p>Patient-Id:#6969-A</p>
        </div>
      </div>
      <div className="print-Body">
        <div className="body-bill-to">
            <p>Bill To,</p>
          <h2>Abhishek Bhamare</h2>
          <p>
            Building No/Name,Adress Line,Street Name,
            <pre />
            city Name, Pincode
          </p>
        </div>
        <div className="tests-table">
          <table>
            <tr>
              <th>#</th>
              <th>Tests</th>
              <th>Fees</th>
            </tr>
            <tr>
              <td>1</td>
              <td>X-Ray</td>
              <td>$500.00</td>
            </tr>
            <tr>
              <td>2</td>
              <td>Plaster</td>
              <td>$400.00</td>
            </tr>
            <tr>
              <td>3</td>
              <td>Injection</td>
              <td>$300.00</td>
            </tr>
            <tr>
              <td>4</td>
              <td>Procedure</td>
              <td>$200.00</td>
            </tr>
            <tr>
              <td>5</td>
              <td>Physiotherapy</td>
              <td>$100.00</td>
            </tr>
            <tr>
              <td>6</td>
              <td>Other</td>
              <td>$100.00</td>
            </tr>
            <tr>
              <td>7</td>
              <td>Consulting Fees</td>
              <td>$100.00</td>
            </tr>
          </table>
        </div>
      </div>
      <div className="footer">
      <div className="Payment-detail">
  <h4 className="heading">PAYMENT DETAILS</h4>
  <table className="table">
    <tbody>
      <tr>
        <td className="label">Account Holder</td>
        <td className="value">Abhishek Bhamare</td>
      </tr>
      <tr>
        <td className="label">Account Number</td>
        <td className="value">6938645862</td>
      </tr>
      <tr>
        <td className="label">IFSC Code</td>
        <td className="value">SBIN98989</td>
      </tr>
      <tr>
        <td className="label">UPI</td>
        <td className="value">398453956@ybl</td>
      </tr>
      <tr>
        <td className="label">Email Adress</td>
        <td className="value">Abhishekdada@gmail.com</td>
      </tr>
      <tr>
        <td className="label">Mobile Number</td>
        <td className="value">8959272398</td>
      </tr>
    </tbody>
  </table>
</div>
        <div className="bill-total">
          <table>
            <tr>
              <th>Total :</th>
              <td>$1700.00</td>
            </tr>
            <tr>
              <th>Paid :</th>
              <td><input type="number"/></td>
            </tr>
          </table>
          <button>Print Bill</button>
        </div>
      </div>
    </div>
  );
};

export default PrintBillComponent;
