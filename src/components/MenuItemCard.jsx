import { memo } from "react";
import { Link } from "react-router";

function MenuItemCard({
  item,
  onAdd,
  isFavourite = false,
  onToggleFavourite,
  isSignedIn = false,
}) {
  return (
    <article className="card menu-card">
      {item.photoUrl ? (
        <img className="photo" src={item.photoUrl} alt={item.name} />
      ) : (
        <div className="thumb" aria-hidden="true">
          {item.name.charAt(0)}
        </div>
      )}

      <p className="tag">{item.category}</p>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h3>{item.name}</h3>

        {onToggleFavourite &&
          (isSignedIn ? (
            <button
              type="button"
              onClick={() => onToggleFavourite(item.id)}
              style={{
                background: "none",
                border: "none",
                cursor: "pointer",
                fontSize: "1.2rem",
              }}
              title={
                isFavourite ? "Remove from favourites" : "Add to favourites"
              }
            >
              {isFavourite ? "❤️" : "🤍"}
            </button>
          ) : (
            <Link to="/login">Log in to save favourites</Link>
          ))}
      </div>

      <p className="muted">{item.description}</p>

      <p className="price">RM {item.price.toFixed(2)}</p>

      <button
        className="btn"
        disabled={!item.available}
        onClick={() => onAdd && onAdd(item)}
      >
        {item.available ? "Add to cart" : "Sold out"}
      </button>
    </article>
  );
}

export default memo(MenuItemCard);
