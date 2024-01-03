import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import constance_variables from "../utils/constance_variables";
import { useNavigate } from "react-router-dom";
import FormInputComponent from "../components/FormInputComponent";
import SubmitButtonComponent from "../components/SubmitButtonComponent";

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
            <div className="text-center justify-center">
                <p className="mt-2">{t("register_form.text")}</p>
                <form onSubmit={handleSubmit}>
                    <FormInputComponent
                        type="email"
                        text={t("forms.email_address")}
                        name="email"
                        onChange={handleInputChange}
                    />
                    <br />
                    <FormInputComponent
                        type="text"
                        text={t("forms.username")}
                        name="login"
                        onChange={handleInputChange}
                    />
                    <br />
                    <FormInputComponent
                        type="password"
                        text={t("forms.password")}
                        name="password"
                        onChange={handleInputChange}
                    />
                    <br />
                    <FormInputComponent
                        type="password"
                        text={t("forms.repeat_password")}
                        name="password2"
                        onChange={handleInputChange}
                    />
                    <br />
                    <SubmitButtonComponent text={t("forms.submit")} />
                </form>
            </div>
            {/* <form onSubmit={handleSubmit}>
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
            </form>*/}
        </>
    );
};

export default RegisterForm;
