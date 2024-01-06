import React from "react";

const GameTileComponent: React.FC<{
    text: string;
    color: string;
    logo: string;
    href: string;
}> = (props: { text: string; color: string; logo: string; href: string }) => {
    return (
        <>
            <div
                className={`w-64 h-64 rounded-3xl ${props.color} text-center justify-center ml-2 mt-2 mb-2`}
            >
                <img
                    className="w-48 h-48 mx-auto"
                    src={props.logo}
                    alt={props.text}
                />
                <a href={props.href}>
                    <p className="text-white text-3xl font-bold bottom-0 mt-auto">
                        {props.text}
                    </p>
                </a>
            </div>
        </>
    );
};

export default GameTileComponent;
