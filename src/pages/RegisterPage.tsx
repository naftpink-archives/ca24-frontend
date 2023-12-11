import React, { JSX, lazy, Suspense, useState } from "react";
import { Button, Form } from "react-bootstrap";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";

const AlertComponent = lazy(() => import("../components/AlertComponent"));

const timeout: number = 3 * 10e2;

const RegisterForm: React.FC = () => {
    const [t] = useTranslation();
    const [error, setError] = useState(false);
    const [message, setMessage] = useState("");
    const [formData, setFormData] = useState({
        login: "",
        email: "",
        password: "",
        password2: "",
    });

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setFormData((prevFormData) => ({
            ...prevFormData,
            [name]: value,
        }));
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        if (formData.password !== formData.password2) {
            setError(true);
            setMessage("Passwords are not the same!");
            return;
        }
        const postData = {
            login: formData.login,
            email: formData.email,
            password: formData.password,
        };
        fetch(`${process.env.PUBLIC_API_URL}/register/`, {
            method: "POST",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify(postData),
        }).then((response: Response) => {
            if (response.status != 201) {
                setError(true);
                return;
            }
            const json_resp = response.json();
            json_resp.then((respData) => {
                if (respData.detail && respData.JWT_token) {
                    localStorage.setItem("token", `${respData.JWT_token}`);
                    setTimeout(() => {
                        window.location.href = "/dashboard/";
                    }, timeout);
                }
            });
        });
    };

    return (
        <>
            {message && (
                <Suspense
                    fallback={<div className="text-center">Loading...</div>}
                >
                    <AlertComponent error={error} message={message} />
                </Suspense>
            )}
            <Form onSubmit={handleSubmit}>
                <Form.Group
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
                    controlId="formEmail"
                    onChange={handleInputChange}
                >
                    <Form.Label>{t("forms.email_address")}</Form.Label>
                    <Form.Control
                        name="email"
                        type="email"
                        placeholder={t("forms.email_address")}
                    />
                    <Form.Text className="text-muted">
                        {t("forms.text")}
                    </Form.Text>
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

                <Form.Group
                    className="mb-3"
                    controlId="formPasswordConfirm"
                    onChange={handleInputChange}
                >
                    <Form.Label>{t("forms.password")}</Form.Label>
                    <Form.Control
                        name="password2"
                        type="password"
                        placeholder={t("forms.password")}
                    />
                </Form.Group>

                <Button variant="primary" type="submit">
                    {t("forms.submit")}
                </Button>
            </Form>
        </>
    );
};

const RegisterPage: React.FC = () => {
    const [t] = useTranslation();
    return (
        <>
            <Helmet>
                <title>Aneta24 - {t("main_dashboard.register")}</title>
            </Helmet>
            <RegisterForm />
        </>
    );
};

export default RegisterPage;
