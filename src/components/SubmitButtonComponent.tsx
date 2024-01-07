const SubmitButtonComponent = (props: { text: string; disabled?: boolean }) => {
    return (
        <>
            <button
                type="submit"
                className="w-96 h-16 bg-gradient-to-l from-yellow-500 to-orange-400 rounded-2xl"
                disabled={props.disabled}
            >
                <p>{props.text}</p>
            </button>
        </>
    );
};

export default SubmitButtonComponent;
