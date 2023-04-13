import * as React from 'react';
import { styled } from '@mui/material/styles';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell, { tableCellClasses } from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import { PatientTestData } from './PatientData/PatientTestData';
import { Link, useParams } from 'react-router-dom';


const StyledTableCell = styled(TableCell)(() => ({

}));

const StyledTableRow = styled(TableRow)(() => ({

}));

const rows = PatientTestData;
const user = "Doctor"

export default function PatientTestTable() {
  const params = useParams();

  return (

    <TableContainer component={Paper} className="MaterialUiTable2">
      {console.log(params)}
      <Table aria-label="customized table">
        <TableHead>
          <TableRow>
            <StyledTableCell>DATE</StyledTableCell>
            <StyledTableCell align="right">X-RAY</StyledTableCell>
            <StyledTableCell align="right">PLASTER</StyledTableCell>
            <StyledTableCell align="right">INJECTION</StyledTableCell>
            <StyledTableCell align="right">PROCEDURE</StyledTableCell>
            <StyledTableCell align="right">OTHER</StyledTableCell>
            <StyledTableCell align="right">PHYSIOTHERAPY</StyledTableCell>
            <StyledTableCell align="right">TOTAL</StyledTableCell>
            <StyledTableCell align="right">REMAINING</StyledTableCell>
            <StyledTableCell align="right">BILLING</StyledTableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {rows[parseInt(params.id) - 1].map((row) => (
            <StyledTableRow key={row.date}>
              <StyledTableCell component="th" scope="row">
                {row.date}
              </StyledTableCell>
              <StyledTableCell align="right">{row.Xray && row.Xray.map(xray => { return <span>{xray.type}</span> })}</StyledTableCell>
              <StyledTableCell align="right">{row.Plaster.type}</StyledTableCell>
              <StyledTableCell align="right">{row.Injection && row.Injection.map(injection => { return <span>{injection.type}</span> })}</StyledTableCell>
              <StyledTableCell align="right">{row.Procedure.type}</StyledTableCell>
              <StyledTableCell align="right">{row.Other.type}</StyledTableCell>
              <StyledTableCell align="right">{row.Physiotherapy && row.Physiotherapy.map(physiotherapy => { return <span>{physiotherapy.type}</span> })}</StyledTableCell>
              <StyledTableCell align="right">{row.total}</StyledTableCell>
              <StyledTableCell align="right">{row.total - row.amountPaid}</StyledTableCell>
              <StyledTableCell align="right">{user === "Doctor" ? <Link to={`/bill/${params.id}`}>Generate Bill</Link> : <Link>Print Bill</Link>}</StyledTableCell>

            </StyledTableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}