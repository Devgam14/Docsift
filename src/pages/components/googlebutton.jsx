import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import clsx from "clsx";
import { faGoogle } from "@fortawesome/free-brands-svg-icons";
const Button = ({ className, props, ...rest}) => {
    return (
        <button
            className={clsx(
                `uppercase text-primary rounded-[4px] bg-sec
        border-0 inline-block text-[0.7rem]`,
                className
            )}
        >
            {props}
            <FontAwesomeIcon
                icon={faGoogle}
                className="text-primary bg-sec ml-1"
            />
        </button>
    );
};
export default Button;
