import { Box, Typography, Container } from "@mui/material";
import { motion } from "framer-motion";

const AnimatedUnderlineHeading = ({
  text,
  subtitle,
  align = "center",
  color = "#00ffc6",
}) => {
  // Split the main text into characters for letter animation
  const letters = text.split("");

  return (
    <Container
      maxWidth="md"
      sx={{
        py: { xs: 8, md: 12 },
        textAlign: align,
        position: "relative",
      }}
    >
      {/* Subtitle */}
      {subtitle && (
        <Typography
          component={motion.p}
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          sx={{
            fontSize: "1rem",
            color: "#aaa",
            letterSpacing: 2,
            textTransform: "uppercase",
            mb: 1,
            fontWeight: 600,
          }}
        >
          {subtitle}
        </Typography>
      )}

      {/* Animated Heading */}
      <Typography
        variant="h2"
        component="h2"
        sx={{
          display: "inline-block",
          fontWeight: 800,
          fontFamily: "Poppins, sans-serif",
          color: "#fff",
          letterSpacing: 1,
          fontSize: { xs: "2.2rem", md: "3.2rem" },
          position: "relative",
        }}
      >
        {letters.map((char, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.04 * i, ease: "easeOut" }}
            viewport={{ once: true }}
            style={{
              display: "inline-block",
              color: color,
              textShadow: `0 0 10px ${color}, 0 0 20px ${color}33`,
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}
      </Typography>

      {/* Glowing Animated Underline */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        transition={{ duration: 1, ease: "easeInOut", delay: 0.4 }}
        viewport={{ once: true }}
        style={{
          height: "4px",
          width: "160px",
          margin: "12px auto 0",
          background: `linear-gradient(90deg, ${color}, #ffffff)`,
          borderRadius: "8px",
          transformOrigin: "left",
          boxShadow: `0 0 10px ${color}`,
        }}
      />
    </Container>
  );
};

export default AnimatedUnderlineHeading;
