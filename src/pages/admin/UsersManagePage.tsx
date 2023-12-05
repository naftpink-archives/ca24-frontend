import React from 'react';
import {Helmet} from "react-helmet";

const UsersManagePage: React.FC = () => {
    return (
        <>
            <Helmet>
                <title>{document.title} - Users Manager</title>
            </Helmet>
            <h1 className="text-center">Admin Dashboard - Users Manage</h1>
        </>
    )
}

export default UsersManagePage;