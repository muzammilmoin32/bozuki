import React, { useEffect, useRef, useState } from "react";
import { useStyles } from "./style";
import lft from "../../assets/AirCat.png";
import rft from "../../assets/icon-1.png";
import RoadMapCard from "../../component/RoadMap/RoadMapCard";
import { ids, roadMapsContent } from "../../utils/constants";
import { Grid, useMediaQuery } from "@mui/material";
import theme from "../../utils/theme";
import Slider from "react-slick";
import "slick-carousel/slick/slick-theme.css";
import "slick-carousel/slick/slick.css";
import leftArrow from "../../assets/leftArrow.svg";
import rightArrow from "../../assets/rightArrow.svg";
import { useInView } from "react-intersection-observer";
import { gsap } from "../../config/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

enum Slide {
  PHASE_1 = 0,
  PHASE_2 = 1,
  PHASE_3 = 2,
  PHASE_4 = 3,
}

const Roadmap: React.FC = () => {
  const { ref } = useInView({
    threshold: 0.5,
  });
  const containerRef = useRef<HTMLDivElement>(null);

  const { classes, cx } = useStyles();
  const isTablet = useMediaQuery(theme.breakpoints.down("md"));
  const isMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const sliderRef = useRef<Slider | null>(null);
  const [activeSlide, setActiveSlide] = useState<Slide>(Slide.PHASE_1);
  const settings = {
    dots: true,
    // arrow: true,
    customPaging: function (i: Slide) {
      return (
        <div
          className={
            activeSlide === i ? cx(classes.dot, classes.dotActive) : classes.dot
          }
        >
          <div style={{ opacity: 0 }}>{i + 1}</div>
        </div>
      );
    },
    infinite: false,
    dotsClass: "slick-dots",
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    afterChange: (e: Slide) => {
      setActiveSlide(e);
    },
    autoplay: false,
    autoplaySpeed: 5000,
  };

  const onNext = () => {
    sliderRef.current?.slickNext();
  };

  const onPrev = () => {
    sliderRef.current?.slickPrev();
  };

  useEffect(() => {
    if (isMobile) return;
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: "#roadmap",
        start: "top top",
        end: "bottom-=100% top",
        pinSpacing: false,
        pin: true,
        // scrub: 3,
        toggleActions: "play none none reverse",
      },
    });
    roadMapsContent.map((_, index) => {
      tl.to(`.card${index}`, {
        duration: 0.2,
        x: 0,
      });
    });
  }, [activeSlide, isMobile]);

  return (
    <div className={classes.roadmap} id={ids.Roadmap}>
      <div className={classes.root} ref={containerRef}>
        <div className={classes.container + " adjustResponsive"}>
          <div className={classes.roadmapSec}>
            <div className={classes.Row}>
              <img src={rft} alt="" />
              <h1>RoadMap</h1>
              {!isTablet && <img src={lft} alt="" />}
            </div>
          </div>
          <Grid
            container
            spacing={2}
            className={classes.UnderRoadmap}
            ref={ref}
          >
            {roadMapsContent.map((item, index) => (
              <Grid
                item
                xs={12}
                sm={12}
                md={6}
                lg={3}
                xl={3}
                className={`card${index}`}
                style={{
                  width: "100%",
                  transform: `translateX(350%)`,
                }}
              >
                <RoadMapCard key={index} {...item} />
              </Grid>
            ))}
          </Grid>
          <div className={classes.roadmapMobile}>
            {activeSlide !== Slide.PHASE_1 && (
              <img
                src={rightArrow}
                alt=""
                className={classes.rightArrow}
                onClick={onPrev}
              />
            )}
            <Slider {...settings} ref={sliderRef}>
              {roadMapsContent.map((item, index) => (
                <RoadMapCard key={index} {...item} />
              ))}
            </Slider>
            {activeSlide !== Slide.PHASE_4 && (
              <img
                src={leftArrow}
                alt=""
                className={classes.leftArrow}
                onClick={onNext}
              />
            )}
          </div>
          {isTablet && (
            <div className={classes.lft}>
              <img src={lft} alt="" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Roadmap;
