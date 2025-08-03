// BillingPage.jsx
import React, { useState, useEffect } from "react";
import { useStore } from "../store";
import pdfMake from "pdfmake/build/pdfmake";
import pdfFonts from "pdfmake/build/vfs_fonts";
import Header from "../components/Header"; // ✅ Added

pdfMake.vfs = pdfFonts.vfs;

const BillingPage = () => {
  const { rate, products } = useStore();
  const [billRows, setBillRows] = useState([
    {
      name: "",
      pieces: 0,
      coverWeight: 0,
      grossWeight: 0,
      pricePerGram: 0,
    },
  ]);
  const [customerName, setCustomerName] = useState("");
  const [customerArea, setCustomerArea] = useState("");

  const handleRowChange = (index, field, value) => {
    const updatedRows = [...billRows];
    updatedRows[index][field] = value;
    if (field === "name") {
      const product = getProductDetails(value);
      updatedRows[index].coverWeight = product.coverWeight || 0;
      updatedRows[index].pricePerGram = rate + (product.makingCharge || 0);
    }
    setBillRows(updatedRows);
  };

  const addRow = () => {
    setBillRows([
      ...billRows,
      {
        name: "",
        pieces: 1,
        coverWeight: 0,
        grossWeight: 0,
        pricePerGram: 0,
      },
    ]);
  };

  const deleteRow = (index) => {
    const updated = billRows.filter((_, i) => i !== index);
    setBillRows(updated);
  };

  const getProductDetails = (name) => {
    return products.find((p) => p.name === name) || { makingCharge: 0, coverWeight: 0 };
  };

  const generatePDF = () => {
    const now = new Date();
    const date = now.toLocaleDateString();

    const tableBody = [
      ["Name", "Pcs", "CW", "TCW", "GW", "NW", "PP", "Total"],
    ];

    let totalGrossWeight = 0;
    let totalNetWeight = 0;
    let grandTotal = 0;

    billRows.forEach((row) => {
      const totalCoverWeight = row.coverWeight * row.pieces;
      const netWeight = row.grossWeight - totalCoverWeight;
      const total = netWeight * row.pricePerGram;

      totalGrossWeight += row.grossWeight;
      totalNetWeight += netWeight;
      grandTotal += total;

      tableBody.push([
        row.name,
        row.pieces,
        row.coverWeight,
        totalCoverWeight.toFixed(2),
        row.grossWeight.toFixed(2),
        netWeight.toFixed(2),
        row.pricePerGram.toFixed(2),
        total.toFixed(2),
      ]);
    });

    tableBody.push([
      { text: "Totals", colSpan: 4 }, {}, {}, {},
      totalGrossWeight.toFixed(2),
      totalNetWeight.toFixed(2),
      "",
      grandTotal.toFixed(2),
    ]);

    const docDefinition = {
      content: [
        { text: "Rough Estimate", style: "header" },
        { text: `Date: ${date}` },
        { text: `Customer: ${customerName}, Area: ${customerArea}\n\n` },
        {
          table: {
            headerRows: 1,
            widths: ["*", "*", "*", "*", "*", "*", "*", "*"],
            body: tableBody,
          },
        },
        { text: "\nThank you", style: "footer" },
      ],
      styles: {
        header: {
          fontSize: 18,
          bold: true,
          alignment: "center",
          margin: [0, 0, 0, 10],
        },
        footer: { margin: [0, 20, 0, 0], alignment: "center" },
      },
    };

    pdfMake.createPdf(docDefinition).download(`${customerName || "bill"}_${date.replaceAll("/", "-")}.pdf`);
  };

  let totalGrossWeight = 0;
  let totalNetWeight = 0;
  let grandTotal = 0;

  billRows.forEach((row) => {
    const totalCoverWeight = row.coverWeight * row.pieces;
    const netWeight = row.grossWeight - totalCoverWeight;
    const total = netWeight * row.pricePerGram;

    totalGrossWeight += row.grossWeight;
    totalNetWeight += netWeight;
    grandTotal += total;
  });

  return (
    <div className="p-4">
      <Header /> {/* ✅ Added Header component */}
      <h1 className="text-2xl font-bold mb-4">Billing Page</h1>
      <div className="mb-2">
        <input
          type="text"
          placeholder="Customer Name"
          className="border p-1 mr-2"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Area"
          className="border p-1"
          value={customerArea}
          onChange={(e) => setCustomerArea(e.target.value)}
        />
      </div>
      <table className="table-auto w-full border mb-4 text-sm">
        <thead className="bg-gray-200">
          <tr>
            <th>Name</th>
            <th>Pcs</th>
            <th>CW</th>
            <th>TCW</th>
            <th>GW</th>
            <th>NW</th>
            <th>PP</th>
            <th>Total</th>
            <th>Del</th>
          </tr>
        </thead>
        <tbody>
          {billRows.map((row, index) => {
            const totalCoverWeight = row.coverWeight * row.pieces;
            const netWeight = row.grossWeight - totalCoverWeight;
            const total = netWeight * row.pricePerGram;

            return (
              <tr key={index} className="text-center">
                <td>
                  <select
                    className="border p-1"
                    value={row.name}
                    onChange={(e) => handleRowChange(index, "name", e.target.value)}
                  >
                    <option value="">--</option>
                    {products.map((p) => (
                      <option key={p.name} value={p.name}>
                        {p.name}
                      </option>
                    ))}
                  </select>
                </td>
                <td>
                  <input
                    type="number"
                    value={row.pieces}
                    className="border p-1 w-16"
                    onChange={(e) => handleRowChange(index, "pieces", +e.target.value)}
                  />
                </td>
                <td>
                  <input
                    type="number"
                    value={row.coverWeight}
                    className="border p-1 w-16"
                    onChange={(e) => handleRowChange(index, "coverWeight", +e.target.value)}
                  />
                </td>
                <td>{totalCoverWeight.toFixed(2)}</td>
                <td>
                  <input
                    type="number"
                    value={row.grossWeight}
                    className="border p-1 w-16"
                    onChange={(e) => handleRowChange(index, "grossWeight", +e.target.value)}
                  />
                </td>
                <td>{netWeight.toFixed(2)}</td>
                <td>
                  <input
                    type="number"
                    value={row.pricePerGram}
                    className="border p-1 w-16"
                    onChange={(e) => handleRowChange(index, "pricePerGram", +e.target.value)}
                  />
                </td>
                <td>{total.toFixed(2)}</td>
                <td>
                  <button
                    onClick={() => deleteRow(index)}
                    className="text-red-500"
                  >
                    X
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
        <tfoot className="font-semibold bg-gray-100">
          <tr>
            <td colSpan="4" className="text-right pr-2">Totals:</td>
            <td>{totalGrossWeight.toFixed(2)}</td>
            <td>{totalNetWeight.toFixed(2)}</td>
            <td></td>
            <td>{grandTotal.toFixed(2)}</td>
            <td></td>
          </tr>
        </tfoot>
      </table>
      <button
        onClick={addRow}
        className="bg-green-500 text-white px-3 py-1 rounded mr-2"
      >
        + Add Row
      </button>
      <button
        onClick={generatePDF}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        Download PDF
      </button>
    </div>
  );
};

export default BillingPage;
