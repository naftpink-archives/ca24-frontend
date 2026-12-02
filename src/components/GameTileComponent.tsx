import React from "react";
import { Link } from "react-router-dom";

const GameTileComponent: React.FC<{
    text: string;
    color: string;
    logo: string;
    href?: string;
    soonLabel?: string;
}> = ({ text, color, logo, href, soonLabel }) => {
    const classes = `relative flex aspect-square flex-col items-center justify-between rounded-3xl p-4 text-white ${color}`;
    const content = (
        <>
            <img
                className="h-3/4 w-3/4 object-contain"
                src={logo}
                alt=""
                loading="lazy"
            />
            <span className="text-lg font-bold sm:text-xl">{text}</span>
        </>
    );

    // Games that are not built yet are shown, but cannot be opened.
    if (!href) {
        return (
            <div
                className={`${classes} opacity-90`}
                aria-disabled="true"
                title={soonLabel}
            >
                {content}
                {soonLabel && (
                    <span className="absolute right-3 top-3 rounded-full bg-black/40 px-2 py-0.5 text-xs font-semibold">
                        {soonLabel}
                    </span>
                )}
            </div>
        );
    }

    return (
        <Link
            to={href}
            className={`${classes} transition-transform hover:-translate-y-1 hover:shadow-xl`}
        >
            {content}
        </Link>
    );
};

export default GameTileComponent;
