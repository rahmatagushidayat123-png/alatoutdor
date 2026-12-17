import { Route, Routes } from "react-router-dom";

import AdminLayout from "../layouts/AdminLayout";
import AdminRoute from "./AdminRoute";

import PublicLayout from "../layouts/PublicLayout";
import PublicRoute from "./PublicRoute";

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/admin/*" element={<AdminLayout />}>
        <Route path="*" element={<AdminRoute />} />
      </Route>
      
      <Route path="/*" element={<PublicLayout />}>
        <Route path="*" element={<PublicRoute />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
