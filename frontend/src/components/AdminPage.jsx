// frontend/src/components/AdminPage.jsx
import React, { useEffect, useState } from "react";
import { API } from "../api";

const AdminPage = () => {
  const [items, setItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [newItem, setNewItem] = useState({ code: "", name: "", price: "" });

  const loadData = async () => {
    const token = localStorage.getItem("kasun_token");
    const headers = { Authorization: `Bearer ${token}` };

    const [itemsRes, ordersRes] = await Promise.all([
      API.get("/items", { headers }),
      API.get("/orders", { headers }),
    ]);

    setItems(itemsRes.data);
    setOrders(ordersRes.data);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreateItem = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("kasun_token");
    try {
      await API.post(
        "/items",
        {
          code: newItem.code,
          name: newItem.name,
          price: Number(newItem.price),
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setNewItem({ code: "", name: "", price: "" });
      loadData();
    } catch (err) {
      alert("Error creating item");
    }
  };

  const handleDeleteItem = async (id) => {
    if (!window.confirm("Delete this item?")) return;
    const token = localStorage.getItem("kasun_token");
    await API.delete(`/items/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    loadData();
  };

  const logout = () => {
    localStorage.removeItem("kasun_token");
    localStorage.removeItem("kasun_role");
    localStorage.removeItem("kasun_username");
    window.location.href = "/login";
  };

  return (
    <div className="admin-container">
      <header className="admin-header">
        <h2>Kasun Stores - Admin Panel</h2>
        <button onClick={logout}>Logout</button>
      </header>

      <div className="admin-main">
        {/* ITEMS SECTION */}
        <section className="admin-section">
          <h3>Create Item</h3>
          <form onSubmit={handleCreateItem} className="inline-form">
            <input
              placeholder="Code"
              value={newItem.code}
              onChange={(e) =>
                setNewItem((prev) => ({ ...prev, code: e.target.value }))
              }
              required
            />
            <input
              placeholder="Name"
              value={newItem.name}
              onChange={(e) =>
                setNewItem((prev) => ({ ...prev, name: e.target.value }))
              }
              required
            />
            <input
              placeholder="Price"
              type="number"
              min="0"
              value={newItem.price}
              onChange={(e) =>
                setNewItem((prev) => ({ ...prev, price: e.target.value }))
              }
              required
            />
            <button type="submit">Add</button>
          </form>

          <h4>Items</h4>
          <table className="simple-table">
            <thead>
              <tr>
                <th>Code</th>
                <th>Name</th>
                <th>Price</th>
                <th />
              </tr>
            </thead>
            <tbody>
              {items.map((i) => (
                <tr key={i._id}>
                  <td>{i.code}</td>
                  <td>{i.name}</td>
                  <td>{i.price.toFixed(2)}</td>
                  <td>
                    <button onClick={() => handleDeleteItem(i._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        {/* ORDERS SECTION */}
        <section className="admin-section">
          <h3>Recent Orders</h3>
          <table className="simple-table">
            <thead>
              <tr>
                <th>Bill No</th>
                <th>Date</th>
                <th>Customer</th>
                <th>No. of Items</th>
                <th>Subtotal</th>
                <th>Discount</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Paid</th>
                <th>Balance</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o._id}>
                  <td>{o.billNo}</td>
                  <td>{new Date(o.createdAt).toLocaleString()}</td>
                  <td>{o.customerName || "-"}</td>
                  <td>{o.items.length}</td>
                  <td>{o.subTotal.toFixed(2)}</td>
                  <td>{o.discount.toFixed(2)}</td>
                  <td>{o.total.toFixed(2)}</td>
                  <td>{o.paymentMethod}</td>
                  <td>{o.paidAmount.toFixed(2)}</td>
                  <td>{o.balance.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
};

export default AdminPage;
