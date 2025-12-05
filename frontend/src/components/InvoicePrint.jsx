// frontend/src/components/InvoicePrint.jsx
import React from "react";

const InvoicePrint = ({
  cart,
  subTotal,
  discount,
  total,
  onRemoveItem,
  billNo,
  cashier,
  customerName,
  paymentMethod,
  paidAmount,
  balance,
}) => {
  const formattedDate = new Date().toLocaleString();

  return (
    <div className="invoice">
      {/* HEADER / LOGO AREA */}
      <div className="invoice-header">
        {/* Replace with <img src="/logo.png" /> if you add a real logo */}
        <h1 className="shop-title">Kasun Stores</h1>
        <p className="shop-subtitle">No. of items: {cart.length}</p>
        <p className="shop-address">
          Main Street, Your City<br />
          Tel: 011-1234567
        </p>
      </div>

      {/* BILL META INFO */}
      <div className="invoice-meta">
        <div>
          <strong>Bill No:</strong> {billNo || "-"}
        </div>
        <div>
          <strong>Date:</strong> {formattedDate}
        </div>
        <div>
          <strong>Cashier:</strong> {cashier || "N/A"}
        </div>
        {customerName && (
          <div>
            <strong>Customer:</strong> {customerName}
          </div>
        )}
      </div>

      {/* ITEMS TABLE */}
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
                <button
                  type="button"
                  onClick={() => onRemoveItem(idx)}
                  className="remove-btn"
                >
                  X
                </button>
              </td>
            </tr>
          ))}
          {cart.length === 0 && (
            <tr>
              <td colSpan="7" style={{ textAlign: "center", padding: "8px" }}>
                No items in bill
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {/* TOTALS */}
      <div className="invoice-summary">
        <p>
          <strong>Subtotal:</strong> Rs {subTotal.toFixed(2)}
        </p>
        <p>
          <strong>Discount:</strong> Rs {Number(discount || 0).toFixed(2)}
        </p>
        <p>
          <strong>Net Total:</strong> Rs {total.toFixed(2)}
        </p>
      </div>

      {/* PAYMENT INFO */}
      <div className="invoice-payment">
        <p>
          <strong>Payment Method:</strong> {paymentMethod || "Cash"}
        </p>
        {paidAmount > 0 && (
          <>
            <p>
              <strong>Paid:</strong> Rs {paidAmount.toFixed(2)}
            </p>
            <p>
              <strong>Balance:</strong> Rs {balance.toFixed(2)}
            </p>
          </>
        )}
      </div>

      {/* FOOTER */}
      <p className="invoice-footer">
        Thank you for shopping at Kasun Stores! <br />
        Come again 🙏
      </p>
    </div>
  );
};

export default InvoicePrint;
