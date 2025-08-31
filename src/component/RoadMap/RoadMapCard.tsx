import React from "react";
import { makeStyles } from "../../utils/theme";

const useStyles = makeStyles()((theme) => ({
  root: {
    width: "100%",
    minWidth: "300px",

    [theme.breakpoints.down("sm")]: {
      width: "70%",
      margin: "0 auto",
      minWidth: "auto",
    },
    "& h2": {
      fontSize: "3rem",
      fontFamily: "'Kojiro'",
      color: "#fff",
      fontWeight: "100",
      lineHeight: "50px",
      letterSpacing: "1px",
      [theme.breakpoints.down(1800)]: {
        fontSize: "2rem",
      },
      [theme.breakpoints.down(1560)]: {
        textAlign: "center",
      },
      [theme.breakpoints.down("sm")]: {
        fontSize: "1.8rem",
      },
    },
    "& h3": {
      fontSize: "34px",
      color: "#fff",
      fontFamily: "'Kojiro'",
      fontWeight: "100",
      letterSpacing: "1px",
      [theme.breakpoints.down(1560)]: {
        textAlign: "center",
      },
      [theme.breakpoints.down("sm")]: {
        fontSize: "23px",
      },
    },
    ul: {
      paddingLeft: "1.2rem",
      [theme.breakpoints.down(1560)]: {
        display: "flex",
        justifyContent: "flex-start",
        alignItems: "flex-start",
        flexDirection: "column",
      },
      [theme.breakpoints.down("md")]: {
        alignItems: "flex-start",
        paddingLeft: "2rem",
      },
    },
    "& ul li": {
      color: "#fff",
      lineHeight: "30px",
      fontFamily: "'Outfit'",
      fontSize: "20px",
      [theme.breakpoints.down(1800)]: {
        fontSize: "18px",
      },

      [theme.breakpoints.down("sm")]: {
        fontSize: "16px",
      },
    },
  },
  img: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    marginRight: "50px",
  },
}));

interface RoadMapCardProps {
  img: string;
  title: string;
  desc: string;
  list: string[];
}

const RoadMapCard: React.FC<RoadMapCardProps> = ({
  img,
  title,
  desc,
  list,
}) => {
  const { classes } = useStyles();
  return (
    <div className={classes.root}>
      <div className={classes.img}>
        <img src={img} alt="" />
      </div>
      <h2>{title}</h2>
      <h3>{desc}</h3>
      <ul>
        {list.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};

export default RoadMapCard;
