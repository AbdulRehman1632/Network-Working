  import React from "react";
  import { Box, Typography, Button } from "@mui/material";
  import { motion } from "framer-motion";

  const columnImages = [
    [
      "../assets/images/demo.jpg",
      "../assets/images/ai4.jpg",
      "../assets/images/ai5.jpg",
      // "../assets/images/demo.jpg",
    ],
    [
      "../assets/images/demo.jpg",
      "../assets/images/ai4.jpg",
      "../assets/images/ai5.jpg",
      // "../assets/images/demo.jpg",
    ],
    [
      "../assets/images/demo.jpg",
      "../assets/images/ai4.jpg",
      "../assets/images/ai5.jpg",
      // "../assets/images/demo.jpg",
    ],
    [
      "../assets/images/demo.jpg",
      "../assets/images/ai4.jpg",
      "../assets/images/ai5.jpg",
      // "../assets/images/demo.jpg",
    ],
  ];

  const FloatingColumn = ({ images, reverse }) => (
    <motion.div
      animate={{
        y: reverse ? [100, -100] : [-100, 100],
      }}
      transition={{
        duration: 10,
        repeat: Infinity,
        repeatType: "mirror",
        ease: "linear",
      }}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
      }}
    >
      {images.map((img, index) => (
        <Box
          key={index}
          component="img"
          src={img}
          alt={`img-${index}`}
          sx={{
            width: { xs: 100, sm: 120, md: 160 },
            height: { xs: 100, sm: 120, md: 160 },
            borderRadius: 2,
            objectFit: "cover",
            boxShadow: "0 0 10px rgba(0,0,0,0.5)",
          }}
        />
      ))}
    </motion.div>
  );

  export default function MainBanner() {
    return (
      <Box
        sx={{
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          alignItems: "center",
          justifyContent: "space-between",
          // backgroundColor: "#0e0e0e",
          color: "#fff",
          p: { xs: 3, sm: 4, md: 6 },
          height: { xs: "auto", md: "100vh" },
          overflow: "hidden",
        }}
      >
        {/* LEFT SIDE CONTENT */}
        <Box
          sx={{
            flex: 1,
            pr: { md: 4 },
            textAlign: { xs: "center", md: "left" },
            mb: { xs: 4, md: 0 },
          }}
        >
          <Typography
            variant="h2"
            sx={{
              fontSize: { xs: "2.5rem", sm: "3rem", md: "4rem" },
              fontWeight: 700,
              mb: 2,
              background: "linear-gradient(90deg, #00ffc6, #008170fd)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Finally.
          </Typography>
          <Typography
            variant="h4"
            sx={{
              fontWeight: 600,
              mb: 2,
              fontSize: { xs: "1.3rem", sm: "1.6rem", md: "2rem" },
            }}
          >
            {/* A Creative Agency That Delivers Results. */}
            Where 20 Years of Creative Mastery Meets Cutting-Edge AI. 
          </Typography>
          <Typography
            variant="h5"
            sx={{
              mb: 3,
              fontSize: { xs: "1.1rem", sm: "1.3rem", md: "1.5rem" },
            }}
          >
            Transforming Brands with Strategy, Design & AI.
          </Typography>
          <Typography
            variant="body1"
            sx={{
              mb: 4,
              color: "#ccc",
              fontSize: { xs: "0.9rem", sm: "1rem" },
            }}
          >
            {/* We craft impactful digital experiences that elevate your brand.
            Through creative strategy, data-driven marketing, and innovative
            design, our team helps your business grow faster and stand out in a
            competitive world. */}

            Aicrew Network combines the proven excellence of established media 
production with the transformative power of Generative AI, delivering end-to-end digital, 
marketing, and creative solutions.
          </Typography>
          <Button
            variant="contained"
            sx={{
              background: "linear-gradient(90deg, #00ffc6, #0081708c)",
              color: "#000",
              fontWeight: 600,
              px: { xs: 3, sm: 4 },
              py: { xs: 1, sm: 1.5 },
              borderRadius: "2rem",
              textTransform: "none",
            }}
          >
            Explore Our Services
          </Button>
        </Box>

        <Typography sx={{display:"flex",
          justifyContent:"center",
          alignItems:"center",
          flexDirection:"column-reverse",
          flexBasis:"none",
          color:"blue"
        }}></Typography>

        {/* RIGHT SIDE IMAGE COLUMNS */}
        <Box
          sx={{
            position: "relative",
            flex: 1.2,
            display: "flex",
            gap: { xs: "0.5rem", sm: "1rem" },
            overflow: "hidden",
            justifyContent: "center",
            width: "100%",
          }}
        >
          {columnImages.map((col, i) => (
            <FloatingColumn key={i} images={col} reverse={i % 2 !== 0} />
          ))}

          {/* Blur Overlays */}
          <Box
            sx={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "80px",
              // background:
              //   "linear-gradient(to bottom, rgba(14,14,14,1), rgba(14,14,14,0))",
              pointerEvents: "none",
            }}
          />
          <Box
            sx={{
              position: "absolute",
              bottom: 0,
              left: 0,
              width: "100%",
              height: "80px",
              // background:
              //   "linear-gradient(to top, rgba(14,14,14,1), rgba(14,14,14,0))",
              pointerEvents: "none",
            }}
          />
        </Box>
      </Box>
    );
  }
