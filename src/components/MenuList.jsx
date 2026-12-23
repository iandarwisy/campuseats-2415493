import MenuItemCard from "./MenuItemCard.jsx";
import { useCart } from "../hooks/useCart.js";
import { useAuth } from "../hooks/useAuth.js";

function MenuList({ items }) {
  const {
    addToCart,
    favourites = [],
    favouritesPending = false,
    pendingFavIds = [],
    toggleFavourite,
  } = useCart() || {};
  const { user } = useAuth();

  if (!items || items.length === 0) {
    return <p className="muted">No menu items found.</p>;
  }

  return (
    <div className="grid">
      {items.map((item) => {
        const isFav = favourites.includes(item.id);
        const isFavPending =
          favouritesPending &&
          (pendingFavIds.length > 0 ? pendingFavIds.includes(item.id) : isFav);

        return (
          <MenuItemCard
            key={item.id}
            item={item}
            onAdd={addToCart}
            isFavourite={isFav}
            isFavPending={isFavPending}
            onToggleFavourite={toggleFavourite}
            isSignedIn={Boolean(user)}
          />
        );
      })}
    </div>
  );
}

export default MenuList;
