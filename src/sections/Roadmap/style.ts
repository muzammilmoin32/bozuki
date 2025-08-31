import { makeStyles } from "../../utils/theme";
import bg from "../../assets/roadMap.png";
import kingdom from "../../assets/roadMapKingdom.png";
import mobilebg from "../../assets/mobilebg.png";

export const useStyles = makeStyles()((theme) => ({
  roadmap: {
    height: "800vh",
    [theme.breakpoints.down("sm")]: {
      height: "100%",
    },
  },
  root: {
    width: "100%",
    minHeight: "100vh",
    backgroundImage: `url(${kingdom}),url(${bg})`,
    backgroundRepeat: "no-repeat",
    backgroundSize: "contain,cover",
    backgroundPosition: "right,center",
    padding: "160px 0 0 0px",
    [theme.breakpoints.down(1800)]: {
      padding: "60px 0 120px 0px",
    },
    [theme.breakpoints.down("sm")]: {
      backgroundImage: `url(${mobilebg})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      padding: "60px 0 80px 0px",
    },
  },
  container: {
    margin: "0 auto",
  },
  roadmapSec: {
    color: "#fff",
    fontSize: "6rem",
    fontFamily: '"kojiro"',
    fontWeight: "100",
    letterSpacing: "4px",
    "& h1": {},
  },
  Row: {
    display: "flex",
    position: "relative",
    justifyContent: "space-around",
    [theme.breakpoints.down(1000)]: {
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      "& :nth-child(3)": {
        // display: "none",
      },
      "& img": {
        width: "30%",
      },
    },
    "& h1": {
      [theme.breakpoints.down("md")]: {
        fontSize: "4rem",
      },
    },
  },
  UnderRoadmap: {
    // display: "flex",
    // justifyContent: "space-between",
    padding: "100px",

    [theme.breakpoints.down(1800)]: {
      padding: "15px 80px",
      // gap: "40px",
    },

    // [theme.breakpoints.down(1560)]: {
    //   flexDirection: "column",
    //   justifyContent: "center",
    // },

    [theme.breakpoints.down("sm")]: {
      padding: "15px",
      display: "none",
    },
  },
  roadmapMobile: {
    display: "none",
    [theme.breakpoints.down("sm")]: {
      display: "block",
      padding: "15px 0px",
      width: "100%",
      marginBottom: "80px",
      position: "relative",
    },
  },

  leftArrow: {
    zIndex: 21312,
    position: "absolute",
    right: "5%",
    top: "55%",
  },
  rightArrow: {
    zIndex: 21312,
    position: "absolute",
    left: "5%",
    top: "55%",
  },
  lft: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
  },
  dot: {
    width: "15px",
    height: "15px",
    borderRadius: "50%",
    background: "#d6d6d6",
    border: "1px solid black",
  },
  dotActive: {
    background: theme.palette.primary.main,
  },
}));
