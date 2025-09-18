import clsx from "clsx";
const SignUpButton = ({ className }) => {
    return (
        <button
            className={clsx(
                `uppercase text-primary rounded-[4px] bg-sec 
        border-0 text-[0.7rem]`,
                className
            )}
        >
            Get Started
        </button>
    );
};
export default SignUpButton;
