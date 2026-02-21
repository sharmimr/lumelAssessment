import { useState } from "react";
import {DataContext} from "./Context";

const DataProvider = ({children}) =>{
    const [rowData, setRowData] = useState([
    {
      "id": "electronics",
      "label": "Electronics",
      "value": 1400, 
      "children": [
        {
          "id": "phones",
          "label": "Phones",
          "value": 800
        },
        {
          "id": "laptops",
          "label": "Laptops",
          "value": 700
        }
      ]
    },
    {
      "id": "furniture",
      "label": "Furniture",
      "value": 1000,
      "children": [
        {
          "id": "tables",
          "label": "Tables",
          "value": 300
        },
        {
          "id": "chairs",
          "label": "Chairs",
          "value": 700
        }
      ]
    }
  ])
return (
    <DataContext.Provider value={{rowData, setRowData}}>
        {children}
    </DataContext.Provider>
)
}
export default DataProvider;