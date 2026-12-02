import React, { useState } from "react";
import { useUser } from "../contexts/UserContext";
import SubmitButtonComponent from "../components/SubmitButtonComponent";
import { useTranslation } from "react-i18next";
import FormInputComponent from "../components/FormInputComponent";

const UpdateUserForm: React.FC = () => {
    const { user, setUser, setModbyscript } = useUser();
    const [newuser, setNewuser] = useState({
        email: `${user!!.email}`,
        username: `${user!!.username}`,
    });
    const [t] = useTranslation();

    const send_new_data = async () => {
        try {
            const token = localStorage.getItem("token");
            const response = await fetch(
                `${process.env.PUBLIC_API_URL}/update_user/`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `${token}`,
                    },
                    body: JSON.stringify(newuser),
                },
            );
            if (!response.ok) {
                console.error("Update failed");
                return;
            }
            const data = await response.json();
            setModbyscript(true);
            const new_data = data["new_info"];
            localStorage.setItem("user", JSON.stringify(new_data));
            setUser(new_data);
            setModbyscript(false);
        } catch (error) {
            console.error("Failed to change data!");
        }
    };

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setNewuser((prevFormData) => ({
            ...prevFormData,
            [name]: value,
        }));
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        send_new_data();
    };

    return (
        <>
            <div className="text-center justify-center">
                <h1 className="text-2xl font-bold">
                    {t("user_dashboard.update_info")}
                </h1>
                <form
                    onSubmit={handleSubmit}
                    className="mx-auto mt-4 w-full max-w-sm text-left"
                >
                    <FormInputComponent
                        type="text"
                        name="username"
                        onChange={handleInputChange}
                        default_value={user!!.username}
                        minLength={2}
                        maxLength={10}
                        text={t("forms.username")}
                        required={true}
                    />
                    <FormInputComponent
                        type="email"
                        name="email"
                        onChange={handleInputChange}
                        default_value={user!!.email}
                        text={t("forms.email_address")}
                        required={true}
                    />
                    <br />
                    <SubmitButtonComponent
                        text={t("user_dashboard.update_button")}
                        disabled={
                            newuser.username == user!!.username &&
                            newuser.email == user!!.email
                        }
                    />
                </form>
            </div>
        </>
    );
};

export default UpdateUserForm;
