import { ErrorBoundary } from "react-error-boundary";
import { Provider } from "react-redux";
import { store } from "./config/redux/store";
import { Toaster } from "react-hot-toast";
import { Route, BrowserRouter as Router, Routes } from "react-router-dom";
import Homepage from "./pages/Homepage";

const Fallback = ({ error }: any) => (
  <div>
    <h2>Something went wrong:</h2>
    <pre>{error.message}</pre>
  </div>
);

export default function App() {
  return (
    <ErrorBoundary FallbackComponent={Fallback}>
      <Provider store={store}>
        <Toaster
          position="top-center"
          reverseOrder={false}
          toastOptions={{ duration: 7500 }}
        />
        <Router>
          <Routes>
            <Route path="/" element={<Homepage />} />
          </Routes>
        </Router>
      </Provider>
    </ErrorBoundary>
  );
}
