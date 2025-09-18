import { useRef, useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import background from "../assets/background.webp";

gsap.registerPlugin(ScrollTrigger);

const Topmain = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const taglineRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const title = titleRef.current;
    const tagline = taglineRef.current;

    // Background parallax
    gsap.to(section, {
      backgroundPositionY: "50%",
      ease: "none",
      scrollTrigger: {
        trigger: section,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      },
    });

    // Title parallax (moves slower up)
    gsap.fromTo(
      title,
      { y: 50 },
      {
        y: -50,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );

    // Tagline parallax (moves a bit more)
    gsap.fromTo(
      tagline,
      { y: 80 },
      {
        y: -80,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );

    // Clean up all triggers on unmount
    return () => {
      ScrollTrigger.getAll().forEach((st) => st.kill());
    };
  }, []);

  return (
    <div
      ref={sectionRef}
      className="flex flex-col items-center justify-center mb-[3rem] bg-no-repeat bg-cover h-[60vh] md:h-[50vh]"
      style={{ backgroundImage: `url(${background})`, backgroundPosition: "center 0%" }}
    >
      <h1
        ref={titleRef}
        className="text-sec text-[2rem]"
      >
        D
        <span className="w-[1rem] h-[1rem] bg-sec rounded-full pt-[1rem] inline-block"></span>
        c<span>Sift</span>
      </h1>
      <p
        ref={taglineRef}
        className="text-left font-normal text-accent text-[1.7rem] pl-[1rem] mt-4"
      >
        We read the docs so you don’t have to.
      </p>
      <p className="text-left font-normal text-accent pl-[1rem]">
        Finds the gold in all that technical gravel.
      </p>
    </div>
  );
};

export default Topmain;
