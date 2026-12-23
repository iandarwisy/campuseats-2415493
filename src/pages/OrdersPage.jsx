import { useMyOrders } from "../hooks/useMyOrders.js";
import OrderStatus from "../components/OrderStatus.jsx";
import OrderActions from "../components/OrderActions.jsx";
import { Loading, ErrorMessage } from "../components/Status.jsx";

function OrdersPage() {
  const { orders, loading, error, fromCache } = useMyOrders();

  if (loading) return <Loading />;
  if (error)
    return (
      <ErrorMessage message={error} onRetry={() => window.location.reload()} />
    );

  return (
    <section>
      <h2 className="section-title">My Orders</h2>
      {fromCache && (
        <p className="cache-note">Saved copy from your last connection.</p>
      )}
      {orders.length === 0 ? (
        <p className="muted">No orders yet.</p>
      ) : (
        <ul className="order-list" style={{ listStyle: "none", padding: 0 }}>
          {orders.map((order) => (
            <li
              key={order.id}
              className="card"
              style={{ marginBottom: "1rem" }}
            >
              <p className="cart-name">
                <strong>{order.vendorName}</strong> · pickup {order.pickupTime}
              </p>
              <p className="muted">
                {order.items.map((i) => `${i.qty}× ${i.name}`).join(", ")}
              </p>
              <p className="muted">
                Placed{" "}
                {order.createdAt
                  ? order.createdAt.toDate().toLocaleString("en-MY")
                  : "just now"}
              </p>
              <p className="price">RM {order.total.toFixed(2)}</p>
              <OrderStatus status={order.status} />
              {order.pending && (
                <p className="pending-note">
                  Waiting to send: it will go automatically when you are online.
                </p>
              )}
              {order.status === "Received" && <OrderActions order={order} />}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default OrdersPage;
