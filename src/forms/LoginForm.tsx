import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import constance_variables from "../utils/constance_variables";
import { useUser } from "../contexts/UserContext";
import { useNavigate } from "react-router-dom";
import SubmitButtonComponent from "../components/SubmitButtonComponent";
import FormInputComponent from "../components/FormInputComponent";
import AlertComponent from "../components/AlertComponent";

const timeout: number = constance_variables.timeout;
const LoginForm: React.FC = () => {
    const [t] = useTranslation();
    const navigate = useNavigate();
    const { user, setUser } = useUser();
    const [formData, setFormData] = useState({
        username: "",
        password: "",
    });
    const [error, setError] = useState<boolean>(false);
    const [text, setText] = useState<string>("");

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: value,
        }));
    };

    const fetchUserData = async () => {
        setError(false);
        setText("");
        try {
            const token: string | null = localStorage.getItem("token");
            if (!token) {
                return;
            }
            const response: Response = await fetch(
                `${process.env.PUBLIC_API_URL}/get_user/`,
                {
                    method: "GET",
                    headers: {
                        Authorization: token,
                    },
                },
            );
            if (!response.ok) {
                setText("Error fetching user data");
                setError(true);
                console.error({ text });
                return;
            }
            const userData = await response.json();
            if (process.env.NODE_ENV === "development") console.log(userData);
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
            setError(true);
            setText("Error fetching user data");
        }
    };

    const handleLogin = async () => {
        setError(false);
        setText("");
        try {
            const response: Response = await fetch(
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
            setError(true);
            setText("Error during login");
        }
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        handleLogin();
    };

    return (
        <>
            {error && (
                <AlertComponent text={text} title={t("errors.common.error")} />
            )}
            <div className="text-center justify-center">
                <p className="mt-2">{t("login_form.text")}</p>
                <form
                    onSubmit={handleSubmit}
                    className="mx-auto mt-4 w-full max-w-sm text-left"
                >
                    <FormInputComponent
                        type="text"
                        text={t("forms.username")}
                        name="username"
                        onChange={handleInputChange}
                        minLength={2}
                        maxLength={10}
                        required={true}
                    />
                    <FormInputComponent
                        type="password"
                        text={t("forms.password")}
                        name="password"
                        onChange={handleInputChange}
                        minLength={8}
                        maxLength={20}
                        required={true}
                    />
                    <br />
                    <SubmitButtonComponent text={t("login_form.button_text")} />
                </form>
            </div>
        </>
    );
};

export default LoginForm;
