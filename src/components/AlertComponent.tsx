import React, { useState } from "react";
import { Alert, Button } from "react-bootstrap";
import { useTranslation } from "react-i18next";

const AlertComponent: React.FC<{ message: string; error?: boolean }> = (
    message,
    error?,
) => {
    const [show, setShow] = useState(true);
    const [t] = useTranslation();
    return (
        <>
            <Alert show={show} variant={error ? "danger" : "success"}>
                <Alert.Heading>{error ? "Error" : "Info"}</Alert.Heading>
                <p></p>
                <hr />
                <div className="d-flex justify-content-end">
                    <Button
                        onClick={() => setShow(false)}
                        variant="outline-success"
                    >
                        {t("alert.close_button")}
                    </Button>
                </div>
            </Alert>
            {!show && <Button onClick={() => setShow(true)}>Show Alert</Button>}
        </>
    );
};

export default AlertComponent;
