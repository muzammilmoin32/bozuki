import { makeStyles } from "../../utils/theme";

export const useStyles = makeStyles()(() => ({
  root: {
    position: "relative",
    width: "100%",
    height: "100vh",
    backgroundColor: "#000",
    fontFamily: "Outfit",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding: 12,
  },
  swiperContainer: {
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },
  leftArrow: {
    marginRight: -10,
    zIndex: 100,
    "@media (max-width: 1024px)": {
      width: 12,
      marginRight: -4,
    },
  },
  rightArrow: {
    marginLeft: -10,
    zIndex: 100,
    "@media (max-width: 1024px)": {
      width: 12,
      marginLeft: -4,
    },
  },
  swiper: {
    maxWidth: 1160,
    width: "100%",
    margin: "0px 0px !important",
    "@media (max-width: 1200px)": {
      maxWidth: 1000,
      borderRadius: 24,
    },
  },
  slide: {
    display: "flex",
    alignItems: "center",
    gap: 48,
    padding: 24,
    height: 560,
    "@media (max-width: 1024px)": {
      flexDirection: "column",
      height: 660,
      padding: 8,
    },
  },
  image: {
    width: 300,
    "@media (max-width: 1200px)": {
      width: 240,
    },
    "@media (max-width: 1024px)": {
      width: 200,
    },
  },
  details: {
    display: "flex",
    flexDirection: "column",
    gap: 24,
    height: "100%",
    "@media (max-width: 1024px)": {
      alignItems: "center",
      gap: 12,
    },
  },
  heading: {
    fontSize: "4rem",
    letterSpacing: 4,
    lineHeight: 1,
    fontFamily: "Kojiro",
    textTransform: "uppercase",
    "@media (max-width: 1024px)": {
      fontSize: "3rem",
    },
  },
  tags: {
    backgroundColor: "#fff2",
    padding: 12,
    fontSize: "1.2rem",
    maxWidth: 700,
    "@media (max-width: 1200px)": {
      maxWidth: 600,
    },
    "@media (max-width: 1024px)": {
      maxWidth: "100%",
      width: "100%",
      fontSize: "0.75rem",
      borderRadius: 4,
    },
  },
  description: {
    fontSize: "1rem",
    "@media (max-width: 1024px)": {
      fontSize: "0.75rem",
    },
  },
  properties: {
    display: "flex",
    flexWrap: "wrap",
    gap: 8,
    width: "100%",
    textTransform: "uppercase",
    "@media (max-width: 1024px)": {
      justifyContent: "space-between",
    },
  },
  item: {
    backgroundColor: "#fff2",
    padding: 12,
    width: 240,
    "@media (max-width: 1200px)": {
      width: 200,
    },
    "@media (max-width: 1024px)": {
      width: "48%",
      padding: 8,
    },
  },
  propertyName: {
    fontSize: "0.8rem",
    color: "#fffa",
    marginBottom: 8,
    "@media (max-width: 1024px)": {
      fontSize: "0.5rem",
      marginBottom: 4,
    },
  },
  propertyValue: {
    "@media (max-width: 1024px)": {
      fontSize: "0.75rem",
    },
  },
  catNav: {
    display: "flex",
    alignItems: "flex-end",
    gap: 32,
    marginTop: -60,
    zIndex: 100,
    backgroundColor: "#fff2",
    padding: "12px 32px 16px",
    "@media (max-width: 1024px)": {
      gap: 12,
      marginTop: 8,
      backgroundColor: "transparent",
      padding: 0,
    },
  },
  navItem: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
    transition: "all 0.2s ease-in-out",
    cursor: "pointer",
    "&:hover": {
      transform: "scale(1.2) translateY(-7px)",
    },

    "&>img": {
      width: 60,
    },
    "&>p": {
      fontSize: "1rem",
      textTransform: "uppercase",
    },

    "&.active": {
      transform: "scale(1.2)",
      transition: "all 0.3s ease-in-out",
      cursor: "pointer",
      "&>img": {},
      "&>p": {
        // fontSize: "1.05rem",
        // letterSpacing: 1,
        // textTransform: "uppercase",
      },
    },
  },
  navDot: {
    width: 8,
    height: 8,
    borderRadius: "50%",

    "&.active": {
      width: 10,
      height: 10,
    },
  },
}));
