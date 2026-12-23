import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  serverTimestamp,
  writeBatch,
  updateDoc,
  deleteDoc,
} from "firebase/firestore";
import { db } from "../firebase.js";

export const STATUSES = ["Received", "Preparing", "Ready", "Collected"];

// One order per vendor in the cart, all in a single batch.
// Return the promise without awaiting so offline callers don't block until reconnect.
export function placeOrders(user, cart, details) {
  const byVendor = new Map();
  for (const line of cart) {
    const lines = byVendor.get(line.item.vendorId) ?? [];
    byVendor.set(line.item.vendorId, [...lines, line]);
  }
  const batch = writeBatch(db);
  for (const [vendorId, lines] of byVendor) {
    const ref = doc(collection(db, "orders")); // new document, auto id
    batch.set(ref, {
      studentUid: user.uid,
      studentName: details.name,
      mahallah: details.mahallah,
      pickupTime: details.pickupTime,
      vendorId,
      vendorName: lines[0].item.vendorName,
      vendorOwnerUid: lines[0].item.vendorOwnerUid ?? null,
      items: lines.map(({ item, qty }) => ({
        itemId: item.id,
        name: item.name,
        price: item.price,
        qty,
      })),
      total: lines.reduce((sum, { item, qty }) => sum + item.price * qty, 0),
      status: "Received",
      createdAt: serverTimestamp(),
    });
  }
  return batch.commit();
}

function newestFirst(orders) {
  // newest first; sorted here because where() + orderBy() on another field needs an index
  return orders.sort(
    (a, b) =>
      (b.createdAt?.toMillis?.() ?? Date.now()) -
      (a.createdAt?.toMillis?.() ?? Date.now()),
  );
}

// Listen to metadata too, so "waiting to send" disappears by itself when the
// queued write reaches the server. fromCache = this copy is from the last visit.
function subscribeWhere(field, value, onData, onError) {
  const q = query(collection(db, "orders"), where(field, "==", value));
  return onSnapshot(
    q,
    { includeMetadataChanges: true },
    (s) =>
      onData(
        newestFirst(
          s.docs.map((d) => ({
            id: d.id,
            ...d.data(),
            pending: d.metadata.hasPendingWrites,
          })),
        ),
        s.metadata.fromCache,
      ),
    onError,
  );
}

export const subscribeToMyOrders = (uid, onData, onError) =>
  subscribeWhere("studentUid", uid, onData, onError);

export const subscribeToVendorOrders = (ownerUid, onData, onError) =>
  subscribeWhere("vendorOwnerUid", ownerUid, onData, onError);

// Update: change ONE field. The other fields of the order stay as they are.
export function changePickupTime(orderId, pickupTime) {
  return updateDoc(doc(db, "orders", orderId), { pickupTime });
}

// Delete: remove the whole document.
export function cancelOrder(orderId) {
  return deleteDoc(doc(db, "orders", orderId));
}

export const updateOrderStatus = (orderId, status) =>
  updateDoc(doc(db, "orders", orderId), { status });
