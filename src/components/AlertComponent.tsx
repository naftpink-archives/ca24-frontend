import {JSX, useState} from "react";
import {Alert, Button} from "react-bootstrap";

const AlertComponent = (props: {message: string, error?: boolean}): JSX.Element => {
    const [show, setShow] = useState(true);

    return (
        <>
            <Alert show={show} variant={props.error ? "danger" : "success"}>
                <Alert.Heading>{props.error ? "Error" : "Info"}</Alert.Heading>
                <p>
                    {props.message}
                </p>
                <hr />
                <div className="d-flex justify-content-end">
                    <Button onClick={() => setShow(false)} variant="outline-success">
                        Close me
                    </Button>
                </div>
            </Alert>
            {!show && <Button onClick={() => setShow(true)}>Show Alert</Button>}
        </>
    );
}

export default AlertComponent;