import { Box, Typography } from "@mui/material";
import { motion } from "framer-motion";

export default function DeliveringBusiness() {
  return (
    <Box
      sx={{
        position: "relative",
        py: { xs: 10, md: 14 },
        px: { xs: 2, md: 6 },
        textAlign: "center",
        background: {
          xs: "linear-gradient(180deg, #000 0%, #000 40%, #0a0a0a 100%)", // ✅ fallback solid for mobile
          md: "radial-gradient(circle at center, #020202 0%, #000000 100%)", // ✅ gradient for desktop
        },
        overflow: "hidden",
      }}
    >
      {/* Glowing background effect */}
      <Box
        sx={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: { xs: "500px", md: "900px" },
          height: { xs: "500px", md: "900px" },
          background:
            "radial-gradient(circle at center, rgba(0,255,198,0.45) 0%, rgba(107, 49, 95, 0.2) 55%, transparent 100%)",
          filter: "blur(150px)",
          zIndex: 0,
          opacity: { xs: 0.6, md: 0.9 },
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <Box sx={{ position: "relative", zIndex: 1, maxWidth: "800px", mx: "auto" }}>
        <Typography
          variant="subtitle1"
          component={motion.div}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          sx={{
            color: "silver",
            fontWeight: 600,
            letterSpacing: 2,
            mb: 1,
          }}
        >
          DELIVERING BUSINESS GROWTH
        </Typography>

        <Typography
          variant="h3"
          component={motion.h2}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          sx={{
            fontWeight: 700,
            color: "#00ffc6",
            fontFamily: "deluxe !important",
            mb: 2,
            lineHeight: 1.3,
            fontSize: { xs: "1.8rem", md: "3rem" },
          }}
        >
          Empowering Brands Through Innovation & AI
        </Typography>

        <Typography
          variant="body1"
          component={motion.p}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          sx={{
            color: "#fff",
            lineHeight: 1.8,
            maxWidth: "650px",
            mx: "auto",
            fontSize: { xs: "0.95rem", md: "1rem" },
          }}
        >
          At AI Crew Solutions, we transform creative ideas into impactful
          digital solutions. Our team blends strategy, design, and advanced AI
          to deliver measurable growth and lasting brand value for your business.
        </Typography>
      </Box>
    </Box>
  );
}
