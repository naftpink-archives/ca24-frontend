import { useTranslation } from "react-i18next";
import React, { useState } from "react";
import FormInputComponent from "../components/FormInputComponent";
import SubmitButtonComponent from "../components/SubmitButtonComponent";
import { UserInt } from "../contexts/UserContext";

const SearchUserForm: React.FC = () => {
    const [t] = useTranslation();
    const [username, setUsername] = useState("");
    const [user_details, setUserDetails] = useState({
        email: "",
        username: "",
        balance: 0,
        admin: false,
    });
    const [user_details_server, setUserDetailsServer] =
        useState<UserInt | null>(null);

    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = event.target;
        setUsername(value);
    };

    const handleInputChange2 = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = event.target;
        setUserDetails((prevUserDetails) => ({
            ...prevUserDetails,
            [name]: value,
        }));
    };

    const handleResults = async () => {
        const token = localStorage.getItem("token");
        try {
            const response: Response = await fetch(
                `${process.env.PUBLIC_API_URL}/get_user/${username}`,
                {
                    method: "GET",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `${token}`,
                    },
                },
            );
            if (!response.ok) {
                console.error("Search failed");
                return;
            }
            const data = await response.json();
            setUserDetailsServer(data);
            console.log(user_details_server);
        } catch (error) {
            console.error("Error during login:", error);
        }
    };

    const updateUser = async () => {
        const token = localStorage.getItem("token");
        try {
            const formData = {
                email: `${
                    user_details.email != null
                        ? user_details.email
                        : user_details_server!!.email
                }`,
                username: `${
                    user_details.username != null
                        ? user_details.username
                        : user_details_server!!.username
                }`,
                old_username: `${username}`,
                balance:
                    user_details.balance != null && user_details.balance <= 0
                        ? user_details.balance
                        : user_details_server!!.balance,
                admin:
                    user_details.admin != null
                        ? user_details.admin
                        : user_details_server!!.admin,
            };
            const response: Response = await fetch(
                `${process.env.PUBLIC_API_URL}/update_user_admin/`,
                {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `${token}`,
                    },
                    body: JSON.stringify(formData),
                },
            );
            if (!response.ok) {
                console.error("Search failed");
                return;
            }
            const data = await response.json();
            setUserDetailsServer(data);
        } catch (error) {
            console.error("Error during login:", error);
        }
    };

    const updateUserSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        updateUser();
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        handleResults();
    };

    return (
        <>
            {/*
                <>
                <form onSubmit={handleSubmit}>
                    <FormInputComponent
                        type="text"
                        text={t("forms.username")}
                        name="username1"
                        onChange={handleInputChange}
                        minLength={2}
                        maxLength={10}
                    />
                    <br/>
                    <SubmitButtonComponent text={t("login_form.button_text")} />
                </form>
                {user_details_server != null && (
                    <form onSubmit={updateUserSubmit}>
                        <FormInputComponent
                            type="text"
                            text={t("forms.username")}
                            default_value={user_details_server.username}
                            name="username1"
                            onChange={handleInputChange2}
                            minLength={2}
                            maxLength={10}
                            required={true}
                        />
                        <FormInputComponent
                            type="email"
                            text={t("forms.email_address")}
                            default_value={user_details_server.email}
                            name="email"
                            onChange={handleInputChange2}
                            required={true}
                        />
                        <br/>
                        <input type="checkbox" defaultChecked={user_details_server.admin}></input>
                        <FormInputComponent
                            type="number"
                            text={t("forms.admin")}
                            default_value={user_details_server.balance}
                            name="balance"
                            onChange={handleInputChange2}
                            required={true}
                        />
                        <br/>
                        <SubmitButtonComponent text={t("login_form.button_text")} />
                    </form>
                )}
            </>*/}
        </>
    );
};

export default SearchUserForm;
