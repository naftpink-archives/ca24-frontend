import {
    createBrowserRouter, createRoutesFromElements, Navigate, Route
} from "react-router-dom";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import RootLayout from "../layouts/RootLayout";
import AdminDashboardLayout from "../layouts/AdminDashboardLayout";
import AdminDashboardPage from "../pages/admin/AdminDashboardPage";
import ErrorNotFoundPage from "../pages/errors/ErrorNotFoundPage";
import UsersManagePage from "../pages/admin/UsersManagePage";


const appRouter = createBrowserRouter(
    createRoutesFromElements(
        <>
            <Route path="/" element={<RootLayout/>} errorElement={<ErrorNotFoundPage/>}>
                <Route index element={<HomePage/>}/>
                <Route path="login" element={document.cookie.length !== 0 ? (
                    <Navigate replace to="/"/>
                ) : (
                    <LoginPage/>
                )}/>
                <Route path="register" element={document.cookie.length !== 0 ? (
                    <Navigate replace to="/"/>
                ) : (
                    <RegisterPage/>
                )}/>
            </Route>
            <Route path="/admin/" element={<AdminDashboardLayout/>} errorElement={<ErrorNotFoundPage/>}>
                <Route index element={<AdminDashboardPage/>}/>
                <Route path="users" element={<UsersManagePage/>}/>
            </Route>
        </>
    )
);

export default appRouter;