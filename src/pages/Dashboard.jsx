import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { db } from "../firebase";
import {
  collection, addDoc, updateDoc, deleteDoc,
  doc, onSnapshot, serverTimestamp,
} from "firebase/firestore";

// ─── STATUS BADGE ───────────────────────────────────────────────────────────
const statusStyles = {
  Pending: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
  Shipped: "bg-blue-500/10   text-blue-400   border-blue-500/20",
  Delivered: "bg-green-500/10  text-green-400  border-green-500/20",
  Cancelled: "bg-red-500/10    text-red-400    border-red-500/20",
};

const Badge = ({ status }) => (
  <span className={`px-2 py-1 text-xs rounded-full border ${statusStyles[status] ?? "bg-white/5 text-white/40"}`}>
    {status}
  </span>
);

// ─── STAT CARD ───────────────────────────────────────────────────────────────
const StatCard = ({ icon, label, value, sub }) => (
  <div
    className="
      flex items-center
      p-5
      bg-white/5
      border border-white/10 rounded-2xl
      gap-4
    "
  >
    <div
      className="
        text-3xl
      "
    >{icon}</div>
    <div>
      <p
        className="
          mb-1
          text-xs text-white/40
        "
      >{label}</p>
      <p
        className="
          text-2xl font-bold
        "
      >{value}</p>
      {sub && <p
        className="
          mt-1
          text-xs text-white/30
        "
      >{sub}</p>}
    </div>
  </div>
);

// ─── MODAL ───────────────────────────────────────────────────────────────────
const Modal = ({ title, onClose, children }) => (
  <div
    className="
      fixed inset-0 z-50 flex items-center justify-center
      bg-black/70
      backdrop-blur-sm
    "
  >
    <div
      className="
        w-full max-w-md
        p-6
        bg-[#111]
        border border-white/10 rounded-2xl
      "
    >
      <div
        className="
          flex items-center justify-between
          mb-5
        "
      >
        <h3
          className="
            text-lg font-semibold
          "
        >{title}</h3>
        <button
          onClick={onClose}
          className="
            text-white/40 hover:text-white text-xl leading-none
          "
        >✕</button>
      </div>
      {children}
    </div>
  </div>
);

// ─── MAIN ────────────────────────────────────────────────────────────────────
export default function Dashboard() {
  const { user, userData, logout } = useAuth();
  const nav = useNavigate();

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [tab, setTab] = useState("overview");

  // Product modal state
  const [showModal, setShowModal] = useState(false);
  const [editProduct, setEditProduct] = useState(null);
  const [form, setForm] = useState({ name: "", price: "", stock: "" });
  const [saving, setSaving] = useState(false);

  // ── Real-time listeners ──────────────────────────────────────────────────
  useEffect(() => {
    const unsubProducts = onSnapshot(collection(db, "products"), (snap) =>
      setProducts(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
    const unsubOrders = onSnapshot(collection(db, "orders"), (snap) =>
      setOrders(snap.docs.map((d) => ({ id: d.id, ...d.data() })))
    );
    return () => { unsubProducts(); unsubOrders(); };
  }, []);

  // ── Stats ────────────────────────────────────────────────────────────────
  const totalRevenue = orders
    .filter((o) => o.status === "Delivered")
    .reduce((sum, o) => sum + (o.total ?? 0), 0);

  const stats = [
    { icon: "💰", label: "Total Revenue", value: `$${totalRevenue.toLocaleString()}`, sub: "From delivered orders" },
    { icon: "📦", label: "Total Orders", value: orders.length, sub: `${orders.filter(o => o.status === "Pending").length} pending` },
    { icon: "🛍️", label: "Products", value: products.length, sub: "In catalog" },
    { icon: "👤", label: "Plan", value: userData?.plan ?? "Free", sub: userData?.role ?? "User" },
  ];

  // ── Product CRUD ─────────────────────────────────────────────────────────
  function openAdd() {
    setEditProduct(null);
    setForm({ name: "", price: "", stock: "" });
    setShowModal(true);
  }

  function openEdit(p) {
    setEditProduct(p);
    setForm({ name: p.name, price: p.price, stock: p.stock });
    setShowModal(true);
  }

  async function saveProduct() {
    if (!form.name || !form.price) return;
    setSaving(true);
    try {
      if (editProduct) {
        await updateDoc(doc(db, "products", editProduct.id), {
          name: form.name, price: Number(form.price), stock: Number(form.stock),
        });
      } else {
        await addDoc(collection(db, "products"), {
          name: form.name, price: Number(form.price), stock: Number(form.stock),
          createdAt: serverTimestamp(),
        });
      }
      setShowModal(false);
    } finally {
      setSaving(false);
    }
  }

  async function deleteProduct(id) {
    if (!confirm("Delete this product?")) return;
    await deleteDoc(doc(db, "products", id));
  }

  // ── Order status cycle ───────────────────────────────────────────────────
  const statusCycle = ["Pending", "Shipped", "Delivered", "Cancelled"];
  async function cycleStatus(order) {
    const next = statusCycle[(statusCycle.indexOf(order.status) + 1) % statusCycle.length];
    await updateDoc(doc(db, "orders", order.id), { status: next });
  }

  // ── Seed demo data ───────────────────────────────────────────────────────
  async function seedDemo() {
    const demoProducts = [
      { name: "Wireless Headphones", price: 189, stock: 42 },
      { name: "Mechanical Keyboard", price: 229, stock: 18 },
      { name: "USB-C Hub Pro", price: 89, stock: 75 },
      { name: "4K Webcam", price: 149, stock: 30 },
      { name: "Noise Cancelling Mic", price: 99, stock: 12 },
    ];
    const demoOrders = [
      { customer: "Alice Johnson", total: 1240, status: "Delivered", items: 3 },
      { customer: "Bob Smith", total: 890, status: "Shipped", items: 2 },
      { customer: "Carol White", total: 2100, status: "Delivered", items: 5 },
      { customer: "David Lee", total: 450, status: "Pending", items: 1 },
      { customer: "Emma Davis", total: 1780, status: "Delivered", items: 4 },
      { customer: "James Wilson", total: 320, status: "Shipped", items: 2 },
    ];
    await Promise.all([
      ...demoProducts.map((p) => addDoc(collection(db, "products"), { ...p, createdAt: serverTimestamp() })),
      ...demoOrders.map((o) => addDoc(collection(db, "orders"), { ...o, createdAt: serverTimestamp() })),
    ]);
  }

  async function handleLogout() {
    await logout();
    nav("/login");
  }

  // ── UI ───────────────────────────────────────────────────────────────────
  const tabs = ["overview", "products", "orders"];

  return (
    <div
      className="
        min-h-screen
        text-white
        bg-black
      "
    >

      {/* TOPBAR */}
      <header
        className="
          flex items-center justify-between
          px-6 py-4
          border-b border-white/10
        "
      >
        <div>
          <p
            className="
              mb-0.5
              text-xs text-white/40
            "
          >Welcome back</p>
          <p
            className="
              font-semibold
            "
          >demo@storeos.app</p>
        </div>
        <div
          className="
            flex items-center
            gap-3
          "
        >
          {(products.length === 0 && orders.length === 0) && (
            <button
              onClick={seedDemo}
              className="
                px-3 py-1.5
                text-xs
                bg-indigo-500/20 hover:bg-indigo-500/30
                border border-indigo-500/30 rounded-lg
                transition
              "
            >
              + Seed Demo Data
            </button>
          )}
          <button
            onClick={handleLogout}
            className="
              px-3 py-1.5
              text-xs text-red-400
              bg-red-500/10 hover:bg-red-500/20
              border border-red-500/20 rounded-lg
              transition
            "
          >
            Logout
          </button>
        </div>
      </header>

      {/* TABS */}
      <div
        className="
          flex
          px-6 pt-5
          gap-1
        "
      >
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm rounded-lg capitalize transition ${tab === t
                ? "bg-white/10 text-white font-medium"
                : "text-white/40 hover:text-white"
              }`}
          >
            {t}
          </button>
        ))}
      </div>

      <main
        className="
          px-6 py-6 space-y-6
        "
      >

        {/* ── OVERVIEW ── */}
        {tab === "overview" && (
          <>
            <div
              className="
                grid grid-cols-2 md:grid-cols-4
                gap-4
              "
            >
              {stats.map((s) => <StatCard key={s.label} {...s} />)}
            </div>

            {/* Recent Orders */}
            <div
              className="
                overflow-hidden
                bg-white/5
                border border-white/10 rounded-2xl
              "
            >
              <div
                className="
                  px-5 py-4
                  border-b border-white/10
                "
              >
                <h2
                  className="
                    font-semibold
                  "
                >Recent Orders</h2>
              </div>
              <table
                className="
                  w-full
                  text-sm
                "
              >
                <thead>
                  <tr
                    className="
                      text-white/40 text-xs
                      border-b border-white/10
                    "
                  >
                    <th
                      className="
                        px-5 py-3
                        text-left
                      "
                    >Customer</th>
                    <th
                      className="
                        px-5 py-3
                        text-left
                      "
                    >Total</th>
                    <th
                      className="
                        px-5 py-3
                        text-left
                      "
                    >Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.slice(0, 5).map((o) => (
                    <tr
                      key={o.id}
                      className="
                        hover:bg-white/[0.03]
                        border-b border-white/5
                      "
                    >
                      <td
                        className="
                          px-5 py-3
                        "
                      >{o.customer}</td>
                      <td
                        className="
                          px-5 py-3
                        "
                      >${o.total}</td>
                      <td
                        className="
                          px-5 py-3
                        "
                      ><Badge status={o.status} /></td>
                    </tr>
                  ))}
                  {orders.length === 0 && (
                    <tr><td
                      colSpan={3}
                      className="
                        px-5 py-8
                        text-center text-white/30
                      "
                    >No orders yet</td></tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        )}

        {/* ── PRODUCTS ── */}
        {tab === "products" && (
          <div
            className="
              overflow-hidden
              bg-white/5
              border border-white/10 rounded-2xl
            "
          >
            <div
              className="
                flex items-center justify-between
                px-5 py-4
                border-b border-white/10
              "
            >
              <h2
                className="
                  font-semibold
                "
              >Products</h2>
              <button
                onClick={openAdd}
                className="
                  px-3 py-1.5
                  text-xs
                  bg-indigo-500 hover:bg-indigo-600
                  rounded-lg
                  transition
                "
              >
                + Add Product
              </button>
            </div>
            <table
              className="
                w-full
                text-sm
              "
            >
              <thead>
                <tr
                  className="
                    text-white/40 text-xs
                    border-b border-white/10
                  "
                >
                  <th
                    className="
                      px-5 py-3
                      text-left
                    "
                  >Name</th>
                  <th
                    className="
                      px-5 py-3
                      text-left
                    "
                  >Price</th>
                  <th
                    className="
                      px-5 py-3
                      text-left
                    "
                  >Stock</th>
                  <th
                    className="
                      px-5 py-3
                      text-left
                    "
                  >Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr
                    key={p.id}
                    className="
                      hover:bg-white/[0.03]
                      border-b border-white/5
                    "
                  >
                    <td
                      className="
                        px-5 py-3
                        font-medium
                      "
                    >{p.name}</td>
                    <td
                      className="
                        px-5 py-3
                      "
                    >${p.price}</td>
                    <td
                      className="
                        px-5 py-3
                      "
                    >
                      <span className={p.stock < 20 ? "text-red-400" : "text-green-400"}>
                        {p.stock} units
                      </span>
                    </td>
                    <td
                      className="
                        flex
                        px-5 py-3
                        gap-2
                      "
                    >
                      <button
                        onClick={() => openEdit(p)}
                        className="px-2 py-1 text-xs bg-white/5 hover:bg-white/10 border border-white/10 rounded"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => deleteProduct(p.id)}
                        className="px-2 py-1 text-xs bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 rounded"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
                {products.length === 0 && (
                  <tr><td
                    colSpan={4}
                    className="
                      px-5 py-8
                      text-center text-white/30
                    "
                  >No products yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        {/* ── ORDERS ── */}
        {tab === "orders" && (
          <div
            className="
              overflow-hidden
              bg-white/5
              border border-white/10 rounded-2xl
            "
          >
            <div
              className="
                px-5 py-4
                border-b border-white/10
              "
            >
              <h2
                className="
                  font-semibold
                "
              >Orders</h2>
              <p
                className="
                  mt-0.5
                  text-xs text-white/30
                "
              >Click status to cycle it</p>
            </div>
            <table
              className="
                w-full
                text-sm
              "
            >
              <thead>
                <tr
                  className="
                    text-white/40 text-xs
                    border-b border-white/10
                  "
                >
                  <th
                    className="
                      px-5 py-3
                      text-left
                    "
                  >Customer</th>
                  <th
                    className="
                      px-5 py-3
                      text-left
                    "
                  >Items</th>
                  <th
                    className="
                      px-5 py-3
                      text-left
                    "
                  >Total</th>
                  <th
                    className="
                      px-5 py-3
                      text-left
                    "
                  >Status</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o) => (
                  <tr
                    key={o.id}
                    className="
                      hover:bg-white/[0.03]
                      border-b border-white/5
                    "
                  >
                    <td
                      className="
                        px-5 py-3
                        font-medium
                      "
                    >{o.customer}</td>
                    <td
                      className="
                        px-5 py-3
                        text-white/50
                      "
                    >{o.items}</td>
                    <td
                      className="
                        px-5 py-3
                      "
                    >${o.total}</td>
                    <td
                      className="
                        px-5 py-3
                      "
                    >
                      <button onClick={() => cycleStatus(o)}>
                        <Badge status={o.status} />
                      </button>
                    </td>
                  </tr>
                ))}
                {orders.length === 0 && (
                  <tr><td
                    colSpan={4}
                    className="
                      px-5 py-8
                      text-center text-white/30
                    "
                  >No orders yet</td></tr>
                )}
              </tbody>
            </table>
          </div>
        )}
      </main>

      {/* ── PRODUCT MODAL ── */}
      {showModal && (
        <Modal title={editProduct ? "Edit Product" : "Add Product"} onClose={() => setShowModal(false)}>
          <div
            className="
              space-y-4
            "
          >
            {[
              { label: "Product Name", key: "name", placeholder: "e.g. Wireless Headphones", type: "text" },
              { label: "Price ($)", key: "price", placeholder: "e.g. 99", type: "number" },
              { label: "Stock", key: "stock", placeholder: "e.g. 50", type: "number" },
            ].map(({ label, key, placeholder, type }) => (
              <div key={key}>
                <label
                  className="
                    block
                    mb-1.5
                    text-xs text-white/40
                  "
                >{label}</label>
                <input
                  type={type}
                  placeholder={placeholder}
                  value={form[key]}
                  onChange={(e) => setForm((f) => ({ ...f, [key]: e.target.value }))}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm outline-none focus:border-indigo-500 transition"
                />
              </div>
            ))}
            <button
              onClick={saveProduct}
              disabled={saving}
              className="
                w-full
                py-2.5
                text-sm font-semibold
                bg-indigo-500 hover:bg-indigo-600
                rounded-lg
                disabled:opacity-50 transition
              "
            >
              {saving ? "Saving..." : editProduct ? "Save Changes" : "Add Product"}
            </button>
          </div>
        </Modal>
      )}
    </div>
  );
}