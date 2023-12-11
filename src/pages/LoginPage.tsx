import React, { lazy, Suspense, useState } from "react";
import { Button, Form } from "react-bootstrap";
import { Helmet } from "react-helmet";
import { useTranslation } from "react-i18next";

const AlertComponent = lazy(() => import("../components/AlertComponent"));

const LoginForm: React.FC = () => {
    const [t] = useTranslation();

    const [error, setError] = useState(false);
    const [message, setMessage] = useState("");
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

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        fetch(`${process.env.PUBLIC_API_URL}/login/`, {
            method: "POST",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json",
            },
            body: JSON.stringify(formData),
        }).then((response: Response) => {
            if (response.status != 200) {
                setError(true);
                return;
            }
            const json_resp = response.json();
            json_resp.then((data) => {
                localStorage.setItem("token", `${data.JWT_token}`);
                setTimeout(() => {
                    window.location.href = "/dashboard/";
                }, timeout);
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
                </Button>
            </Form>
        </>
    );
};

const LoginPage: React.FC = () => {
    const [t] = useTranslation();
    return (
        <>
            <Helmet>
                <title>Aneta24 - {t("main_dashboard.login")}</title>
            </Helmet>
            <LoginForm />
        </>
    );
};

export default LoginPage;
