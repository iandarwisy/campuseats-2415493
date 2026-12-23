# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1

- Tool(s): ChatGPT
- What I asked for: Help me understanding React components and how to setup campuseat project
- What I kept, changed or rejected, and why:i used the explainationis and component examples to build the week 1 interface by following the lab instruction
- One thing the AI got wrong and how I fixed it: double check the lab instructions again whether the explaination match with the step that i been working on

## Week 2

- Tool(s): ChatGPT
- What I asked for: explain about props, rendering lists with .map()
- What I kept, changed or rejected, and why: used the example given to understand how data is passed through props and how useState update the selected vendor and cart. i changed the vendor name, menu items and prices
- One thing the AI got wrong and how I fixed it: -

## Week 3

- Tool(s): Gemini
- What I asked for: converting JavaScript data structures into JSON format, fetching the JSON file using useEffect and fixing a cart error
- What I kept, changed or rejected, and why: i kept the state function structure in App.jsx(for cart management and favourites filtering) because it was effective
- One thing the AI got wrong and how I fixed it: there was a minor syntax error when combining classmates' JSON data, which i identified and fixed so the API could be read properly

## Week 4

- Tool(s): ChatGPT
- What I asked for: how to implement custom hooks, React Context, React Router, favourite item feature and troubleshooting navigation issues
- What I kept, changed or rejected, and why: i used the explaination and code suggestion to implement shared state management using CartProvider, organize the application into separate pages. i corrected the vendor navigation path to match the route configuration in app.jsx
- One thing the AI got wrong and how I fixed it: vendor navigation path initially used /vendors instead of /vendor and i corrected the link in VendorCard.jsx

## Week 5

- Tool(s): Deepseek
- What I asked for: guide step by step to implement firebase authentication into my existing project, including configuration, login and register pages, protected routes
- What I kept, changed or rejected, and why: i kept all the guidance and code suggestion since it help me to understand well. i changed the favourited implementation to use firebase uid to make sure each users has their own favourite
- One thing the AI got wrong and how I fixed it: i adjusted the login link stylng to match with the campuseats theme

## Week 6

- Tool(s): Deepseek and gemini
- What I asked for: guidance on resolving registration errors, setting up Cloud Firestore, implementing services layer with realtime onSnapshot listeners, handling order batch writes and status updates and implementing personal feature
- What I kept, changed or rejected, and why: kept all Firestore batch writes, realtime listeners and cleanup functions. i also added custom sorting in subscribeToVendors to keep Ian Cafe at the top of the homepage. synchronized favourites using Firestore arrayUnion / arrayRemove under favourites/{uid}.
- One thing the AI got wrong and how I fixed it: Firestore query default sorting placed Ian Cafe at the bottom and i fixed by adding client side priority sorting in subscribeToVendors

## Week 7

- Tool(s): Deepseek
- What I asked for: help me to understand by explaining step by step in details
- What I kept, changed or rejected, and why: kept the 'useSubscription' hook, 'RoleRoute', 'BecomeVendorPage', 'AdminPage', 'DashboardPage', 'VendorOrders', 'MenuManager', 'firestore.rules' and kept the custom Ian Cafe priority sorting inside 'subscribeToVendors' alongside 'where("approved", "==", true)'
- One thing the AI got wrong and how I fixed it: none

## Week 8

- Tool(s): Gemini
- What I asked for: Step by step guidance to optimize React re-renders and lazy loading, configure Vitest and React Testing Library with unit/component tests including Digit 3 Favourite items, deploy to Firebase Hosting and prepare M2 documentation
- What I kept, changed or rejected, and why: kept 'React.lazy' and 'Suspense' for 'DashboardPage', 'AdminPage' and 'SeedPage', extracted 'validateCheckout' into 'src/validation.js' and 'toggleFavouriteId' into 'src/features.js' and moved 'useCart'/'useAuth' from 'MenuItemCard' up into 'MenuList' so 'memo(MenuItemCard)' prevented card re-renders in React DevTools Profiler. also adapted 'ProtectedRoute.test.jsx' to wrap '<p>Orders page</p>' as 'children' to match my Week 7 'ProtectedRoute.jsx'
- One thing the AI got wrong and how I fixed it: calling 'setFavourites([])' synchronously inside 'useEffect' in 'CartProvider.jsx' triggered an ESLint 'react-hooks/set-state-in-effect' error and i fixed it by storing '{ uid, items }' state and deriving 'favourites' with 'useMemo' instead

## Week 9

- Tool(s): deepseek
- What I asked for: help me to implement icons 'manifest.webmanifest', 'index.html' app shell, responsive mobile header CSS, hand-written service worker 'public/sw.js' with 'registerSW.js', 'useInstallPrompt' hook and install button, 'firebase.json' 'no-cache' header for 'sw.js' and Digit 3 Favourite items manifest shortcut.
- What I kept, changed or rejected, and why: keet all lab 9 part B files ('public/sw.js', 'src/registerSW.js', 'src/hooks/useInstallPrompt.js', 'public/manifest.webmanifest' with the '"My favourites"' shortcut, and 'firebase.json' 'Cache-Control: no-cache' header).
- One thing the AI got wrong and how I fixed it: none

## Week 10

- Tool(s): chatgpt
- What I asked for: how to implement and change from the hand-written service worker to Workbox via 'vite-plugin-pwa' ('vite.config.js' manifest, precaching including lazy chunks, 'navigateFallback', '/\_\_/' denylist, 'menu-images' CacheFirst runtime caching)
- What I kept, changed or rejected, and why: keet 'VitePWA' with 'registerType: 'prompt'', the 'menu-images' CacheFirst rule with 30-day expiration and 'statuses: [0, 200]', 'ReloadPrompt.jsx', and preserved the Week 9 '"My favourites"' manifest shortcut inside 'vite.config.js'
- One thing the AI got wrong and how I fixed it: adjusted 'ReloadPrompt' import path to '../components/ReloadPrompt.jsx' because 'Layout.jsx' lives in 'src/pages/' rather than 'src/components/', and added '.reload-prompt .btn' and '.btn-outline' styles in 'src/index.css' so the prompt buttons fit inline instead of spanning 100% width

## Week 11

- Tool(s): chatgpt
- What I asked for: explain to me how to make service worker and Firestore's local cache works together and how to implement this inside my campuseats project
- What I kept, changed or rejected, and why: use the explaination and examples given to implement it in my campuseats
- One thing the AI got wrong and how I fixed it: ensured 'toggleFavourite' does not 'await' 'setDoc' and uses 'includeMetadataChanges: true' in 'subscribeToFavourites' so the heart flips immediately offline and clears '"waiting to sync"' once Firestore confirms the write
