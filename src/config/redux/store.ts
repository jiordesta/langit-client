import {
  configureStore,
  combineReducers,
  type UnknownAction,
} from "@reduxjs/toolkit";
import { middleWare } from "./middleWare.ts";
import config from "./reducers/config";
import auth, { reset } from "./reducers/auth";

const appReducer = combineReducers({
  auth,
  config,
});

const rootReducer = (
  state: ReturnType<typeof appReducer> | undefined,
  action: UnknownAction,
) => {
  if (action.type === reset.type) {
    console.log("got reset");
    state = undefined;
  }
  return appReducer(state, action);
};

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(middleWare),
});

export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
