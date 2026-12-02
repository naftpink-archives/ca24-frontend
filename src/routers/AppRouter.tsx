import {
    Navigate,
    Route,
    BrowserRouter as Router,
    Routes,
} from "react-router-dom";

import React, { lazy, Suspense } from "react";
import { useUser } from "../contexts/UserContext";
import ErrorPermissionDeniedPage from "../pages/errors/ErrorPermissionDeniedPage";
import Spinner from "../utils/Spinner";
import ErrorServiceNotAvailablePage from "../pages/errors/ErrorServiceNotAvailablePage";

const RoulettePage = lazy(() => import("../pages/games/RoulettePage"));
const HashDicePage = lazy(() => import("../pages/games/HashDicePage"));
const HomePage = lazy(() => import("../pages/HomePage"));
const LoginPage = lazy(() => import("../pages/LoginPage"));
const LogoutPage = lazy(() => import("../pages/LogoutPage"));
const RegisterPage = lazy(() => import("../pages/RegisterPage"));
const TopUpPage = lazy(() => import("../pages/users/TopUpPage"));
const UpdateInfoPage = lazy(() => import("../pages/users/UpdateInfoPage"));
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

const AppRouter: React.FC = () => {
    const { user, status } = useUser();
    if (status === "loading") return <Spinner />;
    return (
        <>
            <Router>
                <Suspense fallback={<Spinner />}>
                    <Routes>
                        <Route
                            path="/"
                            element={<RootLayout />}
                            errorElement={<ErrorNotFoundPage />}
                        >
                            <Route index element={<HomePage />} />
                            <Route
                                path="login"
                                element={
                                    user ? (
                                        <Navigate
                                            replace
                                            to={
                                                user.admin
                                                    ? "/admin"
                                                    : "/dashboard"
                                            }
                                        />
                                    ) : (
                                        <LoginPage />
                                    )
                                }
                            />
                            <Route
                                path="register"
                                element={
                                    user ? (
                                        <Navigate
                                            replace
                                            to={
                                                user.admin
                                                    ? "/admin"
                                                    : "/dashboard"
                                            }
                                        />
                                    ) : (
                                        <RegisterPage />
                                    )
                                }
                            />
                            <Route
                                path="logout"
                                element={
                                    !user ? (
                                        <Navigate replace to="/" />
                                    ) : (
                                        <LogoutPage />
                                    )
                                }
                            />
                            <Route
                                path="*"
                                element={<Navigate replace to="/errors/404" />}
                            />
                        </Route>
                        <Route
                            path="/games/"
                            element={
                                user ? (
                                    <RootLayout />
                                ) : (
                                    <Navigate
                                        replace
                                        to="/errors/access_denied"
                                    />
                                )
                            }
                        >
                            <Route path="roulette" element={<RoulettePage />} />
                            <Route
                                path="hash_dice"
                                element={<HashDicePage />}
                            />
                        </Route>
                        <Route path="/errors/" element={<RootLayout />}>
                            <Route path="404" element={<ErrorNotFoundPage />} />
                            <Route
                                path="access_denied"
                                element={<ErrorPermissionDeniedPage />}
                            />
                            <Route
                                path="service_not_available"
                                element={<ErrorServiceNotAvailablePage />}
                            />
                        </Route>
                        <Route
                            path="/admin/"
                            element={
                                !user?.admin ? (
                                    <Navigate
                                        replace
                                        to="/errors/access_denied"
                                    />
                                ) : (
                                    <AdminDashboardLayout />
                                )
                            }
                            errorElement={<ErrorNotFoundPage />}
                        >
                            <Route index element={<AdminDashboardPage />} />
                            <Route path="users" element={<UsersManagePage />} />
                            <Route
                                path="*"
                                element={<Navigate replace to="/errors/404" />}
                            />
                        </Route>
                        <Route
                            path="/dashboard/"
                            element={
                                !user ? (
                                    <Navigate
                                        replace
                                        to="/errors/access_denied"
                                    />
                                ) : (
                                    <UserDashboardLayout />
                                )
                            }
                            errorElement={<ErrorNotFoundPage />}
                        >
                            <Route index element={<UserDashboardPage />} />
                            <Route path="topup" element={<TopUpPage />} />
                            <Route
                                path="update_info"
                                element={<UpdateInfoPage />}
                            />
                            <Route
                                path="*"
                                element={<Navigate replace to="/errors/404" />}
                            />
                        </Route>
                    </Routes>
                </Suspense>
            </Router>
        </>
    );
};

export default AppRouter;
