import React, {JSX, useState} from "react";
import {Button, Form} from "react-bootstrap";
import AlertComponent from "../components/AlertComponent";
import {Helmet} from "react-helmet";

const RegisterForm: React.FC = () => {
    const [error, setError] = useState(false);
    const [message, setMessage] = useState("");
    const [formData, setFormData] = useState({
        email: '',
        password: '',
        password2: '',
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
        if(formData.password !== formData.password2){
            setError(true);
            setMessage("Passwords are not the same!");
            return;
        }
        const postData = {
            "email": formData.email,
            "password": formData.password
        }
        fetch(`${process.env.REACT_APP_API_URL}/register`, {
            method: "POST",
            headers: {
                Accept: "application/json",
                "Content-Type": "application/json"
            },
            body: JSON.stringify(postData)
        }).then((response: Response) => response.json())
            .then((data) => {
                setError(false);
                setMessage("Account created successfully. Redirecting to login in 3s...");
                setTimeout(() => {
                    window.location.href = "/dashboard/";
                }, 3*10e2);
            })
            .catch((error) => {
                setMessage(`Server responded with ${error}`);
            });
    }

    return (
        <>
            {message &&
                <AlertComponent error={error} message={message}/>
            }
            <Form onSubmit={handleSubmit}>
                <Form.Group className="mb-3" controlId="formEmail" onChange={handleInputChange}>
                    <Form.Label>Email address</Form.Label>
                    <Form.Control name="email" type="email" placeholder="Email"/>
                    <Form.Text className="text-muted">
                        We'll never share your email with anyone else.
                    </Form.Text>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formPassword" onChange={handleInputChange}>
                    <Form.Label>Password</Form.Label>
                    <Form.Control name="password" type="password" placeholder="Password"/>
                </Form.Group>

                <Form.Group className="mb-3" controlId="formPasswordConfirm" onChange={handleInputChange}>
                    <Form.Label>Confirm password</Form.Label>
                    <Form.Control name="password2" type="password" placeholder="Password again"/>
                </Form.Group>

                <Button variant="primary" type="submit">
                    Submit
                </Button>
            </Form>
        </>

    )
}

const RegisterPage = (): JSX.Element  => {
    return (
        <>
            <Helmet>
                <title>Aneta24 - Register Page</title>
            </Helmet>
            <RegisterForm/>
        </>
    )
}

export default RegisterPage;