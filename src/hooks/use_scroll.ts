import { useEffect, useState } from "react";

interface UseScrollProps {
  xAxis?: number;
}

export const UseScroll = ({ xAxis = 0 }: UseScrollProps) => {
  const [lastScrollY, setLastScrollY] = useState(0);
  const [show, setShow] = useState(true);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      console.log("Current Scroll Y:", currentScrollY);
      console.log("Last Scroll Y:", lastScrollY);
      if (lastScrollY > xAxis) {
        if (currentScrollY > lastScrollY) {
          setShow(false);
        } else {
          setShow(true);
        }
      } else {
        setShow(true);
      }
      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, [lastScrollY, xAxis]);

  return { scrollY: lastScrollY, show };
};
