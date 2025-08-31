import React, { useRef, useState } from "react";
import { useStyles } from "./style.ts";
import { Swiper, SwiperRef, SwiperSlide } from "swiper/react";
// import "swiper/swiper-bundle.min.css";
import "swiper/css";
import "swiper/css/pagination";
import { ids, nftData } from "../../utils/constants.ts";
import { useMediaQuery } from "@mui/material";
import RightArrow from "../../assets/leftArrow.svg";
import LeftArrow from "../../assets/rightArrow.svg";

const LastSection: React.FC = () => {
  const { classes } = useStyles();
  const swiperRef = useRef<SwiperRef | null>(null);
  const leftArrowRef = useRef<HTMLImageElement | null>(null);
  const rightArrowRef = useRef<HTMLImageElement | null>(null);
  const isMobile = useMediaQuery("(max-width:1024px)");
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleSlideChange = (index: number) => {
    swiperRef.current?.swiper.slideTo(index);
  };

  const handleNext = () => {
    swiperRef.current?.swiper.slideNext();
  };

  const handlePrev = () => {
    swiperRef.current?.swiper.slidePrev();
  };

  return (
    <div className={classes.root} id={ids.NFTs}>
      <div className={classes.swiperContainer}>
        <img
          ref={leftArrowRef}
          src={LeftArrow}
          alt="go left"
          className={classes.leftArrow}
          style={currentIndex === 0 ? { opacity: 0 } : undefined}
          onClick={handlePrev}
        />
        <Swiper
          ref={swiperRef}
          className={classes.swiper}
          spaceBetween={50}
          slidesPerView={1}
          navigation={{
            nextEl: rightArrowRef.current,
            prevEl: leftArrowRef.current,
          }}
          onChange={(e) => console.log(e)}
          onSwiper={(swiper) => {
            swiper.on("slideChange", (swiper) => {
              setCurrentIndex(swiper.activeIndex);
            });
          }}
        >
          {nftData.map((slide) => (
            <SwiperSlide
              key={slide.titile}
              style={{ backgroundColor: slide.color }}
            >
              <div className={classes.slide}>
                <img src={slide.image} className={classes.image} />
                <div className={classes.details}>
                  <h2 className={classes.heading}>{slide.titile}</h2>
                  <div className={classes.tags}>
                    {slide.tags.map((line, index) => (
                      <p key={index}>{line}</p>
                    ))}
                  </div>
                  <p className={classes.description}>{slide.description}</p>
                  <div className={classes.properties}>
                    {slide.propeties.map(({ name, value }) => (
                      <div key={name} className={classes.item}>
                        <p className={classes.propertyName}>{name}</p>
                        <p className={classes.propertyValue}>{value}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
        <img
          ref={rightArrowRef}
          src={RightArrow}
          alt="go right"
          className={classes.rightArrow}
          style={
            currentIndex === nftData.length - 1 ? { opacity: 0 } : undefined
          }
          onClick={handleNext}
        />
      </div>
      <div className={classes.catNav}>
        {nftData.map((nft, index) =>
          isMobile ? (
            <div
              key={nft.titile}
              className={`${classes.navDot} ${
                index === currentIndex ? "active" : ""
              }`}
              style={{ backgroundColor: nft.color }}
              onClick={() => handleSlideChange(index)}
            ></div>
          ) : (
            <div
              className={`${classes.navItem} ${
                index === currentIndex ? "active" : ""
              }`}
              onClick={() => handleSlideChange(index)}
            >
              <img src={nft.image} alt={nft.titile} />
              <p>{nft.titile}</p>
            </div>
          )
        )}
      </div>
    </div>
  );
};

export default LastSection;
