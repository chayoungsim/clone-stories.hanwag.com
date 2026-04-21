import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export const useHeaderScroll = (headerRef: RefObject<HTMLElement | null>) => {
    useEffect(() => {
        const header = headerRef.current;
        if (!header) return;

        const st = ScrollTrigger.create({
            start: "top top",
            end: 99999,
            onUpdate: (self) => {
                if (self.scroll() > 10) {
                    header.classList.add("is-scrolled");
                    if (self.direction === 1) {
                        header.classList.add("down");
                        header.classList.remove("up");
                    } else {
                        header.classList.add("up");
                        header.classList.remove("down");
                    }
                } else {
                    header.classList.remove("is-scrolled");
                    header.classList.remove("down");
                    header.classList.remove("up");
                }
            },
        });

        return () => st.kill();
    }, [headerRef]);
};
