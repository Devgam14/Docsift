import clsx from "clsx";
const BuTton = ({ className, props, onClick, ...rest }) => {
    return (
        <button
            className={clsx(
                `uppercase text-primary rounded-[4px] bg-sec
        border-0 inline-block text-[0.7rem]`,
                className
            )}
            onClick={onClick}
        >
            {props}
        </button>
    );
};
export default BuTton;
