import { NavLink } from "react-router-dom";

const itemClasses =
    "block whitespace-nowrap rounded-xl px-4 py-3 text-base font-semibold transition-colors";

// A link in the pill navigation bar. Items without an `href` are features that
// are planned but not built yet; they render as disabled buttons.
const NavItemComponent = (props: {
    href?: string;
    text: string;
    soonLabel?: string;
    pushRight?: boolean;
}) => {
    const liClass = props.pushRight ? "ml-auto" : undefined;

    if (!props.href) {
        return (
            <li className={liClass}>
                <button
                    type="button"
                    disabled
                    title={props.soonLabel}
                    className={`${itemClasses} cursor-not-allowed text-ink/60`}
                >
                    {props.text}
                </button>
            </li>
        );
    }

    return (
        <li className={liClass}>
            <NavLink
                to={props.href}
                end
                className={({ isActive }) =>
                    `${itemClasses} ${
                        isActive
                            ? "bg-raised text-amber-400"
                            : "text-ink hover:bg-raised"
                    }`
                }
            >
                {props.text}
            </NavLink>
        </li>
    );
};

export default NavItemComponent;
