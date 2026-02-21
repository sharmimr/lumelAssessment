import { useContext, useState } from "react";
import { DataContext } from "./context/Context";



const TableComponent = () =>{
    const {rowData, setRowData} = useContext(DataContext);
    const [value, setValue] = useState(0);
    const [variance, setVariance] = useState(0);
    return (<table><thead><tr>
        <th>
          label
        </th>
        <th>
          value
        </th>
        <th>
          input
        </th>
        <th>
          ALlocation %
        </th>
        <th>
          Allocation Val
        </th>
        <th>
          Variance %
        </th>
      </tr></thead><tbody>
        {rowData?.map((row) =>(<>
          <tr key={row.id}>
            <td>{row.label}</td>
            <td>{row.value}</td>
            <td><input value={value}/></td>
            <td><button>Alloctaion %</button></td>
            <td><button>Alloctaion Val</button></td>
            <td>{variance}%</td>
          </tr>
            {Array.isArray(row.children) &&
            (row.children.map(child=>(
              <tr key={child.id}>
                  <td>--{child.label}</td>
            <td>{child.value}</td>
            <td><input value={value} onChange={(e)=>setValue(e.target.value)}/></td>
            <td><button onClick={}>Alloctaion %</button></td>
            <td><button>Alloctaion Val</button></td>
            <td>{variance}%</td>
              </tr>
            ))
            )}</>
          
        ))}
        
          </tbody>
      </table>);
      }

      export default TableComponent