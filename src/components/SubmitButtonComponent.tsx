const SubmitButtonComponent = (props: { text: string; disabled?: boolean }) => {
    return (
        <>
            <button
                type="submit"
                className="h-14 w-full rounded-2xl bg-gradient-to-l from-yellow-500 to-orange-400 font-semibold text-neutral-900 transition hover:brightness-110 disabled:opacity-60"
                disabled={props.disabled}
            >
                <p>{props.text}</p>
            </button>
        </>
    );
};

export default SubmitButtonComponent;
