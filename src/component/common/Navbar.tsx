import { Box, Grid, Theme, useMediaQuery } from "@mui/material";
import Button from "@mui/material/Button";
import Drawer from "@mui/material/Drawer";
import React, { useState } from "react";
// import List from "@mui/material/List";
// import ListItem from "@mui/material/ListItem";
// import ListItemText from "@mui/material/ListItemText";
import { useWallet } from "@solana/wallet-adapter-react";
import * as UiAdapter from "@solana/wallet-adapter-react-ui";
import "@solana/wallet-adapter-react-ui/styles.css";
import vector from "../../assets/icons/Vector.png";
import icon from "../../assets/icons/icon.png";
import instagram from "../../assets/icons/instagram.png";
import pinkSaleIcon from "../../assets/icons/pinkSaleIcon.png";
import tlg from "../../assets/icons/tlg.png";
import twitterIcon from "../../assets/icons/twitterIcon (2).png";
import logo from "../../assets/logo.png";
import {
  contractAddress,
  dexToolLink,
  instagramLink,
  navLink,
  pniksaleLink,
  radiumLink,
  telegramLink,
  twitterLink
} from "../../utils/constants";
import { makeStyles } from "../../utils/theme";

const useStyles = makeStyles()((theme) => ({
  appBar: {
    backgroundSize: "cover",
    position: "absolute",
    top: 0,

    backgroundRepeat: "no-repeat",
    padding: "2rem 1rem",
    zIndex: 1000,
    width: "100%",
    color: theme.palette.primary.contrastText,
  },
  toolbar: {
    display: "flex",
    justifyContent: "space-between",
    width: "100%",
  },
  logo: {
    display: "flex",
    alignItems: "center",
  },
  logoImage: {
    marginRight: "10px",
  },
  menu: {
    display: "flex",
    gap: "20px",
  },
  menuItems: {
    fontSize: "1.2rem",
    letterSpacing: "2px",
  },
  menuButton: {
    color: "white",
    border: `2px solid #fff`,
    padding: "10px 18px",
    borderRadius: "4px",
    fontSize: "1.2rem",
    cursor: "pointer",
    fontFamily: "kojiro",
    textTransform: "uppercase",
    fontWeight: 400,
  },
  drawer: {
    marginTop: "2rem",
    color: "white",
  },

  arrowCotainer: {
    display: "flex",
    justifyContent: "flex-end",
    alignItems: "center",
    cursor: "pointer",
  },
  crossArrow: {
    color: "#ffff",
    fontSize: "1.5rem",
    border: "1px solid #fff",
    fontFamily: "Kojiro",
    padding: "10px 15px",
    borderRadius: "10%",
  },
  menuList: {
    color: "white",
    paddingTop: "3rem",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    flexDirection: "column",
    gap: "10px",
    fontSize: "2rem",
    fontFamily: "kojiro",
    fontWeight: 400,
    textTransform: "uppercase",
    cursor: "pointer",
    letterSpacing: "1px",

    "& .connectWallet": {
      color: "#FBB500",
    },
  },
  socialIconContainer: {
    width: "100%",
    paddingTop: "2rem",
  },
  addressInput: {
    backgroundColor: `${theme.palette.primary.contrastText} !important`,
    boxShadow: "0px 4px 1px #ded7d1 !important",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "0px 20px",
    gap: "10px",
    fontFamily: "Outfit",
    "& svg": {},
  },
  socialIcon: {
    width: "100%",
    height: "50px",
    borderRadius: "12px",
    boxShadow: "4px 4px 4px #5c0a0a",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "10px",
    backgroundColor: "#e83030",
    cursor: "pointer",
    p: {
      color: "#fff",
      fontSize: "0.7rem",
      textTransform: "uppercase",
      letterSpacing: "0.5px",
      fontFamily: "Outfit",
    },

    "& img": {
      width: "30px",
      aspectRatio: "1/1",
      objectFit: "contain",
    },
  },
}));

const Header: React.FC = () => {
  const { classes } = useStyles();
  const [copied, setCopied] = useState(false);
  const { publicKey, connected } = useWallet();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const isSmallScreen = useMediaQuery((theme: Theme) =>
    theme.breakpoints.down(905)
  );

  const toggleDrawer =
    (open: boolean) => (event: React.KeyboardEvent | React.MouseEvent) => {
      if (
        event.type === "keydown" &&
        ((event as React.KeyboardEvent).key === "Tab" ||
          (event as React.KeyboardEvent).key === "Shift")
      ) {
        return;
      }
      setDrawerOpen(open);
    };
  const handleScroll = (id: string) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };
  return (
    <>
      <Box className={classes.appBar}>
        <Box className={classes.toolbar}>
          <img src={logo} alt="Roaring Meow" className={classes.logoImage} />
          {isSmallScreen ? (
            <div onClick={toggleDrawer(true)} className={classes.menuButton}>
              Menu
            </div>
          ) : (
            <>
              <div className={classes.menu}>
                {navLink.map(({ id, name }, index) => (
                  <Button
                    key={index}
                    onClick={() => handleScroll(id)}
                    color="inherit"
                    className={classes.menuItems}
                  >
                    {name}
                  </Button>
                ))}
              </div>

              {connected ? (
                <UiAdapter.WalletMultiButton
                  className={classes.menuItems}
                  style={{
                    backgroundColor: "transparent",
                    fontFamily: "Kojiro",
                    fontWeight: 500,
                    fontSize: "1.2rem",
                  }}
                >
                  {`${publicKey?.toString().substring(0, 4)}...${publicKey
                    ?.toString()
                    .substring(0, 4)}`}
                </UiAdapter.WalletMultiButton>
              ) : (
                <UiAdapter.WalletMultiButton
                  className={classes.menuItems}
                  style={{
                    backgroundColor: "transparent",
                    fontFamily: "Kojiro",
                    fontWeight: 500,
                    fontSize: "1.2rem",
                    textTransform: "uppercase",
                    letterSpacing: "2px",
                  }}
                >
                  Connect Wallet
                </UiAdapter.WalletMultiButton>
              )}
            </>
          )}
        </Box>
      </Box>
      <Drawer
        anchor="right"
        open={drawerOpen}
        onClose={toggleDrawer(false)}
        sx={{
          "& .MuiDrawer-paper": {
            background: "#000000",
            width: 320,
            padding: "25px 30px",
          },
        }}
      >
        <div className={classes.arrowCotainer} onClick={toggleDrawer(false)}>
          <div className={classes.crossArrow}>X</div>
        </div>
        <div className={classes.menuList}>
          {navLink.map(({ id, name }, index) => (
            <p
              key={index}
              onClick={() => {
                handleScroll(id);
                setDrawerOpen(false);
              }}
              color="inherit"
              className={classes.menuItems}
            >
              {name}
            </p>
          ))}
          {connected ? (
            <UiAdapter.WalletMultiButton
              className={classes.menuItems}
              style={{
                backgroundColor: "transparent",
                fontFamily: "Kojiro",
                fontWeight: 400,
                fontSize: "2rem",
                color: "#FBB500",
              }}
            >
              {`${publicKey?.toString().substring(0, 4)}...${publicKey
                ?.toString()
                .substring(0, 4)}`}
            </UiAdapter.WalletMultiButton>
          ) : (
            <UiAdapter.WalletMultiButton
              className={classes.menuItems}
              style={{
                backgroundColor: "transparent",
                fontFamily: "Kojiro",
                fontWeight: 400,
                fontSize: "2rem",
                color: "#FBB500",
                textTransform: "uppercase",
              }}
            >
              Connect Wallet
            </UiAdapter.WalletMultiButton>
          )}
        </div>
        <div className={classes.socialIconContainer}>
          <Grid container spacing={2}>
            <Grid item xs={3}>
              <div
                className={classes.socialIcon}
                onClick={() => window.open(twitterLink, "target")}
              >
                <img src={twitterIcon} alt="twitterIcon" />
              </div>{" "}
            </Grid>
            <Grid item xs={3}>
              <div
                className={classes.socialIcon}
                onClick={() => window.open(radiumLink, "target")}
              >
                <img src={icon} alt="icon" />
              </div>{" "}
            </Grid>
            <Grid item xs={3}>
              <div
                className={classes.socialIcon}
                onClick={() => window.open(dexToolLink, "target")}
              >
                <img src={vector} alt="vector" />
              </div>{" "}
            </Grid>
            <Grid item xs={3}>
              <div
                className={classes.socialIcon}
                onClick={() => window.open(instagramLink, "target")}
              >
                <img src={instagram} alt="instagram" />
              </div>{" "}
            </Grid>
            <Grid item xs={6}>
              <div
                className={classes.socialIcon}
                onClick={() => window.open(telegramLink, "target")}
              >
                <img src={tlg} alt="tlg" />
                <p>Telegram</p>
              </div>{" "}
            </Grid>
            <Grid item xs={6}>
              <div
                className={classes.socialIcon}
                onClick={() => window.open(pniksaleLink, "target")}
              >
                <img src={pinkSaleIcon} alt="pinkSaleIcon" />
                <p>Presale</p>
              </div>{" "}
            </Grid>
            <Grid item xs={12}>
              <div className={`${classes.socialIcon} ${classes.addressInput}`}>
                {copied ? (
                  <svg
                    width="97px"
                    height="97px"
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
                  {contractAddress.substring(0, 20)}
                  ...
                </div>
              </div>
            </Grid>
          </Grid>
        </div>
      </Drawer>
    </>
  );
};

export default Header;
