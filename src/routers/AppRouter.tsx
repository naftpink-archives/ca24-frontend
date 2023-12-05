import {
    createBrowserRouter, createRoutesFromElements, Navigate, Route
} from "react-router-dom";
import HomePage from "../pages/HomePage";
import LoginPage from "../pages/LoginPage";
import RegisterPage from "../pages/RegisterPage";
import RootLayout from "../layouts/RootLayout";


const appRouter = createBrowserRouter(
    createRoutesFromElements(
        <Route path="/" element={<RootLayout/>}>
            <Route index element={<HomePage/>}/>
            <Route path="login" element={
                document.cookie.length !== 0 ? (
                    <Navigate replace to="/" />
                ) : (
                    <LoginPage/>
                )
            }/>
            <Route path="register" element={
                document.cookie.length !== 0 ? (
                    <Navigate replace to="/" />
                ) : (
                    <RegisterPage/>
                )
            }/>
        </Route>
    )
);

export default appRouter;