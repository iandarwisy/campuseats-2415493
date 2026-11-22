# Week 2 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between props and state?

- props are data or functions passed from parent to a child. state stores information that can change while the app is running such as cart items

2. Why do we use .map() and key when displaying list?

- .map() create component for each item in array. key will helps React to identify each item, so i use unique ID instead of array index

3. How does the cart badge update?

- when i click add to cart, the handleAddToCart function updates the cart state using setCart. header will receives cart.length through props and displays the updated count

4. What did i learn from this lab?

- i learned how to seperate data from UI components, pass using props, display lists dynamically and use state to respond to user clicks

# Week 6 reflection

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page.Name the functions in your own code that run, and say why you never call setOrders yourself.

- when the user clicks "Place order", the handleSubmit event handler in CheckoutForm.jsx validates the inputs and invokes onPlaceOrder(values). this triggers handlePlaceOrder in CartPage.jsx, which calls placeOrders(user, cart, details) from src/services/orders.js. inside placeOrders, items are grouped by vendor and written in a batch to the orders Firestore collection using writeBatch along with studentUid, vendorName, items, status: 'Received' and serverTimestamp(). once the batch commit completes, clearCart() resets the local cart and the app navigates to /orders. on OrdersPage.jsx, the useMyOrders hook is active, running subscribeToMyOrders which maintains an onSnapshot listener filtered by where('studentUid', '==', uid). as soon as Firestore records the new order, onSnapshot triggers automatically and passes the updated list to setOrders. we never call setOrders manually because Firestore's realtime listener updates the component state reactively

2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?

- orders is modeled as a top level collection so that both students and vendors can query orders independently and efficiently without nested subcollection traversals (for example, querying by studentUid for students or by vendorId for vendors). furthermore, each order document copies the snapshot of vendorName, item names and prices at the moment of checkout rather than storing references or IDs alone. this denormalization is essential for point of sale and e-commerce records because vendors may subsequently update prices, edit food descriptions or delete menu items. storing explicit copies ensures the historical order details, receipts and totals remain permanent and accurate regardless of future menu changes

3.  Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

- for my personal feature (Digit 3: Favourite items), the data is stored in the Firestore document path favourites/{uid}, where {uid} is the authenticated user's unique ID. the document contains an array field called itemIds which stores the IDs of all favorited menu items. the line of code in src/services/favourites.js that reads the data live using onSnapshot is:

```javascript
export function subscribeToFavourites(uid, onData, onError) {
  return onSnapshot(
    doc(db, "favourites", uid),
    (snap) => {
      onData(snap.exists() ? snap.data().itemIds || [] : []);
    },
    onError,
  );
}
```

this is subscribed to in CartProvider.jsx through a useEffect hook, enabling the favorite hearts to synchronize in real time across different browsers and tabs

Bug encountered & fix (Section 4.3 prep)

1. **API Key placeholder**: registration initially failed with "Something went wrong. Please try again." because .env.local still had YOUR_ACTUAL_API_KEY. fixed by replacing it with the actual API key from firebaseSDK.txt, restarting the Vite server and updating authErrors.js with clearer error messaging

2. **Vendor sorting**: "Ian Cafe" initially appeared at the end of the homepage list because Firestore orders documents all the vendors by document ID. fixed by applying custom sorting in subscribeToVendors to ensure my own cafe always appears first
