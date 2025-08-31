import { useRef, useEffect } from "react";

const Topmain = () => {
  
  const TopMain = useRef(null)
  
    return (
        <div className="flex items-center justify-center mb-[3rem]">
            <p
               ref={TopMain}
                className="text-left font-normal text-accent pt-[5rem]
            text-[1.7rem] pl-[1rem]"
            >
                We read the docs so you don’t have to.
                <h1 className=" text-sec text-[2rem]">
                    D
                    <span
                        className="w-[1rem] h-[1rem] bg-sec rounded-full
                    pt-[1rem]
                    inline-block
                "
                    ></span>
                    c<span className="">Sift</span>
                </h1>
                finds the gold in all that technical gravel.
            </p>
        </div>
    );
};
export default Topmain;
