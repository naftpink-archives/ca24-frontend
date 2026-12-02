const AlertComponent = (props: {
    text: string;
    title: string;
    error?: boolean;
}) => {
    return (
        <>
            <div
                role="alert"
                className="mx-auto mt-4 w-full max-w-sm rounded-2xl border-2 border-red-500 bg-red-500/10 p-3 text-center"
            >
                {props.text}
            </div>
        </>
    );
};

export default AlertComponent;
