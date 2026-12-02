import { useTranslation } from "react-i18next";
import React, { useState } from "react";
import FormInputComponent from "../components/FormInputComponent";
import SubmitButtonComponent from "../components/SubmitButtonComponent";
import { UserInt, useUser } from "../contexts/UserContext";

const SearchUserForm: React.FC = () => {
    const [t] = useTranslation();
    const { user, setUser, setModbyscript } = useUser();
    const [username, setUsername] = useState("");
    const [user_details, setUserDetails] = useState<UserInt | null>(null);
    const [success, setSuccess] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [balance, setBalance] = useState<number>(0);
    const handleInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        const { value } = event.target;
        setUsername(value);
    };

    const handleInputChange2 = (event: React.ChangeEvent<HTMLInputElement>) => {
        const value: number = event.target.valueAsNumber;
        setBalance(value);
    };

    const getUser = async () => {
        const token = localStorage.getItem("token");
        setBalance(0);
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
            setUserDetails(data);
            setBalance(data["balance"]);
        } catch (error) {
            console.error("Error during login:", error);
        }
    };

    const updateBalance = async () => {
        const token = localStorage.getItem("token");
        try {
            const formData = {
                username: username,
                balance: balance,
            };
            const response: Response = await fetch(
                `${process.env.PUBLIC_API_URL}/manage_balance/`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `${token}`,
                    },
                    body: JSON.stringify(formData),
                },
            );
            if (!response.ok) {
                console.error("Balance failed");
                return;
            }
            const data = await response.json();
            if (data["message"]) {
                setSuccess(true);
                setSuccessMessage(data["message"]);
                setUserDetails(data["user"]);
                if (user_details!!.id == user!!.id) {
                    setModbyscript(true);
                    localStorage.setItem("user", JSON.stringify(user_details));
                    setUser(user);
                    setModbyscript(false);
                }
            }
        } catch (error) {
            console.error("Error during login:", error);
        }
    };

    const updateUserSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        updateBalance();
    };

    const handleSubmit = (event: React.FormEvent) => {
        event.preventDefault();
        getUser();
    };

    return (
        <div className="text-center justify-center">
            <form
                onSubmit={handleSubmit}
                className="mx-auto mt-4 w-full max-w-sm text-left"
            >
                <FormInputComponent
                    type="text"
                    text={t("forms.username")}
                    name="username1"
                    onChange={handleInputChange}
                    minLength={2}
                    maxLength={10}
                    required={true}
                />
                <br />
                <SubmitButtonComponent
                    text={t("admin_dashboard.send_button")}
                />
            </form>
            <br />
            {user_details != null && (
                <>
                    <p>Current user balance: {user_details.balance}</p>
                    <form
                        onSubmit={updateUserSubmit}
                        className="mx-auto mt-4 w-full max-w-sm text-left"
                    >
                        <FormInputComponent
                            type="number"
                            text="Balance"
                            default_value={user_details.balance}
                            name="balance"
                            onChange={handleInputChange2}
                            required={true}
                        />
                        <br />
                        <SubmitButtonComponent
                            text={t("admin_dashboard.send_button")}
                        />
                    </form>
                </>
            )}
            {success && (
                <>
                    <p className="text-center">{successMessage}</p>
                </>
            )}
        </div>
    );
};

export default SearchUserForm;
