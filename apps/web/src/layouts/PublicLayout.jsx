import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";

const PublicLayout = () => {
  const navigate = useNavigate();

  // TODO: ganti dengan sumber user asli (AuthContext / store), mis:
  // const { user } = useAuth();
  const [user] = useState(null);

  const [cart, setCart] = useState([]);
  const [authMode, setAuthMode] = useState("login");
  const [authOpen, setAuthOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);

  const handleAuth = (mode) => {
    setAuthMode(mode);
    setAuthOpen(false);
    navigate(mode === "register" ? "/register" : "/login");
  };

  const addToCart = (item) => {
    setCart((prev) => {
      const key = `${item.type}-${item.id}`;
      const exists = prev.find((c) => c.key === key);
      if (exists) {
        return prev.map((c) => (c.key === key ? { ...c, qty: c.qty + 1 } : c));
      }
      return [...prev, { ...item, key, qty: 1 }];
    });
    setCartOpen(true);
  };

  return (
    <div className="relative min-h-screen bg-white">
      <Navbar
        user={user}
        cartCount={cart.reduce((sum, c) => sum + c.qty, 0)}
        onCart={() => setCartOpen(true)}
        onAuth={handleAuth}
        onAdmin={() => navigate("/admin")}
        onHistory={() => navigate("/riwayat")}
        onOrders={() => navigate("/pesanan-saya")}
        onCategory={(slug) => setActiveCategory(slug)}
      />

      <main>
        <Outlet
          context={{
            user,
            cart,
            activeCategory,
            authMode,
            authOpen,
            cartOpen,
            setAuthOpen,
            setCartOpen,
            handleAuth,
            addToCart,
          }}
        />
      </main>

      {/* Pasang modal login & drawer keranjang di sini, contoh:
      <AuthModal open={authOpen} mode={authMode} onClose={() => setAuthOpen(false)} />
      <CartDrawer open={cartOpen} items={cart} onClose={() => setCartOpen(false)} />
      */}
    </div>
  );
};

export default PublicLayout;