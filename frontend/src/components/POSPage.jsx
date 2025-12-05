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
  }, []);

  useEffect(() => {
    const sub = cart.reduce((sum, i) => sum + i.lineTotal, 0);
    setSubTotal(sub);
    const tot = sub - Number(discount || 0);
    setTotal(tot >= 0 ? tot : 0);
  }, [cart, discount]);

  const addToCartByCode = () => {
    const found = items.find((i) => i.code === itemCodeInput.trim());
    if (!found) {
      alert("Item not found");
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

  const saveOrder = async () => {
    if (!cart.length) {
      alert("No items in bill.");
      return;
    }
    try {
      await API.post(
        "/orders",
        {
          items: cart,
          subTotal,
          discount: Number(discount || 0),
          total,
        },
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("kasun_token")}`,
          },
        }
      );
      alert("Order saved!");
    } catch (err) {
      alert("Error saving order");
    }
  };

  const handlePrint = () => {
    // Save order logically, then print
    saveOrder();
    setTimeout(() => {
      window.print();
    }, 200);
  };

  const logout = () => {
    localStorage.removeItem("kasun_token");
    localStorage.removeItem("kasun_role");
    window.location.href = "/login";
  };

  return (
    <div className="pos-container">
      <header className="pos-header">
        <h2>Kasun Stores POS</h2>
        <button onClick={logout}>Logout</button>
      </header>

      <div className="pos-main">
        <div className="pos-left">
          <h3>Add Items</h3>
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
          <button onClick={addToCartByCode}>Add to Bill</button>

          <h4>Available Items</h4>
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

        <div className="pos-right">
          <InvoicePrint
            cart={cart}
            subTotal={subTotal}
            discount={discount}
            total={total}
            onRemoveItem={removeCartItem}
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
            <p>Total: Rs {total.toFixed(2)}</p>
            <button onClick={handlePrint}>Print Bill</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default POSPage;
