import React from "react";
import { Helmet } from "react-helmet";

const NotFoundPage: React.FC = () => {
    return (
        <>
            <Helmet>
                <title>Aneta24 - Page not found</title>
            </Helmet>
            <h1 className="text-center">Error</h1>
            <h2 className="text-center">Page not found!</h2>
        </>
    );
};

export default NotFoundPage;
