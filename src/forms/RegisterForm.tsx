import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import constance_variables from "../utils/constance_variables";
import { useNavigate } from "react-router-dom";

const timeout = constance_variables.timeout;

const RegisterForm: React.FC = () => {
    const [t] = useTranslation();
    const navigate = useNavigate();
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
                return;
            }
            const json_resp = response.json();
            json_resp.then((respData) => {
                if (respData.detail && respData.token) {
                    localStorage.setItem("token", `${respData.token}`);
                    setTimeout(() => {
                        navigate("/login");
                    }, timeout);
                }
            });
        });
    };

    return (
        <>
            <form onSubmit={handleSubmit}>
                <label htmlFor="email">{t("forms.email_address")}</label>
                <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder={t("forms.email_address")}
                    onChange={handleInputChange}
                ></input>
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
                <label htmlFor="password2">{t("forms.password")}</label>
                <input
                    type="password"
                    name="password2"
                    id="password2"
                    placeholder={t("forms.password")}
                    onChange={handleInputChange}
                ></input>
                <button type="submit">{t("forms.submit")}</button>
                {/* <Form.Group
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

                     */}
            </form>
        </>
    );
};

export default RegisterForm;
