import React from "react";
import { useTranslation } from "react-i18next";

const FooterComponent: React.FC = () => {
    const [t] = useTranslation();
    return (
        <footer className="page-footer container-fluid text-center bottom-0 position-fixed">
            <p>{t("footer.copyright")} naftusdev, heeaart</p>
        </footer>
    );
};

export default FooterComponent;
