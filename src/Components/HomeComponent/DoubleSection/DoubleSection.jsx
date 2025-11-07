import { Box, Typography, Grid, Avatar } from "@mui/material";
import { motion } from "framer-motion";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import LanguageIcon from "@mui/icons-material/Language";
import GroupIcon from "@mui/icons-material/Group";

export default function DoubleSection({
  subtitle,
  title,
  description,
  features = [],
  image,
  icons = [],
  reverse = false,
}) {
  return (
    <Grid
      container
      spacing={4}
      alignItems="center"
      direction={reverse ? "row-reverse" : "row"}
      sx={{
        py: 8,
        px: { xs: 2, md: 8 },
        backgroundColor: "#000000ff",
      }}
    >
      {/* IMAGE SIDE */}
      <Grid
        item
        xs={12}
        md={6}
        sx={{
          position: "relative",
          width: { xs: "100%", md: "50%" },
        }}
      >
        <Box
          component="img"
          src={image}
          alt="Section Visual"
          sx={{
            width: { xs: "100%", md: "75%" },
            borderRadius: "20px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.25)",
          }}
        />

        {/* FLOATING ICONS */}
        {icons?.map((icon, i) => (
          <Avatar
            key={i}
            component={motion.div}
            whileHover={{ scale: 1.15 }}
            src={icon.src}
            alt={`icon-${i}`}
            sx={{
              position: "absolute",
              ...icon.style,
              width: icon.size || 70,
              height: icon.size || 70,
              boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
            }}
          />
        ))}
      </Grid>

      {/* TEXT SIDE */}
      <Grid item xs={12} md={6} sx={{ width: { xs: "100%", md: "40%" } }}>
        <Typography
          variant="subtitle2"
          sx={{ color: "silver", fontWeight: 700, letterSpacing: 1, mb: 1 }}
        >
          {subtitle}
        </Typography>

        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: "#00ffc6",
            mb: 2,
            lineHeight: 1.3,
            fontFamily: "deluxe !important",
          }}
        >
          {title}
        </Typography>

        <Typography
          variant="body1"
          sx={{ color: "#ffffffff", mb: 4, lineHeight: 1.7 }}
        >
          {description}
        </Typography>

        {/* FEATURES */}
        {features.map((feature, index) => {
          const Icon =
            index === 0
              ? CheckCircleIcon
              : index === 1
              ? LanguageIcon
              : GroupIcon;
          return (
            <Box
              key={index}
              sx={{ display: "flex", alignItems: "flex-start", mb: 3 }}
            >
              <Icon sx={{ color: "#fdfdfdff", fontSize: 36, mr: 2 }} />
              <Box>
                <Typography
                  variant="h6"
                  sx={{ fontWeight: 600, color: "#00ffc6", mb: 0.5 }}
                >
                  {feature.title}
                </Typography>
                <Typography sx={{ color: "#ffffffff" }}>
                  {feature.text}
                </Typography>
              </Box>
            </Box>
          );
        })}
      </Grid>
    </Grid>
  );
}
