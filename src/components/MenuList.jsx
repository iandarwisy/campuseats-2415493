import MenuItemCard from "./MenuItemCard.jsx";
import { useCart } from "../hooks/useCart.js";
import { useAuth } from "../hooks/useAuth.js";

function MenuList({ items }) {
  const { addToCart, favourites = [], toggleFavourite } = useCart() || {};
  const { user } = useAuth();

  if (!items || items.length === 0) {
    return <p className="muted">No menu items found.</p>;
  }

  return (
    <div className="grid">
      {items.map((item) => (
        <MenuItemCard
          key={item.id}
          item={item}
          onAdd={addToCart}
          isFavourite={favourites.includes(item.id)}
          onToggleFavourite={toggleFavourite}
          isSignedIn={Boolean(user)}
        />
      ))}
    </div>
  );
}

export default MenuList;
