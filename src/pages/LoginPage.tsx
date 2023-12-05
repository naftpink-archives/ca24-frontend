import React, {JSX, useState} from "react";
import {Button, Form} from "react-bootstrap";
import {useCookies} from "react-cookie";
import AlertComponent from "../components/AlertComponent";
import {Helmet} from "react-helmet";

const LoginForm: React.FC = () => {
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
                setMessage("Logged in... Redirect in 3s");
                setTimeout(() => {
                    window.location.href = "/dashboard/";
                }, 3*10e2);
            })
            .catch((error) => {
                setError(true);
                if (error.code === 404){
                    setMessage("Route doesn't exist!");
                    return;
                }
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

                <Button variant="primary" type="submit">
                    Submit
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