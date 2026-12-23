import {
  doc,
  onSnapshot,
  setDoc,
  arrayUnion,
  arrayRemove,
} from "firebase/firestore";
import { db } from "../firebase.js";

// Personal feature (Digit 3): Favourites stored in favourites/{uid}
export function subscribeToFavourites(uid, onData, onError) {
  return onSnapshot(
    doc(db, "favourites", uid),
    { includeMetadataChanges: true },
    (snap) => {
      const itemIds = snap.exists() ? snap.data().itemIds || [] : [];
      onData(itemIds, snap.metadata.hasPendingWrites);
    },
    onError,
  );
}

export function addFavourite(uid, itemId) {
  return setDoc(
    doc(db, "favourites", uid),
    { itemIds: arrayUnion(itemId) },
    { merge: true },
  );
}

export function removeFavourite(uid, itemId) {
  return setDoc(
    doc(db, "favourites", uid),
    { itemIds: arrayRemove(itemId) },
    { merge: true },
  );
}
