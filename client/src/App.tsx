import { Route, Routes, Navigate } from "react-router-dom";
import { Header } from "./components/Header";
import { LoginPage } from "./pages/LoginPage";
import { RegisterPage } from "./pages/RegisterPage";
import { DashboardPage } from "./pages/DashboardPage";
import { BookServicePage } from "./pages/BookServicePage";
import { MyBookingsPage } from "./pages/MyBookingsPage";
import { WorkerJobsPage } from "./pages/WorkerJobsPage";
import { CheckInPage } from "./pages/CheckInPage";
import { RestrictionsPage } from "./pages/RestrictionsPage";
import { PrivacyPage } from "./pages/PrivacyPage";
import { RequireAuth } from "./components/RequireAuth";
import { RequireRole } from "./components/RequireRole";
import { UserRole } from "./store/authStore";

function App() {
  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          path="/dashboard"
          element={
            <RequireAuth>
              <DashboardPage />
            </RequireAuth>
          }
        />

        <Route
          path="/book"
          element={
            <RequireAuth>
              <RequireRole role={"CLIENT" as UserRole}>
                <BookServicePage />
              </RequireRole>
            </RequireAuth>
          }
        />

        <Route
          path="/my-bookings"
          element={
            <RequireAuth>
              <RequireRole role={"CLIENT" as UserRole}>
                <MyBookingsPage />
              </RequireRole>
            </RequireAuth>
          }
        />

        <Route
          path="/jobs"
          element={
            <RequireAuth>
              <RequireRole role={"WORKER" as UserRole}>
                <WorkerJobsPage />
              </RequireRole>
            </RequireAuth>
          }
        />

        <Route
          path="/check-in"
          element={
            <RequireAuth>
              <CheckInPage />
            </RequireAuth>
          }
        />

        <Route
          path="/restrictions"
          element={
            <RequireAuth>
              <RestrictionsPage />
            </RequireAuth>
          }
        />

        <Route
          path="/privacy"
          element={
            <RequireAuth>
              <PrivacyPage />
            </RequireAuth>
          }
        />

        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </>
  );
}

export default App;
