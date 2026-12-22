import { NavLink } from "react-router";
import { useCart } from "../hooks/useCart.js";
import { useAuth } from "../hooks/useAuth.js";
import { useInstallPrompt } from "../hooks/useInstallPrompt.js";

function Header() {
  const { count } = useCart();
  const { user, role, logout } = useAuth();
  const { canInstall, install } = useInstallPrompt();

  async function handleLogout() {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    }
  }

  return (
    <header className="header">
      <h1 className="logo">CampusEats</h1>

      <nav className="nav">
        {canInstall && (
          <button type="button" className="link install-btn" onClick={install}>
            Install app
          </button>
        )}

        <NavLink to="/" end>
          Vendors
        </NavLink>

        {role === "vendor" && <NavLink to="/dashboard">Dashboard</NavLink>}
        {role === "admin" && <NavLink to="/admin">Admin</NavLink>}
        {role === "student" && <NavLink to="/become-vendor">Sell food</NavLink>}

        <NavLink to="/favourites">Favourites</NavLink>

        <NavLink to="/orders">Orders</NavLink>

        <NavLink to="/cart" className="cart">
          Cart <span className="badge">{count}</span>
        </NavLink>

        {user ? (
          <>
            <span className="user-info">
              {user.displayName || user.email}
              {role ? ` (${role})` : ""}
            </span>

            <button onClick={handleLogout} className="btn">
              Logout
            </button>
          </>
        ) : (
          <NavLink to="/login">Login</NavLink>
        )}
      </nav>
    </header>
  );
}

export default Header;
