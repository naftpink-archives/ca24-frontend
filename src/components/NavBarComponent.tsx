import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import React, {JSX} from "react";

export default function DashboardNavbarComponent(): JSX.Element {
    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
                <Navbar.Brand href="/">Aneta24</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="/">Home</Nav.Link>
                        <Nav.Link href="/login">Login</Nav.Link>
                        <Nav.Link href="/register">Register</Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
}

export const AdminNavbarComponent: React.FC  = () => {
    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
                <Navbar.Brand href="/">Aneta24 - Admin Panel</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav"/>
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="/">Return to main page</Nav.Link>
                        <Nav.Link href="/admin/users">Users</Nav.Link>
                        {
                            /* <Nav.Link href="/register">Register</Nav.Link> */
                        }
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}

export const UserNavbarComponent: React.FC  = () => {
    return (
        <Navbar expand="lg" className="bg-body-tertiary">
            <Container>
                <Navbar.Brand href="/dashboard">Aneta24 - User Panel</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav"/>
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="/">Return to main page</Nav.Link>
                        <Nav.Link href="/dashboard/topup">Top-up</Nav.Link>
                        {
                            /* <Nav.Link href="/register">Register</Nav.Link> */
                        }
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}