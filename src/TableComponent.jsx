import { useContext, useState, useMemo } from "react";
import { DataContext } from "./context/Context";

const cloneData = (data) => JSON.parse(JSON.stringify(data));

const findRow = (rows, id) => {
  for (const r of rows) {
    if (r.id === id) return r;
    if (r.children) {
      const found = findRow(r.children, id);
      if (found) return found;
    }
  }
  return null;
};

const collectChild = (row, child = []) => {
  if (!row.children || row.children.length === 0) {
    child.push(row);
  } else {
    row.children.forEach((c) => collectChild(c, child));
  }
  return child;
};
const distributeToNodes = (row, newTotal) => {
  const child = collectChild(row);
  const currentSum = child.reduce((s, l) => s + l.value, 0);
  if (currentSum === 0) {
    const per = newTotal / child.length;
    child.forEach((l) => (l.value = per));
  } else {
    child.forEach((l) => {
      l.value = parseFloat(((l.value / currentSum) * newTotal));
    });
  }
};
const recalcParents = (rows) => {
  rows.forEach((r) => {
    if (r.children) {
      recalcParents(r.children);
      r.value = r.children.reduce((s, c) => s + c.value, 0);
    }
  });
};


const TableComponent = () => {
  const { rowData, setRowData } = useContext(DataContext);
  const [rowValues, setRowValues] = useState({});
 const [originalValues] = useState(() => {
    const map = {};
    const walk = (rows) => {
      rows.forEach((r) => {
        map[r.id] = r.value;
        if (r.children) walk(r.children);
      });
    };
    walk(rowData);
    return map;
  });
 const varianceMap = useMemo(() => {
    const map = {};
    const walk = (rows) => {
      rows.forEach((r) => {
        if (originalValues[r.id] != null) {
          map[r.id] = ((r.value - originalValues[r.id]) / originalValues[r.id] * 100);
        }
        if (r.children) walk(r.children);
      });
    };
    walk(rowData);
    return map;
  }, [rowData, originalValues]);

  const updateData = (id, { percent = null, absolute = null }) => {
    setRowData((prev) => {
      const newData = cloneData(prev);
      const target = findRow(newData, id);
      if (!target) return prev;

      if (percent != null) {
        if (target.children && target.children.length) {
          const newTotal = target.value * (1 + percent / 100);
          distributeToNodes(target, newTotal);
        } else {
          target.value = target.value * (1 + percent / 100);
        }
      } else if (absolute != null) {
        if (target.children && target.children.length) {
          distributeToNodes(target, absolute);
        } else {
          target.value = absolute;
        }
      }

      recalcParents(newData);
      return newData;
    });
  };

  const handleAllocPercent = (id) => {
    const input = parseFloat(rowValues[id]);
    if (isNaN(input)) return;
    updateData(id, { percent: input });
    setRowValues((prev) => ({ ...prev, [id]: "" }));
  };

  const handleAllocVal = (id) => {
    const input = parseFloat(rowValues[id]);
    if (isNaN(input)) return;
    updateData(id, { absolute: input });
    setRowValues((prev) => ({ ...prev, [id]: "" }));
  };

  const grandTotal = rowData.reduce((s, r) => s + r.value, 0);

  const renderRow = (row, level = 0) => {
    const rows = [];
    rows.push(
      <tr key={row.id}>
        <td style={{ paddingLeft: `${level * 20}px` }}>{level>0? '--'+row.label:row.label} </td>
        <td>{row.value}</td>
        <td>
          <input
            value={rowValues[row.id] ?? ""}
            onChange={(e) =>
              setRowValues({
                ...rowValues,
                [row.id]: parseFloat(e.target.value) || "",
              })
            }
          />
        </td>
        <td>
          <button onClick={() => handleAllocPercent(row.id)}>Allocation %</button>
        </td>
        <td>
          <button onClick={() => handleAllocVal(row.id)}>Allocation Val</button>
        </td>
        <td>{varianceMap[row.id] ?? "0"}%</td>
      </tr>
    );
    if (row.children) {
      row.children.forEach((c) => {
        rows.push(...renderRow(c, level + 1));
      });
    }
    return rows;
  };

  return (
    <table>
      <thead>
        <tr>
          <th>Label</th>
          <th>Value</th>
          <th>Input</th>
          <th>Allocation %</th>
          <th>Allocation Val</th>
          <th>Variance %</th>
        </tr>
      </thead>
      <tbody>
        {rowData.map((r) => renderRow(r))}
      </tbody>
      <tfoot>
        <tr>
          <td><strong>Grand Total</strong></td>
          <td colSpan={5}>{grandTotal}</td>
        </tr>
      </tfoot>
    </table>
  );
};

export default TableComponent;
