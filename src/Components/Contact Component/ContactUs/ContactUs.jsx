import React, { useState } from "react";
import {
  Box,
  Typography,
  TextField,
  Checkbox,
  FormControlLabel,
  Button,
  Slider,
  Grid,
  Paper,
} from "@mui/material";

const services = [
  { label: "Branding & Logo Design", path: "/BrandingAndlogodesign" },
  { label: "Website Development", path: "/websiteDevelopment" },
  { label: "Digital Marketing", path: "/digital marketing" },
  { label: "AI Generated Video", path: "/Aivideo" },
  { label: "AI Generated Ads", path: "/AIAds" },
];

export default function ContactUs() {
  const [budget, setBudget] = useState([1000, 5000]);
  const [selectedServices, setSelectedServices] = useState([]);

  const handleServiceChange = (label) => {
    setSelectedServices((prev) =>
      prev.includes(label)
        ? prev.filter((item) => item !== label)
        : [...prev, label]
    );
  };

  return (
    <Box
      sx={{
        // backgroundColor: "#0d0d0d",
        backgroundColor: "#000000ff",
        minHeight: "100vh",
        py: 8,
        px: { xs: 3, md: 8 },
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        marginTop:"50px"
      }}
    >
      {/* Heading & Intro */}
      <Typography
        variant="h3"
        sx={{
          background: "linear-gradient(90deg, #00ffc6, #007f66)",
          WebkitBackgroundClip: "text",
          WebkitTextFillColor: "transparent",
          fontWeight: 700,
          mb: 1,
          textAlign: "center",
          fontFamily:"deluxe    "
        }}
      >
        Get in Touch With Us
      </Typography>

      <Typography
        variant="body1"
        sx={{
          color: "#ccc",
          textAlign: "center",
          maxWidth: "600px",
          mb: 6,
        }}
      >
         Have a project in mind or need help growing your brand digitally?  
  Whether it’s **branding, website development, marketing**, or **AI-powered content**,  
  our team is here to turn your ideas into success.  
  Fill out the form below — let’s start building something great together.
      </Typography>

      {/* Contact Form */}
      <Paper
  elevation={10}
  sx={{
    "@keyframes glowPulse": {
  "0%": { boxShadow: "0 0 20px rgba(0,255,198,0.2)" },
  "50%": { boxShadow: "0 0 35px rgba(0,255,198,0.4)" },
  "100%": { boxShadow: "0 0 20px rgba(0,255,198,0.2)" },
},
animation: "glowPulse 3s ease-in-out infinite",
    position: "relative",
    background: "linear-gradient(145deg, rgba(0,255,198,0.05), rgba(0,127,102,0.1))",
    backdropFilter: "blur(12px)",
    border: "1px solid rgba(0,255,198,0.3)",
    boxShadow:
      "0 0 20px rgba(0,255,198,0.2), inset 0 0 15px rgba(0,255,198,0.05)",
    p: { xs: 3, md: 5 },
    borderRadius: 4,
    width: { xs: "100%", sm: "80%", md: "60%" },
    color: "#fff",
    mx: "auto",
    transition: "all 0.3s ease-in-out",
    "&:hover": {
      boxShadow:
        "0 0 30px rgba(0,255,198,0.4), inset 0 0 20px rgba(0,255,198,0.1)",
      transform: "scale(1.01)",
      
    },
  }}
>
  <Grid
    container
    spacing={4}
    direction="column"
    alignItems="stretch"
    justifyContent="center"
  >
    {/* Full Name */}
    <Grid item xs={12}>
      <TextField
        fullWidth
        label="Full Name"
        variant="outlined"
        InputLabelProps={{ style: { color: "#aaa" } }}
        InputProps={{ style: { color: "#fff" } }}
        sx={{
          "& .MuiOutlinedInput-root": {
            "& fieldset": { borderColor: "#333" },
            "&:hover fieldset": { borderColor: "#00ffc6" },
          },
        }}
      />
    </Grid>

    {/* Email */}
    <Grid item xs={12}>
      <TextField
        fullWidth
        label="Email"
        variant="outlined"
        InputLabelProps={{ style: { color: "#aaa" } }}
        InputProps={{ style: { color: "#fff" } }}
        sx={{
          "& .MuiOutlinedInput-root": {
            "& fieldset": { borderColor: "#333" },
            "&:hover fieldset": { borderColor: "#00ffc6" },
          },
        }}
      />
    </Grid>

    <Grid item xs={12}>
      <TextField
        fullWidth
        label="Number"
        type="number"
        variant="outlined"
        InputLabelProps={{ style: { color: "#aaa" } }}
        InputProps={{ style: { color: "#fff" } }}
        sx={{
          "& .MuiOutlinedInput-root": {
            "& fieldset": { borderColor: "#333" },
            "&:hover fieldset": { borderColor: "#00ffc6" },
          },
        }}
      />
    </Grid>

    {/* Services */}
    <Grid item xs={12}>
      <Typography variant="h6" sx={{ mb: 1, color: "#00ffc6" }}>
        What services are you interested in?
      </Typography>

      <Grid container spacing={1}>
        {services.map((service) => (
          <Grid item xs={12} sm={6} key={service.label}>
            <FormControlLabel
              control={
                <Checkbox
                  checked={selectedServices.includes(service.label)}
                  onChange={() => handleServiceChange(service.label)}
                  sx={{
                    color: "#00ffc6",
                    "&.Mui-checked": { color: "#00ffc6" },
                  }}
                />
              }
              label={<Typography sx={{ color: "#ddd" }}>{service.label}</Typography>}
            />
          </Grid>
        ))}
      </Grid>
    </Grid>

    {/* Budget */}
    <Grid item xs={12}>
      <Typography variant="h6" sx={{ color: "#00ffc6", mb: 1 }}>
        Your Budget
      </Typography>
      <Typography variant="body2" sx={{ color: "#aaa", mb: 2 }}>
        Slide to indicate your budget range
      </Typography>
      <Slider
        value={budget}
        onChange={(e, val) => setBudget(val)}
        valueLabelDisplay="auto"
        min={100}
        max={10000}
        step={100}
        sx={{
          color: "#00ffc6",
        }}
      />
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          color: "#aaa",
          mt: 1,
        }}
      >
        <Typography>${budget[0]}</Typography>
        <Typography>${budget[1]}</Typography>
      </Box>
    </Grid>

    {/* Message */}
    <Grid item xs={12}>
      <TextField
        fullWidth
        label="Your Message"
        multiline
        rows={4}
        variant="outlined"
        InputLabelProps={{ style: { color: "#aaa" } }}
        InputProps={{ style: { color: "#fff" } }}
        sx={{
          "& .MuiOutlinedInput-root": {
            "& fieldset": { borderColor: "#333" },
            "&:hover fieldset": { borderColor: "#00ffc6" },
          },
        }}
      />
    </Grid>

    {/* Submit Button */}
    <Grid item xs={12} sx={{ textAlign: "center", mt: 2 }}>
      <Button
        variant="contained"
        sx={{
          backgroundColor: "#00ffc6",
          color: "#000",
          fontWeight: 600,
          px: 5,
          py: 1.5,
          borderRadius: "30px",
          textTransform: "none",
          "&:hover": {
            backgroundColor: "#00e0b0",
            boxShadow: "0 0 15px #00ffc6",
          },
        }}
      >
        Submit
      </Button>
    </Grid>
  </Grid>
</Paper>

    </Box>
  );
}
