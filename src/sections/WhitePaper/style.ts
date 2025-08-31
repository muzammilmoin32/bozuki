import { makeStyles } from "../../utils/theme";
import bg from "../../assets/whitepaperbg.png";
import BookCover from "../../assets/whitepaper/Book Cover.png";

export const useStyles = makeStyles()(() => ({
  root: {
    position: "relative",
    width: "100%",
    height: "100vh",
    backgroundColor: "#7D604F",
    fontFamily: "Kojiro",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    overflow: "hidden", // Ensure no overflow issues
    padding: "120px 24px",
    "&::before": {
      content: '""',
      position: "absolute",
      top: 0,
      left: 0,
      width: "100%",
      height: "100%",
      backgroundImage: `url(${bg})`,
      backgroundSize: "cover",
      opacity: 0.3, // 30% opacity
      zIndex: 1,
      animation: "EarthQuake 1s infinite",
    },
    "@media (max-width: 1024px)": {
      justifyContent: "space-between",
    },
    "@media (max-width: 768px)": {
      padding: "48px 24px",
    },
  },
  heading: {
    fontSize: "6rem",
    letterSpacing: 4,
    textAlign: "center",
    "@media (max-width: 1200px)": {
      fontSize: "5rem",
    },
    "@media (max-width: 1024px)": {
      fontSize: "3rem",
    },
    "@media (max-width: 768px)": {
      fontSize: "2.5rem",
    },
  },
  subHeading: {
    fontSize: "4rem",
    letterSpacing: 3,
    textAlign: "center",
    "@media (max-width: 1200px)": {
      fontSize: "3rem",
    },
    "@media (max-width: 1024px)": {
      fontSize: "1.5rem",
    },
    "@media (max-width: 768px)": {
      fontSize: "1rem",
    },
  },
  earthCat: {
    position: "absolute",
    bottom: 0,
    right: 0,
    zIndex: 100,
    width: 360,
    "@media (max-width: 1200px)": {
      width: 280,
    },
    "@media (max-width: 1024px)": {
      position: "static",
      width: 240,
    },
  },
  placeholder: {
    display: "absolute",
    "@media (max-width: 1024px)": {
      display: "block",
    },
  },
  bookContainer: {
    position: "absolute",
    top: "65%",
    left: "-5%",
    transform: "rotate(15deg)",
    width: "866px",
    height: "695px",
    background: `url(${BookCover})`,
    backgroundRepeat: "no-repeat",
    backgroundSize: "100% 100%",
    zIndex: 100,
    padding: "48px 48px 28px 20px",
    transition: "all linear 0.2s",
    "@media (max-width: 1200px)": {
      width: 700,
      height: 485,
      padding: "36px 40px 28px 20px",
    },

    "@media (max-width: 1024px)": {
      width: 330,
      height: 460,
      padding: "35px 18px 12px 8px",
      top: "80%",
    },
  },
  center: {
    top: "55%",
    left: "50%",
    transform: "translate(-50%, -50%)",
  },
  wrapper: {
    width: "100%",
    boxSizing: "content-box",
  },
  clickHear: {
    position: "absolute",
    fontSize: "3rem",
    textTransform: "lowercase",
    zIndex: 100,
    bottom: "100%",
    left: "7%",
    "@media (max-width: 1200px)": {
      fontSize: "2rem",
      left: "8.5%",
    },
  },
  bookPage2: {
    width: "416px !important",
    "@media (max-width: 1200px)": {
      width: "333px !important",
    },
    "@media (max-width: 1024px)": {
      width: "310px !important",
    },
  },
}));
