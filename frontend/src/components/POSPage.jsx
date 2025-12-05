// frontend/src/components/POSPage.jsx
import React, { useEffect, useState } from "react";
import { API } from "../api";
import InvoicePrint from "./InvoicePrint.jsx";

const POSPage = () => {
  const [items, setItems] = useState([]);
  const [itemCodeInput, setItemCodeInput] = useState("");
  const [qtyInput, setQtyInput] = useState(1);
  const [cart, setCart] = useState([]);

  const [discount, setDiscount] = useState(0);
  const [subTotal, setSubTotal] = useState(0);
  const [total, setTotal] = useState(0);

  // bill & payment info
  const [billNo, setBillNo] = useState("");
  const [customerName, setCustomerName] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash");
  const [paidAmount, setPaidAmount] = useState(0);
  const [cashierName, setCashierName] = useState("");

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const res = await API.get("/items", {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("kasun_token")}`,
          },
        });
        setItems(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchItems();

    const storedUsername = localStorage.getItem("kasun_username");
    const role = localStorage.getItem("kasun_role");
    setCashierName(storedUsername || (role === "admin" ? "Admin" : "Cashier"));
  }, []);

  // recalc totals
  useEffect(() => {
    const sub = cart.reduce((sum, i) => sum + i.lineTotal, 0);
    setSubTotal(sub);
    const tot = sub - Number(discount || 0);
    setTotal(tot >= 0 ? tot : 0);
  }, [cart, discount]);

  const balance = Math.max(0, Number(paidAmount || 0) - total);

  const addToCartByCode = () => {
    const code = itemCodeInput.trim();
    if (!code) return;

    const found = items.find((i) => i.code === code);
    if (!found) {
      alert("Item not found for code: " + code);
      return;
    }

    const qty = Number(qtyInput) || 1;
    const lineTotal = found.price * qty;

    setCart((prev) => [
      ...prev,
      {
        itemCode: found.code,
        name: found.name,
        price: found.price,
        qty,
        lineTotal,
      },
    ]);

    setItemCodeInput("");
    setQtyInput(1);
  };

  const removeCartItem = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  // save order in DB with all extra fields
  const saveOrder = async (currentBillNo) => {
    try {
      await API.post(
        "/orders",
        {
          billNo: currentBillNo,
          customerName,
          items: cart,
          subTotal,
          discount: Number(discount || 0),
          total,
          paymentMethod,
          paidAmount: Number(paidAmount || 0),
          balance,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("kasun_token")}`,
          },
        }
      );
      // you can clear here if you want:
      // setCart([]);
      // setDiscount(0);
      // setPaidAmount(0);
      // setCustomerName("");
    } catch (err) {
      console.error("ORDER SAVE ERROR:", err);
      alert("Error saving order");
    }
  };

  const handlePrint = async () => {
    if (!cart.length) {
      alert("Add items before printing");
      return;
    }

    // generate bill no if empty
    const newBillNo = billNo || `KS-${Date.now()}`;
    setBillNo(newBillNo);

    // Save order with this bill number
    await saveOrder(newBillNo);

    // small delay to ensure billNo rendered on print layout
    setTimeout(() => {
      window.print();
    }, 200);
  };

  const logout = () => {
    localStorage.removeItem("kasun_token");
    localStorage.removeItem("kasun_role");
    localStorage.removeItem("kasun_username");
    window.location.href = "/login";
  };

  return (
    <div className="pos-container">
      <header className="pos-header">
        <h2>Kasun Stores POS</h2>
        <button onClick={logout}>Logout</button>
      </header>

      <div className="pos-main">
        {/* LEFT: item entry */}
        <div className="pos-left">
          <h3>Add Items to Bill</h3>

          <label>Item Code</label>
          <input
            value={itemCodeInput}
            onChange={(e) => setItemCodeInput(e.target.value)}
            placeholder="e.g. ITM001"
          />

          <label>Quantity</label>
          <input
            type="number"
            min="1"
            value={qtyInput}
            onChange={(e) => setQtyInput(e.target.value)}
          />

          <button type="button" onClick={addToCartByCode}>
            Add to Bill
          </button>

          <h4 style={{ marginTop: "16px" }}>Available Items</h4>
          <div className="items-list">
            {items.map((i) => (
              <div key={i._id} className="items-list-row">
                <span>{i.code}</span>
                <span>{i.name}</span>
                <span>{i.price.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT: invoice + totals */}
        <div className="pos-right">
          <div className="customer-section">
            <label>Customer Name (optional)</label>
            <input
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="Walk-in Customer"
            />
          </div>

          <InvoicePrint
            cart={cart}
            subTotal={subTotal}
            discount={discount}
            total={total}
            onRemoveItem={removeCartItem}
            billNo={billNo}
            cashier={cashierName}
            customerName={customerName}
            paymentMethod={paymentMethod}
            paidAmount={Number(paidAmount || 0)}
            balance={balance}
          />

          <div className="totals-section">
            <label>Discount (Rs)</label>
            <input
              type="number"
              min="0"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
            />

            <p>Sub Total: Rs {subTotal.toFixed(2)}</p>
            <p>Net Total: Rs {total.toFixed(2)}</p>

            <label>Payment Method</label>
            <select
              value={paymentMethod}
              onChange={(e) => setPaymentMethod(e.target.value)}
            >
              <option value="Cash">Cash</option>
              <option value="Card">Card</option>
              <option value="Online">Online</option>
            </select>

            <label>Paid Amount (Rs)</label>
            <input
              type="number"
              min="0"
              value={paidAmount}
              onChange={(e) => setPaidAmount(e.target.value)}
            />

            <p>Balance: Rs {balance.toFixed(2)}</p>

            <button type="button" onClick={handlePrint}>
              Print Bill
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default POSPage;
