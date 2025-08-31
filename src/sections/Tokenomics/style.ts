import { makeStyles } from "../../utils/theme";

export const useStyles = makeStyles()((theme) => ({
  root: {
    width: "100%",
    // background: `url(${kingdom}),url(${overlay})`,
    // background: `url(${kingdom})`,
    height: "100vh",
    // minHeight: "100vh",
    backgroundRepeat: "no-repeat",
    backgroundSize: "100% 100%,cover",
    backgroundPosition: "center,center",
    padding: "6rem 3rem",
    position: "relative",
    overflow: "hidden",
    [theme.breakpoints.down(880)]: {
      padding: "2rem 1rem",
      minHeight: "100vh",
      height: "100%",
      backgroundSize: "100% 35%,cover",
      backgroundPosition: "bottom,center",
    },
  },
  waterWave: {
    position: "absolute",
    top: 0,
    left: 0,
    height: "100% !important",
    width: "100% !important",
    zIndex: 0,
    // [theme.breakpoints.down("xs")]: {
    //   height: "130vh !important",
    // },
    [theme.breakpoints.down(500)]: {
      "& canvas": {
        height: "137vh !important",
      },
    },
    [theme.breakpoints.down("sm")]: {
      "& canvas": {
        objectFit: "cover",
        // height: "138vh",
        height: "100vh",
        width: "100vw",
      },
    },
  },
  content: {
    position: "relative",
    zIndex: 1,
  },
  desktopContainer: {
    [theme.breakpoints.down(880)]: {
      display: "none",
    },
  },
  water: {
    [theme.breakpoints.down(880)]: {
      marginBottom: "2rem",
    },
  },
  headingContainer: {
    position: "absolute",
    top: "10%",
    left: "3%",
    zIndex: 1,
  },
  title: {
    fontSize: "8rem",
    fontFamily: "Kojiro",
    color: "#ffff",
    letterSpacing: "7px",
    textTransform: "uppercase",
    fontWeight: "700",
    lineHeight: "70%",
    [theme.breakpoints.down(1800)]: {
      fontSize: "6rem",
    },

    [theme.breakpoints.down(590)]: {
      fontSize: "4rem",
      textAlign: "center",
    },

    [theme.breakpoints.down(450)]: {
      fontSize: "3rem",
      textAlign: "center",
    },
  },

  propertyContainer: {
    height: "650px",
    width: "700px",
    display: "grid",
    gridTemplateColumns: "repeat(12, 1fr)",
    gridTemplateRows: "repeat(7, 1fr)",
    gridColumnGap: "0px",
    gridRowGap: "0px",
    position: "absolute",
    left: "60%",
    transform: "translateX(-60%)",
    top: "20%",
    cursor: "pointer",
    "&:hover .div1": {
      transform: "translate(0, -5%)",
    },
    "&:hover .div2": {
      transform: "translate(-5%, 5%)",
    },

    "&:hover .div3": {
      transform: "translate(5%, 5%)",
    },
    "&:hover .div4": {
      transform: "translate(5%,20%)",
    },

    [theme.breakpoints.down(1800)]: {
      height: "500px",
      width: "550px",
      top: "25%",
    },

    [theme.breakpoints.down(880)]: {
      position: "relative",
      marginTop: "1rem",
      left: "auto",
      transform: "translateX(0px)",
      "&:hover": {
        transform: "none",
      },
    },
    [theme.breakpoints.down(590)]: {
      height: "400px",
      width: "450px",
    },

    [theme.breakpoints.down(450)]: {
      height: "340px",
      width: "360px",
    },
    [theme.breakpoints.down(375)]: {
      zoom: "0.9",
    },
  },
  div1: {
    gridArea: "1 / 1 / 4 / 13",
    background: "#F95192",
    borderTopLeftRadius: "4rem",
    borderTopRightRadius: "4rem",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    transition: "transform 0.3s ease-in-out",

    [theme.breakpoints.down(880)]: {
      borderBottom: "0.3rem solid #000",
    },
  },
  div2: {
    gridArea: "4 / 1 / 8 / 8",
    background: "#59B2FF",
    borderBottomLeftRadius: "4rem",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    transition: "transform 0.3s ease-in-out",

    [theme.breakpoints.down(880)]: {
      borderRight: "0.3rem solid #000",
    },
  },
  div3: {
    gridArea: "4 / 8 / 6 / 13",
    background: "#9A7560",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    transition: "transform 0.3s ease-in-out",

    [theme.breakpoints.down(880)]: {
      borderBottom: "0.3rem solid #000",
    },
  },
  div4: {
    gridArea: "6 / 8 / 8 / 13",
    background: "#F1FAF2",
    borderBottomRightRadius: "4rem",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    transition: "transform 0.3s ease-in-out",
  },
  waterCatLogo: {
    position: "absolute",
    bottom: "3%",
    left: "0",

    [theme.breakpoints.down(1800)]: {
      height: "200px",
      left: "2%",
    },

    [theme.breakpoints.down(880)]: {
      position: "relative",
      height: "auto",
    },
  },
  titleparentContainer: {
    fontSize: "2.5rem",
    fontFamily: "Kojiro",
    letterSpacing: "3px",
    fontWeight: "700",
    lineHeight: "70%",

    [theme.breakpoints.down(1800)]: {
      fontSize: "2rem",
    },

    [theme.breakpoints.down(580)]: {
      fontSize: "1.5rem",
    },

    [theme.breakpoints.down(450)]: {
      fontSize: "20px",
    },
  },
  mobileContainer: {
    display: "none",
    [theme.breakpoints.down(880)]: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      flexDirection: "column",
    },
  },
  mobileContent: {
    marginTop: "209px",
    //   position: "absolute",
    //   left: "50%",
    //   top: "4%",
    //   zIndex: 99,
    //   transform: "translate(-50%,-50%)",
  },
  waterMobile: {
    left: "50%",
    transform: "translate(-50%,-50%)",
    position: "absolute",
    top: "9%",
  },
}));
