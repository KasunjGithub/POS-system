// frontend/src/components/InvoicePrint.jsx
import React from "react";

const InvoicePrint = ({ cart, subTotal, discount, total, onRemoveItem }) => {
  return (
    <div className="invoice">
      <div className="invoice-header">
        {/* You can replace H1 with <img src="/logo.png" /> if you add a logo */}
        <h1>Kasun Stores</h1>
        <p>No. of items: {cart.length}</p>
      </div>

      <table className="invoice-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Item Code</th>
            <th>Item Name</th>
            <th>Qty</th>
            <th>Price</th>
            <th>Line Total</th>
            <th className="no-print">Remove</th>
          </tr>
        </thead>
        <tbody>
          {cart.map((item, idx) => (
            <tr key={idx}>
              <td>{idx + 1}</td>
              <td>{item.itemCode}</td>
              <td>{item.name}</td>
              <td>{item.qty}</td>
              <td>{item.price.toFixed(2)}</td>
              <td>{item.lineTotal.toFixed(2)}</td>
              <td className="no-print">
                <button onClick={() => onRemoveItem(idx)}>X</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="invoice-summary">
        <p>Subtotal: Rs {subTotal.toFixed(2)}</p>
        <p>Discount: Rs {Number(discount || 0).toFixed(2)}</p>
        <h3>Total: Rs {total.toFixed(2)}</h3>
      </div>

      <p className="invoice-footer">Thank you for shopping at Kasun Stores!</p>
    </div>
  );
};

export default InvoicePrint;
