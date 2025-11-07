import React, { useEffect, useState } from "react";
import { Box, Typography } from "@mui/material";
import { motion, useAnimation } from "framer-motion";

const CounterBox = ({ end, label, delay }) => {
  const [count, setCount] = useState(0);
  const controls = useAnimation();

  useEffect(() => {
    // Start counter
    let start = 0;
    const duration = 2000; // 2s
    const stepTime = 20;
    const increment = end / (duration / stepTime);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        start = end;
        clearInterval(timer);
      }
      setCount(Math.floor(start));
    }, stepTime);

    // Start animation
    controls.start({
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, delay },
    });

    return () => clearInterval(timer);
  }, [end, controls, delay]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={controls}
      whileHover={{ scale: 1.05 }}
      style={{
        flex: 1,
        background: "linear-gradient(135deg, #00968788 0%, #00796B 100%)",
        color: "white",
        textAlign: "center",
        padding: "2.5rem 1rem",
        borderRadius: "1rem",
        margin: "0.5rem",
        boxShadow: "0 6px 20px rgba(0,0,0,0.2)",
      }}
    >
      <Typography
        variant="h3"
        fontWeight="bold"
        sx={{ fontSize: { xs: "2.2rem", md: "3rem" } }}
      >
        {count}+
      </Typography>
      <Typography variant="h6" sx={{ mt: 1 }}>
        {label}
      </Typography>
    </motion.div>
  );
};

export default function StatsCounters() {
  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        justifyContent: "center",
        alignItems: "center",
        py: 10,
        px: 3,
        gap: 2,
        // backgroundColor: "#f9f9f9",
        fontFamily:"deluxe !important"
      }}
    >
      <CounterBox end={20} label="Years of Experience" delay={0.1} />
      <CounterBox end={350} label="Projects Completed" delay={0.3} />
      <CounterBox end={250} label="Satisfied Clients" delay={0.5} />
    </Box>
  );
}
