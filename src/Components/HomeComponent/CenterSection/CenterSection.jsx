import { Box, Typography, Button } from "@mui/material";
import { ReactTyped } from "react-typed";

export default function CenterSection() {
  return (
    <Box
      sx={{
        position: "relative",
        height: { xs: "70vh", md: "65vh" },
        backgroundImage: "url('../assets/images/demo.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed", // ✅ keeps background fixed
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        color: "#fff",
        textAlign: "center",
        overflow: "hidden",
      }}
    >
      {/* dark overlay for opacity */}
      <Box
        sx={{
          position: "absolute",
          inset: 0,
          backgroundColor: "rgba(0, 0, 0, 0.61)",
          zIndex: 0,
        }}
      />

      {/* content */}
      <Box
        sx={{
          width: { xs: "90%", sm: "70%", md: "50%" },
          position: "relative",
          zIndex: 1,
        }}
      >
        <Typography
          variant="h3"
          sx={{
            fontWeight: 700,
            mb: 2,
            color: "#00ffc6",
            fontFamily: "deluxe !important",
          }}
        >
          <ReactTyped
            strings={["AI Crew Network"]}
            typeSpeed={70}
            backSpeed={50}
            loop
          />
        </Typography>

        <Typography
          variant="body1"
          sx={{
            mb: 4,
            color: "#e0e0e0",
            fontSize: "1.1rem",
            lineHeight: 1.6,
          }}
        >
          We transform creative ideas into impactful digital experiences using
          the power of artificial intelligence, strategy, and design. Our team
          specializes in building smart websites, powerful brand identities, and
          data-driven campaigns that help your business grow faster and stand
          out in the digital world. From concept to execution, we bring your
          vision to life with innovation and precision.
        </Typography>

        <Button
          variant="contained"
          sx={{
            backgroundColor: "#00ffc6",
            color: "#000",
            fontWeight: 600,
            fontSize: "1rem",
            px: 4,
            py: 1.5,
            borderRadius: "50px",
            "&:hover": {
              backgroundColor: "#00e0b0",
              transform: "scale(1.05)",
            },
            transition: "all 0.3s ease",
          }}
        >
          Discover More
        </Button>
      </Box>
    </Box>
  );
}
