import { makeStyles } from "../../utils/theme";
import bg from "../../assets/background.png";
import mobileBg from "../../assets/mobileheroBg.png";

export const useStyles = makeStyles()((theme) => ({
  root: {
    width: "100%",
    minHeight: "100vh",
    background: `url(${bg})`,
    backgroundRepeat: "no-repeat",
    backgroundSize: "100% 100%,cover",
    backgroundPosition: "center",
    position: "relative",
    display: "flex",
    justifyContent: "flex-end",
    padding: "30px 10px",
    alignItems: "center",
    gap: "40%",
    flexDirection: "column",

    [theme.breakpoints.down("sm")]: {
      background: `url(${mobileBg})`,
      minHeight: "80vh",
    },
  },
  wrapper: {
    width: "100%",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "20px 20px 10px 50px",
    position: "relative",
    margin: "auto",
    minHeight: "500px",
    zIndex: 99,
    [theme.breakpoints.down("md")]: {
      flexDirection: "column",
      padding: "50px 12px 10px 12px",
    },
    [theme.breakpoints.down(1600)]: {
      zoom: "80%",
    },
  },
  content: {
    padding: "10px",
    width: "100%",
    maxWidth: "800px",
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    flexDirection: "column",
    gap: "20px",
    color: theme.palette.primary.contrastText,
    "& p": {
      fontFamily: "Outfit",
    },
    "& h1": {
      fontWeight: "bold",
      fontSize: "8rem",
      textShadow: "2px 2px 4px rgba(0, 0, 0, 0.5)",
      letterSpacing: "3px",
      lineHeight: "90%",

      [theme.breakpoints.down("md")]: {
        fontSize: "4rem",
      },
      [theme.breakpoints.down("sm")]: {
        position: "relative",
        marginTop: "50px",
      },
    },
  },
  fireCat: {
    right: "10%",
    width: "100%",
    top: "50%",
    margin: "auto",
    zIndex: 99,
    [theme.breakpoints.down("sm")]: {
      height: "300px",
      width: "200px",
    },
  },
  fire: {
    marginLeft: "20%",
    width: "13%",
    [theme.breakpoints.down("sm")]: {
      position: "absolute",
      right: "38%",
      top: "17%",
      width: "18%",
    },
  },
  actinArea: {
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    flexDirection: "column",
    gap: "5px",
    [theme.breakpoints.down("md")]: {
      margin: "0 auto",
    },
    "& img": {
      width: "100%",
      cursor: "pointer",
      maxWidth: "340px",

      "&:hover": {
        opacity: 0.8,
      },
    },
  },

  socialIconContainer: {
    [theme.breakpoints.down("md")]: {
      display: "none",
    },
    [theme.breakpoints.down(1600)]: {
      zoom: "80%",
    },
    width: "100%",
    maxWidth: "1000px",
    margin: "0 auto",
  },
  addressInput: {
    backgroundColor: `${theme.palette.primary.contrastText} !important`,
    boxShadow: "4px 4px 1px #ded7d1 !important",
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
    boxShadow: "4px 4px 1px rgba(0, 0, 0, 5)",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#e83030",
    cursor: "pointer",

    "&:hover": {
      opacity: 0.9,
      backgroundColor: "#5a232b",
      transition: "all 0.3s ease-in-out",
    },

    "& img": {
      width: "30px",
      aspectRatio: "1/1",
      objectFit: "contain",
    },
  },
  fireGif: {
    position: "absolute",
    top: "-11%",
    left: "40%",
    transform: "translateX(-50%)",
    width: "100%",
    [theme.breakpoints.down("sm")]: {
      top: "12%",
      left: "9%",
    },
  },
  fireGif2: {
    position: "absolute",
    top: "-9%",
    right: "-83%",
    transform: "translateX(-50%) scale(0.5)",
    width: "100%",
    [theme.breakpoints.down("sm")]: {
      top: "-1%",
      right: "-94%",
    },
  },
  ember1: {
    position: "absolute",
    top: "19% !important",
    left: "-16% !important",
    width: "106% !important",
    height: "114% !important",
    [theme.breakpoints.down("sm")]: {
      top: "14% !important",
      left: "-46% !important",
    },
  },
  ember2: {
    position: "absolute",
    top: "3% !important",
    left: "30% !important",
    width: "106% !important",
    height: "114% !important",
    [theme.breakpoints.down("sm")]: {
      top: "-13% !important",
      left: "50% !important",
    },
  },
}));
