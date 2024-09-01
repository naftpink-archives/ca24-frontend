const AlertComponent = (props: {
    text: string;
    title: string;
    error?: boolean;
}) => {
    return (
        <>
            <div className="justify-center grid text-center content-center z-20">
                <div className="border-red-500 border-2">{props.text}</div>
            </div>
        </>
    );
};

export default AlertComponent;
