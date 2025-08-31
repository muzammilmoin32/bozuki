import React, { useState } from "react";
import { useStyles } from "./style.ts";
import HTMLFlipBook from "react-pageflip";
import Page1 from "../../assets/whitepaper/Page 1.png";
import Page2 from "../../assets/whitepaper/Page 2.png";
import Page3 from "../../assets/whitepaper/Page 3.png";
import Page4 from "../../assets/whitepaper/Page 4.png";
import Page5 from "../../assets/whitepaper/Page 5.png";
import Page6 from "../../assets/whitepaper/Page 6.png";
import Page7 from "../../assets/whitepaper/Page 7.png";
import Page8 from "../../assets/whitepaper/Page 8.png";
import EarthCat from "../../assets/earthcat.png";
import { useMediaQuery } from "@mui/material";
import theme from "../../utils/theme.ts";
import { ids } from "../../utils/constants.ts";

const WhitePaper: React.FC = () => {
  const { classes } = useStyles();
  const [isReading, setIsReading] = useState(false);
  const notLarge = useMediaQuery(theme.breakpoints.down("lg"));
  const isMobile = useMediaQuery("(max-width:1024px)");

  return (
    <div
      className={classes.root}
      id={ids.Whitepaper}
      onClick={isReading ? () => setIsReading(false) : undefined}
    >
      <div className={"adjustResponsive"}>
        <h1 className={classes.heading}>ROARING ORIGIN SCRIPTURES,</h1>
        <h2 className={classes.subHeading}>(WHITEPAPER)</h2>
      </div>
      <img
        src={EarthCat}
        alt="earth cat"
        className={classes.earthCat + " " + "adjustResponsive"}
      />
      <div className={classes.placeholder}></div>
      <div
        className={`${classes.bookContainer} ${
          isReading ? classes.center : ""
        } adjustResponsive `}
        onClick={(e) => e.stopPropagation()}
      >
        <p
          className={classes.clickHear}
          onClick={() => setIsReading(true)}
          style={{
            display: isReading ? "none" : "block",
            cursor: "pointer",
          }}
        >
          Click Here
        </p>
        <div className={classes.wrapper}>
          {/* @ts-ignore */}
          <HTMLFlipBook
            width={notLarge ? (isMobile ? 300 : 300) : 400}
            height={notLarge ? (isMobile ? 400 : 400) : 620}
            size={isMobile ? "fixed" : "stretch"}
          >
            <img src={Page1} alt="page1" />
            <img src={Page2} alt="page2" className={classes.bookPage2} />
            <img src={Page3} alt="page3" />
            <img src={Page4} alt="page4" />
            <img src={Page5} alt="page5" />
            <img src={Page6} alt="page6" />
            <img src={Page7} alt="page7" />
            <img src={Page8} alt="page8" />
          </HTMLFlipBook>
        </div>
      </div>
    </div>
  );
};

export default WhitePaper;
