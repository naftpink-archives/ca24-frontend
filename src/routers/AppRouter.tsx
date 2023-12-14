import {
    createBrowserRouter,
    createRoutesFromElements,
    Navigate,
    Route,
} from "react-router-dom";

import { lazy } from "react";

const HomePage = lazy(() => import("../pages/HomePage"));
const LoginPage = lazy(() => import("../pages/LoginPage"));
const LogoutPage = lazy(() => import("../pages/LogoutPage"));
const RegisterPage = lazy(() => import("../pages/RegisterPage"));
const RootLayout = lazy(() => import("../layouts/RootLayout"));
const UserDashboardLayout = lazy(
    () => import("../layouts/UserDashboardLayout"),
);
const UserDashboardPage = lazy(
    () => import("../pages/users/UserDashboardPage"),
);
const AdminDashboardLayout = lazy(
    () => import("../layouts/AdminDashboardLayout"),
);
const AdminDashboardPage = lazy(
    () => import("../pages/admin/AdminDashboardPage"),
);
const UsersManagePage = lazy(() => import("../pages/admin/UsersManagePage"));
const ErrorNotFoundPage = lazy(
    () => import("../pages/errors/ErrorNotFoundPage"),
);

const loggedIn = false;

//                 {/*element={<RootLayout /> */}

// @ts-ignore
const AppRouter = createBrowserRouter(
    createRoutesFromElements(
        <>
            <Route
                path="/"
                element={<RootLayout />}
                errorElement={<ErrorNotFoundPage />}
            >
                <Route index element={<HomePage />} />
                <Route
                    path="login"
                    element={
                        loggedIn ? <Navigate replace to="/" /> : <LoginPage />
                    }
                />
                <Route
                    path="register"
                    element={
                        loggedIn ? (
                            <Navigate replace to="/" />
                        ) : (
                            <RegisterPage />
                        )
                    }
                />
                <Route
                    path="logout"
                    element={
                        !localStorage.getItem("token") ? (
                            <Navigate replace to="/" />
                        ) : (
                            <LogoutPage />
                        )
                    }
                />
            </Route>
            <Route
                path="/admin/"
                element={<AdminDashboardLayout />}
                errorElement={<ErrorNotFoundPage />}
            >
                <Route index element={<AdminDashboardPage />} />
                <Route path="users" element={<UsersManagePage />} />
            </Route>
            <Route
                path="/dashboard/"
                element={<UserDashboardLayout />}
                errorElement={<ErrorNotFoundPage />}
            >
                <Route index element={<UserDashboardPage />} />
                <Route path="topup" element={<h1>Placeholder</h1>} />
            </Route>
        </>,
    ),
);

export default AppRouter;
