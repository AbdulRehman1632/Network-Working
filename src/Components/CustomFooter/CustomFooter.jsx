import { Box, Grid, Typography, Link, keyframes, IconButton } from "@mui/material";
import { useNavigate } from "react-router-dom";
import {socialLinks} from "./CustomFooterData"

// Bubble animation
const rise = keyframes`
  0% {
    transform: translateY(0) scale(0.8);
    opacity: 0.5;
  }
  50% {
    opacity: 0.9;
  }
  100% {
    transform: translateY(-800px) scale(1);
    opacity: 0;
  }
`;

export default function Footer() {
  const navigate = useNavigate();

  // Footer data
  const footerData = [
    {
      heading: "Needed Links",
      links: [
        { label: "Home", path: "/" },
        { label: "Pricing", path: "/Pricing" },
        { label: "Portfolio", path: "/Portfolio" },
        { label: "Contact Us", path: "/Contact" },
      ],
    },
    {
      heading: "Services",
      links: [
    { label: "Artificial Intelligence & Automation", path: "/aiautomation" },
    { label: "Logo Design", path: "/logodesign" },
    { label: "Website Design & Development", path: "/websiteDesignAndDevelopment" },
    { label: "Digital Marketing", path: "/digitalMarketing" },
    // { label: "SEO (Search Engine Optimization)", path: "/seo" },
    { label: "Creative Production & Animation", path: "/creativeproduction" },
    
   
  ],
    },
  ];

  // Floating bubbles
  const bubbles = Array.from({ length: 12 }).map((_, i) => ({
    left: `${Math.random() * 100}%`,
    size: `${Math.random() * 20 + 10}px`,
    delay: `${Math.random() * 8}s`,
    duration: `${10 + Math.random() * 10}s`,
  }));

  return (
    <Box
      sx={{
        background: "radial-gradient(circle at bottom, #0f172a 0%, #000 70%)",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
        pt: { xs: 8, md: 10 },
        pb: { xs: 4, md: 6 },
      }}
    >
      {/* Floating Bubbles */}
      {bubbles.map((b, i) => (
        <Box
          key={i}
          sx={{
            position: "absolute",
            bottom: "-50px",
            left: b.left,
            width: b.size,
            height: b.size,
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(0,255,198,0.6) 0%, rgba(0,255,198,0.1) 80%)",
            filter: "blur(1px)",
            animation: `${rise} ${b.duration} linear ${b.delay} infinite`,
            zIndex: 0,
          }}
        />
      ))}

      {/* Teal Glow Effect */}
      <Box
        sx={{
          position: "absolute",
          bottom: "-120px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "800px",
          height: "350px",
          background:
            "radial-gradient(circle, rgba(0, 255, 180, 0.35), transparent 70%)",
          filter: "blur(130px)",
          zIndex: 0,
        }}
      />

      {/* Header */}
      <Box
        sx={{
          textAlign: "center",
          mb: { xs: 6, md: 10 },
          position: "relative",
          zIndex: 1,
          px: 2,
        }}
      >
        <Typography
          variant="h2"
          sx={{
            fontWeight: 700,
            mb: 1,
            fontSize: { xs: "1.8rem", md: "2.8rem" },
            "& span": { color: "#00ffc6" },
          }}
        >
          Have a <span>project</span> in mind?
        </Typography>
        <Typography
          variant="h2"
          sx={{
            fontWeight: 600,
            mb: 2,
            fontSize: { xs: "1.4rem", md: "2.3rem" },
          }}
        >
          Send us an e-mail
        </Typography>
        <Typography
          variant="body1"
          sx={{
            color: "#aaa",
            maxWidth: 600,
            mx: "auto",
            fontSize: { xs: "0.95rem", md: "1.1rem" },
          }}
        >
          At AI Crew, we believe in quality work and making ideas happen with
          the expertise of creative minds.
        </Typography>
      </Box>

      {/* Footer Grid */}
      <Grid
        container
        spacing={{ xs: 8, md: 14 }}
        justifyContent="center"
        sx={{
          position: "relative",
          zIndex: 1,
          maxWidth: "1200px",
          mx: "auto",
          px: { xs: 3, md: 0 },
          textAlign: { xs: "center", md: "center" },
          flexDirection: { xs: "column", md: "row" },
          alignItems: { xs: "center", md: "flex-start" },
        }}
      >
        {/* Dynamic Columns */}
        {footerData.map((section, index) => (
          <Grid item xs={12} md={3} key={index}>
            <Typography
              variant="h5"
              sx={{
                mb: 2,
                textAlign: "center",
                color: "#00ffc6",
              }}
            >
              {section.heading}
            </Typography>
            {section.links.map((link, i) => (
              <Link
                key={i}
                underline="none"
                sx={{
                  display: "block",
                  color: "#ccc",
                  mb: 3,
                  textAlign: "center",
                  fontSize: "1.05em",
                  cursor: "pointer",
                  transition: "color 0.3s, transform 0.3s",
                  "&:hover": {
                    color: "#00ffc6",
                    transform: "translateY(-2px)",
                    textShadow: "0 0 10px #00ffc6",
                  },
                }}
                onClick={() => navigate(link.path)}
              >
                {link.label}
              </Link>
            ))}
          </Grid>
        ))}

        {/* Contact Section */}
        <Grid item xs={12} md={5}>
          <Typography
            variant="h5"
            sx={{
              mb: 3,
              textAlign: "center",
              color: "#00ffc6",
            }}
          >
            Contact AI Crew
          </Typography>
          <Box
            sx={{
              background: "rgba(255,255,255,0.05)",
              borderRadius: "20px",
              border: "1px solid rgba(255,255,255,0.1)",
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              justifyContent: "space-between",
              alignItems: "center",
              p: { xs: 2.5, sm: 3 },
              gap: 2,
              boxShadow: "0 0 20px rgba(0,255,198,0.1)",
              transition: "all 0.4s ease",
              "&:hover": {
                boxShadow: "0 0 40px rgba(0,255,198,0.4)",
                borderColor: "rgba(0,255,198,0.6)",
              },
            }}
          >
            <Box textAlign="center">
              <Typography variant="body1" sx={{ letterSpacing: 1, fontSize: "1.1em" }}>
                SEND US MAIL
              </Typography>
              <Typography variant="body2" sx={{ color: "#ccc", fontSize: "1em" }}>
                devdrip0@gmail.com
              </Typography>
            </Box>
            <Box textAlign="center">
              <Typography variant="body1" sx={{ letterSpacing: 1, fontSize: "1.1em" }}>
                PHONE
              </Typography>
              <Typography variant="body2" sx={{ color: "#ccc", fontSize: "1em" }}>
                +123456789
              </Typography>
            </Box>
          </Box>
        </Grid>
      </Grid>

      

      {/* Social Links */}
      <Box
        sx={{
          mt: { xs: 6, md: 8 },
          mb: 3,
          display: "flex",
          justifyContent: "center",
          gap: 3,
          position: "relative",
          zIndex: 1,
        }}
      >
        {socialLinks.map((item, index) => (
          <IconButton
            key={index}
            component="a"
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            sx={{
              color: "#00ffc6",
              fontSize: "1.6rem",
              transition: "all 0.3s ease",
              "&:hover": {
                color: "#fff",
                transform: "scale(1.2)",
                textShadow: "0 0 15px #00ffc6",
              },
            }}
          >
            {item.icon}
          </IconButton>
        ))}
      </Box>

      {/* Copyright */}
      <Box
        sx={{
          borderTop: "1px solid rgba(255,255,255,0.1)",
          pt: 3,
          textAlign: "center",
          position: "relative",
          zIndex: 1,
          color: "#aaa",
          fontSize: "0.9em",
        }}
      >
        <Typography>
          © {new Date().getFullYear()} Devdrip | All Rights Reserved
        </Typography>
      </Box>
    </Box>
  );
}
