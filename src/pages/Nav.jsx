import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faScissors } from "@fortawesome/free-solid-svg-icons";

const Nav = () => {
    return (
        <div
            className="bg-sec w-full h-auto p-[0.5rem] fixed top-0 mt-[-1px]
        z-50"
        >
            <h1 className=" text-primary text-[1.5rem] ">
                D
                <span
                    className="w-[1rem] h-[1rem] bg-primary rounded-full
                    pt-[1rem]
                    inline-block tracking-tight
                "
                ></span>
                c
                <span className="tracking-tighter">
                    S
                    <FontAwesomeIcon icon={faScissors} size="sm" 
                    className="  inline-block"
                    />
                    ft
                </span>
            </h1>
        </div>
    );
};

export default Nav;
