import React from "react";
import { Box, Typography } from "@mui/material";

const logos = [
  "https://res.cloudinary.com/dpm8fa6gn/image/upload/v1755783949/graphic-design_zotmkb.png",
  "https://res.cloudinary.com/dpm8fa6gn/image/upload/v1755783949/graphic-design_zotmkb.png",
  "https://res.cloudinary.com/dpm8fa6gn/image/upload/v1755783949/graphic-design_zotmkb.png",
  "https://res.cloudinary.com/dpm8fa6gn/image/upload/v1755783949/graphic-design_zotmkb.png",
  "https://res.cloudinary.com/dpm8fa6gn/image/upload/v1755783949/graphic-design_zotmkb.png",
  "https://res.cloudinary.com/dpm8fa6gn/image/upload/v1755783949/graphic-design_zotmkb.png",
];

export default function OurClients() {
  return (
    <Box
      sx={{
        backgroundColor: "#000",
        py: 10,
        px: { xs: 2, md: 6 },
        overflow: "hidden",
      }}
    >
      {/* Heading */}
      <Typography
        variant="h3"
        sx={{
          fontWeight: 700,
          mb: 2,
          textAlign: "center",
          background: "linear-gradient(90deg, #00ffc6, #007f66)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          fontFamily:"deluxe"
        }}
      >
        Our Happy and Satisfied Clients
      </Typography>

      <Typography
        variant="body1"
        sx={{
          color: "#bbb",
          mb: 6,
          textAlign: "center",
          maxWidth: "700px",
          mx: "auto",
        }}
      >
        We’re proud to have collaborated with forward-thinking companies and
        global brands who trust our creative expertise.
      </Typography>

      {/* Logo Scroll Section */}
      <Box
        sx={{
          position: "relative",
          overflow: "hidden",
          width: "100%",
        }}
      >
        <Box
          sx={{
            display: "flex",
            gap: { xs: 8, md: 10 },
            animation: "scroll 25s linear infinite",
            "@keyframes scroll": {
              "0%": { transform: "translateX(0)" },
              "100%": { transform: "translateX(-50%)" },
            },
          }}
        >
          {/* Repeated Logos for Infinite Scroll */}
          {[...logos, ...logos].map((logo, i) => (
            <Box
              key={i}
              component="img"
              src={logo}
              alt={`client-${i}`}
              sx={{
                height: { xs: 80, md: 100 },
                width: "auto",
                objectFit: "contain",
                flexShrink: 0,
                transition: "transform 0.3s ease, filter 0.3s ease",
                "&:hover": {
                  transform: "scale(1.1)",
                  filter: "drop-shadow(0 0 12px #00ffc6)",
                },
              }}
            />
          ))}
        </Box>
      </Box>
    </Box>
  );
}
