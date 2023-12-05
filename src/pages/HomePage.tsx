import React from 'react';
import {useTranslation} from "react-i18next";

const HomePage: React.FC = () => {
    const {t} = useTranslation();
    return (
        <>
            <h1 className="text-center">Placeholder - {t('main_dashboard.home')}</h1>
        </>
    )
}

export default HomePage;