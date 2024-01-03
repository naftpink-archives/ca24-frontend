import React from "react";

const NavItemComponent = (props: { href: string; text: string }) => {
    return (
        <>
            <li>
                <a
                    href={props.href}
                    className="font-montserrat leading-normal text-lg text-slate-gray"
                >
                    {props.text}
                </a>
            </li>
        </>
    );
};

export default NavItemComponent;
