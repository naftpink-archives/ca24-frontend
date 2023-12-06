import React, {JSX, lazy, Suspense, useState} from "react";
import {Button, Form} from "react-bootstrap";
import {useCookies} from "react-cookie";
import {Helmet} from "react-helmet";
import {useTranslation} from "react-i18next";


const AlertComponent = lazy(() => import("../components/AlertComponent"));

const LoginForm: React.FC = () => {
    const [t] = useTranslation();
    // eslint-disable-next-line
    const [cookies, setCookie, removeCookie] = useCookies(['token']);

    const [error, setError] = useState(false);
    const [message, setMessage] = useState("");
    const [formData, setFormData] = useState({
        email: '',
        password: ''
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
        const postData = {
            "email": formData.email,
            "password": formData.password
        }
        fetch(`${process.env.REACT_APP_API_URL}/login`, {
            method: "POST",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify(postData)
        }).then((response: Response) => response.json())
            .then((data) => {
                setCookie("token", `${data.token}`);
                setMessage(`${t(`login_form.user_logged_successfully`).toString()} 3s`);
                setTimeout(() => {
                    window.location.href = "/dashboard/";
                }, 3*10e2);
            })
            .catch((error) => {
                setError(true);
                setMessage(`Server responded with ${error}`);
            });
    }

    return (
        <>
            {message &&
                <Suspense fallback={<div className="text-center">Loading...</div>}>
                    <AlertComponent error={error} message={message}/>
                </Suspense>
            }
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="formEmail" onChange={handleInputChange}>
                    <Form.Label>{t("forms.email_address")}</Form.Label>
                    <Form.Control name="email" type="email" placeholder={t("forms.email_address")}/>
                    <Form.Text className="text-muted">
                        {t("forms.text")}
                    </Form.Text>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formPassword" onChange={handleInputChange}>
                    <Form.Label>{t("forms.password")}</Form.Label>
                    <Form.Control name="password" type="password" placeholder={t("forms.password")}/>
                </Form.Group>

                <Button variant="primary" type="submit">
                    {t("forms.submit")}
                </Button>
            </Form>
        </>

    )
}

const LoginPage = (): JSX.Element  => {
    return (
        <>
            <Helmet>
                <title>Aneta24 - Login Page</title>
            </Helmet>
            <LoginForm/>
        </>
    )
}

export default LoginPage;