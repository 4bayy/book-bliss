import { configureStore } from "@reduxjs/toolkit";

import { treatmentApi } from "../services/treatment";
import { setupListeners } from "@reduxjs/toolkit/query/react";

export const store = configureStore({
    reducer: {
        [treatmentApi.reducerPath]: treatmentApi.reducer,   
    },
    // Adding the api middleware enables caching, invalidation, polling,
  // and other useful features of `rtk-query`.
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware().concat(treatmentApi.middleware),
}); 


// optional, but required for refetchOnFocus/refetchOnReconnect behaviors
// see `setupListeners` docs - takes an optional callback as the 2nd arg for customization
setupListeners(store.dispatch)