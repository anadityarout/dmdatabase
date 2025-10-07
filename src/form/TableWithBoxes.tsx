// @ts-nocheck
import React, { useState } from "react";
import { CheckCircle, XCircle } from "lucide-react";

const TableWithBoxes = () => {
  const [data, setData] = useState(
    Array.from({ length: 20 }, (_, index) => ({
      id: index + 1,
      mechanical: "",
      tender: "",
      signify: "",
      isHighlighted: false  
    }))
  );

  const handleNumberClick = (id) => {
    setData((prevData) =>
      prevData.map((row) =>
        row.id === id ? { ...row, isHighlighted: !row.isHighlighted } : row
      )
    );
  };

  const handleChange = (id, field, value) => {
    setData((prevData) =>
      prevData.map((row) => (row.id === id ? { ...row, [field]: value } : row))
    );
  };

  const isValidMatch = (tender, signify) => {
    return tender.trim().toLowerCase() === signify.trim().toLowerCase();
  };

  return (
    <div className="p-6">
      <table className="w-full border-collapse border border-gray-300">
        <thead>
          <tr className="bg-gray-200">
            <th className="border border-gray-300 p-2">#</th>
            <th className="border border-gray-300 p-2">Mechanical</th>
            <th className="border border-gray-300 p-2">Tender</th>
            <th className="border border-gray-300 p-2">Signify Space</th>
            <th className="border border-gray-300 p-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => (
            <tr
              key={row.id}
              className={`border border-gray-300 ${row.isHighlighted ? "bg-gray-500 text-white" : "bg-white"}`}
            >
              <td
                className={`border border-gray-300 p-2 text-center cursor-pointer ${
                  row.isHighlighted ? "bg-gray-700 text-white" : ""
                }`}
                onClick={() => handleNumberClick(row.id)}
              >
                {row.id}
              </td>
              <td className="border border-gray-300 p-2">
                <input
                  type="text"
                  value={row.mechanical}
                  onChange={(e) => handleChange(row.id, "mechanical", e.target.value)}
                  className="w-full p-2 border border-gray-400 rounded"
                />
              </td>
              <td className="border border-gray-300 p-2">
                <input
                  type="text"
                  value={row.tender}
                  onChange={(e) => handleChange(row.id, "tender", e.target.value)}
                  className="w-full p-2 border border-gray-400 rounded"
                />
              </td>
              <td className="border border-gray-300 p-2">
                <input
                  type="text"
                  value={row.signify}
                  onChange={(e) => handleChange(row.id, "signify", e.target.value)}
                  className="w-full p-2 border border-gray-400 rounded"
                />
              </td>
              <td className="border border-gray-300 p-2 text-center">
                {row.tender && row.signify ? (
                  isValidMatch(row.tender, row.signify) ? (
                    <CheckCircle className="text-green-500" size={24} />
                  ) : (
                    <XCircle className="text-red-500" size={24} />
                  )
                ) : null}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TableWithBoxes;

