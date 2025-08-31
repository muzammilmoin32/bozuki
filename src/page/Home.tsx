import { useMediaQuery } from "@mui/material";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import React, { useCallback, useEffect, useRef } from "react";
import { gsap } from "../config/gsap";
import LastSection from "../sections/LastSection/LastSection";
import MainSection from "../sections/MainSection/MainSection";
import Roadmap from "../sections/Roadmap/Roadmap";
import Tokenomics from "../sections/Tokenomics/Tokenomics";
import WhitePaper from "../sections/WhitePaper/WhitePaper";
import theme, { makeStyles } from "../utils/theme";

gsap.registerPlugin(ScrollTrigger);

const useStyles = makeStyles()(() => ({
  snapSection: {
    willChange: "transform",
    width: "100%",
    height: "150vh",
    overflow: "hidden",
    [theme.breakpoints.down("sm")]: {
      height: "auto",
    },
  },
  roadmapContainer: {
    height: "200vh",
    [theme.breakpoints.down("sm")]: {
      height: "auto",
    },
  },
}));

const Home: React.FC = () => {
  const { classes } = useStyles();
  const mainSectionRef = useRef<HTMLDivElement>(null);
  const tokenomicsRef = useRef<HTMLDivElement>(null);
  const roadmapRef = useRef<HTMLDivElement>(null);
  const lastSectionRef = useRef<HTMLDivElement>(null);
  const whitePaperRef = useRef<HTMLDivElement>(null);
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const animateSection = useCallback((ref: React.RefObject<HTMLDivElement>) => {
    if (ref.current) {
      gsap.to(ref.current, {
        scrollTrigger: {
          trigger: ref.current,
          start: "top top",
          end: "bottom top",
          pinSpacing: false,
          pin: true,
          snap: {
            snapTo: "labelsDirectional",
            ease: "none",
            duration: 1,
          },
        },
      });
    }
  }, []);

  useEffect(() => {
    if (isMobile) return;
    const sectionRefs = [
      mainSectionRef,
      tokenomicsRef,
      roadmapRef,
      whitePaperRef,
      lastSectionRef,
    ];

    sectionRefs.map((ref) => {
      animateSection(ref);
    });

    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, [animateSection]);

  return (
    <div className={"snapContainer"}>
      <div className={classes.snapSection} ref={mainSectionRef}>
        <MainSection />
      </div>
      <div className={classes.snapSection} ref={tokenomicsRef}>
        <Tokenomics />
      </div>
      <div
        className={`${classes.snapSection} ${classes.roadmapContainer}`}
        ref={roadmapRef}
      >
        <Roadmap />
      </div>
      <div className={classes.snapSection} ref={whitePaperRef}>
        <WhitePaper />
      </div>
      <div className={classes.snapSection} ref={lastSectionRef}>
        <LastSection />
      </div>
    </div>
  );
};

export default Home;
