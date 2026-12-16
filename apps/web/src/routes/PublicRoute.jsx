import { Routes, Route, Navigate } from 'react-router-dom';
import HomePage from "../pages/HomePage"

const PublicRoute = () => {
  return (
    <Routes>
        <Route index element={<HomePage/>} />
        <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default PublicRoute
