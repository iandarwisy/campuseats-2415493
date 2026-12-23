import { useVendors } from "../hooks/useVendors.js";
import { useOnlineStatus } from "../hooks/useOnlineStatus.js";
import VendorCard from "../components/VendorCard.jsx";

function HomePage() {
  const online = useOnlineStatus();
  const { vendors, loading, error, reload } = useVendors();

  if (loading) {
    return <p className="muted">Loading vendors...</p>;
  }

  // Offline on the very first visit: nothing is cached yet
  if (!online && vendors.length === 0) {
    return <p className="muted">Connect once to download the menus.</p>;
  }

  if (error) {
    return (
      <div>
        <p className="muted">Error: {error}</p>
        <button className="btn" onClick={reload}>
          Try again
        </button>
      </div>
    );
  }

  return (
    <section>
      <h2 className="section-title">Today's vendors</h2>

      <div className="grid">
        {vendors.map((vendor) => (
          <VendorCard key={vendor.id} vendor={vendor} />
        ))}
      </div>
    </section>
  );
}

export default HomePage;
