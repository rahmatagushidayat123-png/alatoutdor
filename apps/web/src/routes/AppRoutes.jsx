import { Navigate, Route, Routes } from "react-router-dom";

import PublicLayout from "../layouts/PublicLayout";
import PublicRoute from "./PublicRoute";

const AppRoutes = () => {
  return (
    <Routes>

      <Route path="/*" element={<PublicLayout />}>
        <Route path="*" element={<PublicRoute />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
