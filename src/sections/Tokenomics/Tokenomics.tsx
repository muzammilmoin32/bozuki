import React from "react";
import { useStyles } from "./style";
import water from "../../assets/water.png";
import waterCatLogo from "../../assets/watercat.png";
import WaterWave from "react-water-wave";
import waterImage from "../../assets/water image.png";
import waterImageMobile from "../../assets/water image mobile.png";
import { useMediaQuery } from "@mui/material";
import { ids } from "../../utils/constants";

const Tokenomics: React.FC = () => {
  const { classes } = useStyles();
  const sm = useMediaQuery((theme: any) => theme.breakpoints.down("lg"));
  console.log("sm: ", sm);
  return (
    <div className={classes.root} id={ids.Tokenomics}>
      <WaterWave
        interactive={true}
        imageUrl={sm ? waterImageMobile : waterImage}
        updateSize={true}
        className={classes.waterWave}
        style={{
          width: "100%",
          height: "100vh !important",
          backgroundSize: "100% 100%",
          backgroundPosition: "bottom",
          backgroundRepeat: "no-repeat",
        }}
      >
        {({ dropRef }: { dropRef: React.RefObject<HTMLDivElement> }) => (
          <div ref={dropRef} />
        )}
      </WaterWave>
      <div className={`${classes.desktopContainer} adjustResponsive`}>
        <div className={classes.headingContainer}>
          <h1 className={classes.title}>Tokenomics</h1>
          <img src={water} className={classes.water} alt="water" />
        </div>
        <div className={`${classes.propertyContainer}`}>
          <div className={`${classes.div1} div1`}>
            <h1 className={classes.titleparentContainer}>PRESALE 50%</h1>
          </div>
          <div className={`${classes.div2} div2`}>
            <h1 className={classes.titleparentContainer}>LIQUIDITY 30%</h1>
          </div>
          <div className={`${classes.div3} div3`}>
            <h1 className={classes.titleparentContainer}>AIRDROP 10%</h1>
          </div>
          <div className={`${classes.div4} div4`}>
            <h1 className={classes.titleparentContainer}>CEX 10%</h1>
          </div>
        </div>
        <img
          src={waterCatLogo}
          alt="water cat logo"
          className={classes.waterCatLogo}
        />
      </div>
      <div className={classes.mobileContainer}>
        <img src={water} className={classes.waterMobile} alt="water" />
        <div className={classes.mobileContent}>
          <h1
            style={{
              position: "absolute",
              top: "20%",
              left: "50%",
              transform: "translate(-50%, -50%)",
            }}
            className={classes.title}
          >
            Tokenomics
          </h1>
          <div className={classes.propertyContainer}>
            <div className={classes.div1}>
              <h1 className={classes.titleparentContainer}>PRESALE 50%</h1>
            </div>
            <div className={classes.div2}>
              <h1 className={classes.titleparentContainer}>LIQUIDITY 30%</h1>
            </div>
            <div className={classes.div3}>
              <h1 className={classes.titleparentContainer}>AIRDROP 10%</h1>
            </div>
            <div className={classes.div4}>
              <h1 className={classes.titleparentContainer}>CEX 10%</h1>
            </div>
          </div>
        </div>
        <img
          src={waterCatLogo}
          alt="water cat logo"
          className={classes.waterCatLogo}
        />
      </div>
    </div>
  );
};

export default Tokenomics;
