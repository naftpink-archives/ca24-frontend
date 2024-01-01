import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import constance_variables from "../utils/constance_variables";
import { useUser } from "../contexts/UserContext";
import { useNavigate } from "react-router-dom";

const timeout: number = constance_variables.timeout;
const LoginForm: React.FC = () => {
    const [t] = useTranslation();
    const navigate = useNavigate();
    const { user, setUser } = useUser();
    const [formData, setFormData] = useState({
        login: "",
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
            <form onSubmit={handleSubmit}>
                <label htmlFor="login">{t("forms.username")}</label>
                <input
                    type="text"
                    name="login"
                    id="login"
                    placeholder={t("forms.username")}
                    onChange={handleInputChange}
                ></input>
                <label htmlFor="password">{t("forms.password")}</label>
                <input
                    type="password"
                    name="password"
                    id="password"
                    placeholder={t("forms.password")}
                    onChange={handleInputChange}
                ></input>
                <button type="submit">{t("forms.submit")}</button>
                {/*<Form.Group
                    className="mb-3"
                    controlId="formLogin"
                    onChange={handleInputChange}
                >
                    <Form.Label>{t("forms.username")}</Form.Label>
                    <Form.Control
                        name="login"
                        type="text"
                        placeholder={t("forms.username")}
                    />
                </Form.Group>

                <Form.Group
                    className="mb-3"
                    controlId="formPassword"
                    onChange={handleInputChange}
                >
                    <Form.Label>{t("forms.password")}</Form.Label>
                    <Form.Control
                        name="password"
                        type="password"
                        placeholder={t("forms.password")}
                    />
                </Form.Group>

                <Button variant="primary" type="submit">
                    {t("forms.submit")}
                </Button> */}
            </form>
        </>
    );
};

export default LoginForm;
