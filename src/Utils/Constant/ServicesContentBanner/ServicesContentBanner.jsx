import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  useMediaQuery,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { motion, AnimatePresence } from "framer-motion";

const ServicesContentBanner = ({ banners }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRefs = useRef([]);
  const isMobile = useMediaQuery("(max-width:900px)");

  useEffect(() => {
    if (isMobile) return; // observer only for desktop
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.dataset.index);
            setActiveIndex(index);
          }
        });
      },
      { threshold: 0.6 }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, [isMobile]);

  const variants = {
    enter: {
      opacity: 0,
      rotateY: -90,
      scale: 0.95,
    },
    center: {
      opacity: 1,
      rotateY: 0,
      scale: 1,
      transition: { duration: 0.7, ease: "easeOut" },
    },
    exit: {
      opacity: 0,
      rotateY: 90,
      scale: 0.95,
      transition: { duration: 0.6, ease: "easeIn" },
    },
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: { xs: "column", md: "row-reverse" },
        gap: { xs: 6, md: 10 },
        p: { xs: 3, md: 8 },
        color: "#fff",
      }}
    >
      {/* Sticky Image only for Desktop */}
      {!isMobile && (
        <Box
          sx={{
            position: "sticky",
            top: "120px",
            flex: 1,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "75vh",
            perspective: "1200px",
          }}
        >
          <AnimatePresence mode="wait">
            <motion.img
              key={activeIndex}
              src={banners[activeIndex].image}
              alt={banners[activeIndex].heading}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              style={{
                width: "80%",
                height: "420px",
                objectFit: "cover",
                borderRadius: "18px",
                boxShadow: "0px 15px 40px rgba(0,0,0,0.3)",
                position: "absolute",
                transformOrigin: "center right",
                backfaceVisibility: "hidden",
              }}
            />
          </AnimatePresence>
        </Box>
      )}

      {/* Text + (Image for mobile) */}
      <Box
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          gap: { xs: 10, md: 16 },
        }}
      >
        {banners.map((item, index) => (
  <Box
    key={index}
    data-index={index}
    ref={(el) => (sectionRefs.current[index] = el)}
    sx={{
      scrollMarginTop: "120px",
      pb: { xs: 6, md: 10 },
      // ✅ Add extra top margin for the first section on mobile
      mt: { xs: index === 0 ? 6 : 0, md: 10 },
    }}
  >
    {/* Mobile Image */}
    {isMobile && (
      <Box sx={{ mb: 3 }}>
        <motion.img
          src={item.image}
          alt={item.heading}
          whileInView={{ opacity: [0, 1], scale: [0.9, 1] }}
          transition={{ duration: 0.6 }}
          style={{
            width: "100%",
            height: "260px",
            objectFit: "cover",
            borderRadius: "14px",
            boxShadow: "0px 10px 25px rgba(0,0,0,0.25)",
          }}
        />
      </Box>
    )}

    {/* Content */}
    <Typography
      variant="h4"
      fontWeight="bold"
      gutterBottom
      sx={{
        color: "#18b694",
        fontFamily: "deluxe",
        mb: 2,
      }}
    >
      {item.heading}
    </Typography>

    <Typography
      variant="body1"
      sx={{
        mb: 3,
        lineHeight: 1.8,
        opacity: 0.9,
      }}
    >
      {item.description}
    </Typography>

    {item.categories && (
      <List sx={{ pl: 1 }}>
        {item.categories.map((cat, i) => (
          <ListItem key={i} sx={{ p: 0, mb: 1 }}>
            <ListItemIcon sx={{ minWidth: "32px", color: "#18b694" }}>
              <CheckCircleIcon />
            </ListItemIcon>
            <ListItemText primary={cat} />
          </ListItem>
        ))}
      </List>
    )}
  </Box>
))}

      </Box>
    </Box>
  );
};

export default ServicesContentBanner;
