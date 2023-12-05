import {JSX} from 'react';
import {Outlet} from 'react-router-dom';
import NavBarComponent from "../components/NavBarComponent";
import FooterComponent from "../components/FooterComponent";

const rootLayout = (): JSX.Element => {
    return (
        <div className="App">
            <header>
                <NavBarComponent/>
            </header>
            <main>
                <Outlet/>
            </main>
            <FooterComponent/>
        </div>
    )
}

export default rootLayout;