import React, { useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { Provider, useDispatch, useSelector } from "react-redux";
import { store } from "./store/store";
import { fetchCurrentUser } from "./store/slices/authSlice";
import Header from "./components/Header";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import LoginScreen from "./pages/LoginScreen";
import HomeScreen from "./pages/HomeScreen";
import DetailScreen from "./pages/DetailScreen";
import ProjectCreateScreen from "./pages/ProjectCreateScreen";
import TaskCreateScreen from "./pages/TaskCreateScreen";
import UserListScreen from "./pages/UserListScreen";
import UserCreateScreen from "./pages/UserCreateScreen";

function AppContent() {
  const dispatch = useDispatch();
  const { user, token } = useSelector((state) => state.auth);

  useEffect(() => {
    if (token && !user) {
      dispatch(fetchCurrentUser());
    }
  }, [dispatch, token, user]);

  return (
    <Router>
      <div className="d-flex flex-column min-vh-100">
        <Header />
        <main className="flex-grow-1">
          <Routes>
            <Route path="/login" element={<LoginScreen />} />
            <Route
              path="/"
              element={
                <ProtectedRoute>
                  <HomeScreen />
                </ProtectedRoute>
              }
            />
            <Route
              path="/project/:id"
              element={
                <ProtectedRoute>
                  <DetailScreen />
                </ProtectedRoute>
              }
            />
            <Route
              path="/project/create"
              element={
                <ProtectedRoute requiredRole="ADMIN">
                  <ProjectCreateScreen />
                </ProtectedRoute>
              }
            />
            <Route
              path="/project/:id/task/create"
              element={
                <ProtectedRoute requiredRole={["ADMIN", "MANAGER"]}>
                  <TaskCreateScreen />
                </ProtectedRoute>
              }
            />
            <Route
              path="/users"
              element={
                <ProtectedRoute requiredRole="ADMIN">
                  <UserListScreen />
                </ProtectedRoute>
              }
            />
            <Route
              path="/user/create"
              element={
                <ProtectedRoute requiredRole="ADMIN">
                  <UserCreateScreen />
                </ProtectedRoute>
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

function App() {
  return (
    <Provider store={store}>
      <AppContent />
    </Provider>
  );
}

export default App;
