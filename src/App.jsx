import { useState, useContext } from 'react'
import './App.css'
import { DataContext } from './context/Context';
import TableComponent from './TableComponent';

function App({children}) {

  const calculateTotals = (rows) => {
    return rows.map((r) => {
      if (r.children) {
        r.children = calculateTotals(r.children);
        r.value = r.children.reduce((s, c) => s + c.value, 0);
      }
      return r;
    });
  };

  const [rowData, setRowData] = useState(() =>
    calculateTotals([
      {
        id: "electronics",
        label: "Electronics",
        value: 1400,
        children: [
          {
            id: "phones",
            label: "Phones",
            value: 800,
          },
          {
            id: "laptops",
            label: "Laptops",
            value: 700,
          },
        ],
      },
      {
        id: "furniture",
        label: "Furniture",
        value: 1000,
        children: [
          {
            id: "tables",
            label: "Tables",
            value: 300,
          },
          {
            id: "chairs",
            label: "Chairs",
            value: 700,
          },
        ],
      },
    ]),
  );

  return (
    <DataContext.Provider value={{rowData, setRowData}}>
        <TableComponent />
    </DataContext.Provider>
      
  )
}

export default App;
