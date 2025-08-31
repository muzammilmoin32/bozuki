import React, { useState } from "react";
import { useStyles } from "./style";
import Typography from "@mui/material/Typography";
import clanBtn from "../../assets/joinClan.png";
import pinksale from "../../assets/pinksale (1).png";
import fire from "../../assets/fire.png";
import fireCat from "../../assets/fireCat.png";
import { Grid, Theme, useMediaQuery } from "@mui/material";
import fireCatmobile from "../../assets/fireCatmbile.png";
import pinkSaleIcon from "../../assets/icons/pinkSaleIcon.png";
import vector from "../../assets/icons/Vector.png";
import instagram from "../../assets/icons/instagram.png";
import icon from "../../assets/icons/icon.png";
import twitterIcon from "../../assets/icons/twitterIcon (2).png";
import tlg from "../../assets/icons/tlg.png";
import EmberPericlesEffect from "../../component/common/EmberPerticleEffect";
import fireGif from "../../assets/firegifRed.gif";
import Header from "../../component/common/Navbar";
import {
  contractAddress,
  dexToolLink,
  ids,
  instagramLink,
  pniksaleLink,
  radiumLink,
  telegramLink,
  twitterLink,
} from "../../utils/constants";

const MainSection: React.FC = () => {
  const { classes } = useStyles();
  const [copied, setCopied] = useState(false);
  const isSmallScreen = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down(905)
  );

  return (
    <div className={classes.root} id={ids.Home}>
      <Header />
      <div className={classes.wrapper}>
        <div className={`${classes.content} adjustResponsive`}>
          <img className={classes.fire} src={fire} alt="fire element" />
          <Typography variant="h1">
            THE ROARING
            <br /> FELINE FRIENDS
          </Typography>
          <Typography variant="body1">
            From Roaring Meows to World Domination, get involved on their
            journey from Beta bottom meowers into alpha Roaring Meows through
            the Solana Network.
          </Typography>
          <div className={classes.actinArea}>
            <img src={clanBtn} alt=" join Clan" />
            <img src={pinksale} alt=" pink Sale" />
          </div>
        </div>
        <span
          style={{
            position: "relative",
            margin: "auto",
            overflow: "hidden",
          }}
          className={"adjustResponsive"}
        >
          <EmberPericlesEffect className={classes.ember1} />
          <img
            className={classes.fireGif}
            style={{ opacity: "0.8" }}
            src={fireGif}
            alt="fire element"
          />
          <img
            className={classes.fireGif2}
            src={fireGif}
            style={{ opacity: "0.8" }}
            alt="fire element"
          />
          <img
            src={isSmallScreen ? fireCatmobile : fireCat}
            className={classes.fireCat}
            alt=" fire Cat"
          />
          <EmberPericlesEffect className={classes.ember2} />
        </span>
      </div>
      <div className={classes.socialIconContainer}>
        <Grid container spacing={2}>
          <Grid item lg={4}>
            <div className={`${classes.socialIcon} ${classes.addressInput}`}>
              {copied ? (
                <svg
                  width="64px"
                  height="64px"
                  viewBox="0 -0.5 25 25"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
                  <g
                    id="SVGRepo_tracerCarrier"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  ></g>
                  <g id="SVGRepo_iconCarrier">
                    {" "}
                    <path
                      d="M5.03033 11.4697C4.73744 11.1768 4.26256 11.1768 3.96967 11.4697C3.67678 11.7626 3.67678 12.2374 3.96967 12.5303L5.03033 11.4697ZM8.5 16L7.96967 16.5303C8.26256 16.8232 8.73744 16.8232 9.03033 16.5303L8.5 16ZM17.0303 8.53033C17.3232 8.23744 17.3232 7.76256 17.0303 7.46967C16.7374 7.17678 16.2626 7.17678 15.9697 7.46967L17.0303 8.53033ZM9.03033 11.4697C8.73744 11.1768 8.26256 11.1768 7.96967 11.4697C7.67678 11.7626 7.67678 12.2374 7.96967 12.5303L9.03033 11.4697ZM12.5 16L11.9697 16.5303C12.2626 16.8232 12.7374 16.8232 13.0303 16.5303L12.5 16ZM21.0303 8.53033C21.3232 8.23744 21.3232 7.76256 21.0303 7.46967C20.7374 7.17678 20.2626 7.17678 19.9697 7.46967L21.0303 8.53033ZM3.96967 12.5303L7.96967 16.5303L9.03033 15.4697L5.03033 11.4697L3.96967 12.5303ZM9.03033 16.5303L17.0303 8.53033L15.9697 7.46967L7.96967 15.4697L9.03033 16.5303ZM7.96967 12.5303L11.9697 16.5303L13.0303 15.4697L9.03033 11.4697L7.96967 12.5303ZM13.0303 16.5303L21.0303 8.53033L19.9697 7.46967L11.9697 15.4697L13.0303 16.5303Z"
                      fill="#000000"
                    ></path>{" "}
                  </g>
                </svg>
              ) : (
                <svg
                  onClick={() => {
                    setCopied(true);
                    navigator.clipboard.writeText(contractAddress);
                    setTimeout(() => {
                      setCopied(false);
                    }, 1000);
                  }}
                  width="35"
                  height="36"
                  viewBox="0 0 35 36"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M10.1269 27.6C6.37408 27.5806 4.34176 27.4262 3.016 26.1968C1.5 24.7907 1.5 22.5277 1.5 18.0018L1.5 11.601C1.5 7.07507 1.5 4.81208 3.016 3.40605C4.53216 2 6.97216 2 11.8523 2L13.5776 2C18.4578 2 20.8978 2 22.4138 3.40605C23.5203 4.43224 23.8192 5.91491 23.9 8.40069M33.5 24.4V18C33.5 13.4745 33.5 11.2118 31.986 9.80589C30.4719 8.4 28.0351 8.4 23.1615 8.4H21.4385C16.5648 8.4 14.128 8.4 12.6141 9.80589C11.1 11.2118 11.1 13.4745 11.1 18V24.4C11.1 28.9254 11.1 31.1882 12.6141 32.5941C14.128 34 16.5648 34 21.4385 34H23.1615C28.0351 34 30.4719 34 31.986 32.5941C33.5 31.1882 33.5 28.9254 33.5 24.4Z"
                    stroke="black"
                    stroke-width="3"
                  />
                </svg>
              )}
              <div>
                {contractAddress.substring(0, 25)}
                ...
              </div>
            </div>
          </Grid>
          <Grid item lg={2}>
            <div
              className={classes.socialIcon}
              onClick={() => window.open(telegramLink, "target")}
            >
              <img src={tlg} alt="tlg" />
            </div>{" "}
          </Grid>
          <Grid item lg={2}>
            <div
              className={classes.socialIcon}
              onClick={() => window.open(pniksaleLink, "target")}
            >
              <img src={pinkSaleIcon} alt="pinkSaleIcon" />
            </div>{" "}
          </Grid>
          <Grid item lg={1}>
            <div
              className={classes.socialIcon}
              onClick={() => window.open(twitterLink, "target")}
            >
              <img src={twitterIcon} alt="twitterIcon" />
            </div>{" "}
          </Grid>
          <Grid item lg={1}>
            <div
              className={classes.socialIcon}
              onClick={() => window.open(instagramLink, "target")}
            >
              <img src={instagram} alt="instagram" />
            </div>{" "}
          </Grid>
          <Grid item lg={1}>
            <div
              className={classes.socialIcon}
              onClick={() => window.open(dexToolLink, "target")}
            >
              <img src={vector} alt="vector" />
            </div>{" "}
          </Grid>
          <Grid item lg={1}>
            <div
              className={classes.socialIcon}
              onClick={() => window.open(radiumLink, "target")}
            >
              <img src={icon} alt="icon" />
            </div>{" "}
          </Grid>
        </Grid>
      </div>
    </div>
  );
};

export default MainSection;
