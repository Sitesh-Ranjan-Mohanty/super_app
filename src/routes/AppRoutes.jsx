import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";

import Register from "../pages/Register";
import Categories from "../pages/Categories";
import Dashboard from "../pages/Dashboard";
import Movies from "../pages/Movies";
import { useStore } from "../store/useStore";

const RequireUser = ({ children }) => {
  const user = useStore((state) => state.user);
  return user?.email ? children : <Navigate to="/" replace />;
};

const RequireCategories = ({ children }) => {
  const categories = useStore((state) => state.categories);
  return categories.length >= 3 ? children : <Navigate to="/categories" replace />;
};

const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Register />} />
        <Route
          path="/categories"
          element={
            <RequireUser>
              <Categories />
            </RequireUser>
          }
        />
        <Route
          path="/dashboard"
          element={
            <RequireUser>
              <RequireCategories>
                <Dashboard />
              </RequireCategories>
            </RequireUser>
          }
        />
        <Route
          path="/movies"
          element={
            <RequireUser>
              <RequireCategories>
                <Movies />
              </RequireCategories>
            </RequireUser>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default AppRoutes;
