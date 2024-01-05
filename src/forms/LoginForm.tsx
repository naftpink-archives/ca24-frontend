import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import constance_variables from "../utils/constance_variables";
import { useUser } from "../contexts/UserContext";
import { useNavigate } from "react-router-dom";
import SubmitButtonComponent from "../components/SubmitButtonComponent";
import FormInputComponent from "../components/FormInputComponent";

const timeout: number = constance_variables.timeout;
const LoginForm: React.FC = () => {
    const [t] = useTranslation();
    const navigate = useNavigate();
    const { user, setUser } = useUser();
    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: value,
        }));
    };

    const fetchUserData = async () => {
        try {
            const token = localStorage.getItem("token");
            if (!token) {
                return;
            }
            console.log(token);
            const response = await fetch(
                `${process.env.PUBLIC_API_URL}/get_info/`,
                {
                    method: "GET",
                    headers: {
                        Authorization: token,
                    },
                },
            );
            if (!response.ok) {
                console.error("Error fetching user data");
                return;
            }
            const userData = await response.json();
            console.log(userData);
            setUser(userData);
            localStorage.setItem("user", JSON.stringify(userData));
            setTimeout(() => {
                if (user && user.admin) {
                    navigate("/admin");
                }
                if (user && !user.admin) {
                    navigate("/dashboard");
                }
            }, timeout);
        } catch (error) {
            console.error("Error fetching user data:", error);
        }
    };

    const handleLogin = async () => {
        try {
            const response = await fetch(
                `${process.env.PUBLIC_API_URL}/login/`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData),
                },
            );
            if (!response.ok) {
                console.error("Login failed");
                return;
            }
            const data = await response.json();
            localStorage.setItem("token", `${data.token}`);
            await fetchUserData();
        } catch (error) {
            console.error("Error during login:", error);
        }
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        handleLogin();
    };

    return (
        <>
            <div className="text-center justify-center">
                <p className="mt-2">{t("login_form.text")}</p>
                <form onSubmit={handleSubmit}>
                    <FormInputComponent
                        type="text"
                        text={t("forms.username")}
                        name="username"
                        onChange={handleInputChange}
                        minLength={2}
                        maxLength={10}
                    />
                    <FormInputComponent
                        type="password"
                        text={t("forms.password")}
                        name="password"
                        onChange={handleInputChange}
                        minLength={8}
                        maxLength={20}
                    />
                    <br />
                    <SubmitButtonComponent text={t("login_form.button_text")} />
                </form>
            </div>
        </>
    );
};

export default LoginForm;
