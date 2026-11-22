import { useEffect, useState } from "react";
import { Link } from "react-router";
import { collectionGroup, onSnapshot } from "firebase/firestore";
import { db } from "../firebase.js";
import { useAuth } from "../hooks/useAuth.js";
import { useCart } from "../hooks/useCart.js";
import MenuList from "../components/MenuList.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";

function FavouritesPage() {
  const { user } = useAuth();
  const { favourites } = useCart();
  const [allItems, setAllItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Digit 3: Listen live to all menu items across all vendors
    const unsubscribe = onSnapshot(
      collectionGroup(db, "menu"),
      (snapshot) => {
        const items = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));
        setAllItems(items);
        setLoading(false);
      },
      (err) => {
        setError(err.message);
        setLoading(false);
      },
    );

    return unsubscribe;
  }, []);

  if (!user) {
    return (
      <section>
        <h2 className="section-title">Your Favourite Items ❤️</h2>
        <p className="muted">
          Please <Link to="/login">log in</Link> to view and save your favourite
          items.
        </p>
      </section>
    );
  }

  if (loading) return <Loading />;
  if (error)
    return (
      <ErrorMessage
        message={error}
        onRetry={() => window.location.reload()}
      />
    );

  const favItems = allItems.filter((item) => favourites.includes(item.id));

  return (
    <section>
      <h2 className="section-title">Your Favourite Items ❤️</h2>

      {favItems.length === 0 ? (
        <p className="muted">
          You haven't added any favourite items yet. Click the heart icon on any
          menu item!
        </p>
      ) : (
        <MenuList items={favItems} />
      )}
    </section>
  );
}

export default FavouritesPage;
