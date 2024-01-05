import { useTranslation } from "react-i18next";
import React, { useState } from "react";
import FormInputComponent from "../components/FormInputComponent";
import SubmitButtonComponent from "../components/SubmitButtonComponent";

const SearchUserForm: React.FC = () => {
    const [t] = useTranslation();
    const [username, setUsername] = useState("");
    const [user_details, setUserDetails] = useState("");

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = event.target;
        setUsername(value);
    };

    const handleResults = async () => {
        try {
            const response = await fetch(
                `${process.env.PUBLIC_API_URL}/get_user/`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ username: username }),
                },
            );
            if (!response.ok) {
                console.error("Search failed");
                return;
            }
            const data = await response.json();
            setUserDetails(data);
        } catch (error) {
            console.error("Error during login:", error);
        }
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        handleResults();
    };

    return (
        <>
            <form onSubmit={handleSubmit}>
                <FormInputComponent
                    type="text"
                    text={t("forms.username")}
                    name="username"
                    onChange={handleInputChange}
                    minLength={2}
                    maxLength={10}
                />
                <SubmitButtonComponent text={t("login_form.button_text")} />
            </form>
            {user_details !== "" && (
                <div className="text-center">
                    <p>to add</p>
                </div>
            )}
        </>
    );
};

export default SearchUserForm;
