import { Box, Typography, Grid, Avatar } from "@mui/material";
import { motion } from "framer-motion";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import LanguageIcon from "@mui/icons-material/Language";
import GroupIcon from "@mui/icons-material/Group";

export default function ChooseUsSection() {
  return (
    <Grid
    width={"100%"}
      container
      spacing={4}
      alignItems="center"
      sx={{
        py: 8,
        px: { xs: 2, md: 8 },
        backgroundColor: "#000000ff",
      }}
    >
      {/* LEFT IMAGE SIDE */}
      <Grid item xs={12} md={6} sx={{ position: "relative",width: {xs:"100%",md:"50%"}, }}>
        <Box
          component="img"
          src="../assets/images/ai3.jpg" // replace with your image path
          alt="AI Face"
          sx={{
            width: {xs:"100%",md:"75%"},
            borderRadius: "20px",
            boxShadow: "0 8px 25px rgba(0,0,0,0.25)",
          }}
        />

        {/* Floating social icons */}
        <Avatar
          component={motion.div}
          whileHover={{ scale: 1.15 }}
          src="../assets/images/5.png"
          alt="Youtube"
          sx={{
            position: "absolute",
            top: "10%",
            right: "20%",
            width: 70,
            height: 70,
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          }}
        />
        <Avatar
          component={motion.div}
          whileHover={{ scale: 1.15 }}
          src="../assets/images/6.png"
          alt="video"
          sx={{
            position: "absolute",
            top: "25%",
            left: "-0px",
            width: 60,
            height: 60,
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          }}
        />
         <Avatar
          component={motion.div}
          whileHover={{ scale: 1.15 }}
          src="../assets/images/7.png"
          alt="Tiktok"
          sx={{
            position: "absolute",
            top: "-5%",
            right: "60%",
            width: 70,
            height: 70,
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          }}
        />
        <Avatar
          component={motion.div}
          whileHover={{ scale: 1.15 }}
          src="../assets/images/3.png"
          alt="Verified"
          sx={{
            position: "absolute",
            bottom: "15%",
            left: "10%",
            width: 60,
            height: 60,
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          }}
        />

        <Avatar
          component={motion.div}
          whileHover={{ scale: 1.15 }}
          src="../assets/images/4.png"
          alt="Facebook"
          sx={{
            position: "absolute",
            // bottom: "25%",
            bottom: {xs:"-5%",md:"35%"},
            // right: "35%",
            right: {xs:"-0%",md:"35%"},
            width: 80,
            height: 80,
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          }}
        />
      </Grid>

      {/* RIGHT CONTENT SIDE */}
      <Grid item xs={12} md={6} sx={{width:{xs:"100%",md:"40%"}}}>
        <Typography
          variant="subtitle2"
          sx={{ color: "silver", fontWeight: 700, letterSpacing: 1, mb: 1 }}
        >
          WHY CHOOSE US
        </Typography>

        <Typography
          variant="h4"
          sx={{
            fontWeight: 700,
            color: "#00ffc6",
            mb: 2,
            lineHeight: 1.3,
            fontFamily:"deluxe !important",
          }}
        >
          Optimize your marketing efforts for greater impact.

        </Typography>

        <Typography
          variant="body1"
          sx={{ color: "#ffffffff", mb: 4, lineHeight: 1.7 }}
        >
          Maximize your marketing impact with AI Crew Solutions. Tailored
          marketing services for every brand, ensuring optimal results and
          enhanced visibility.
        </Typography>

        {/* Feature list */}
        <Box sx={{ display: "flex", alignItems: "flex-start", mb: 3 }}>
          <CheckCircleIcon sx={{ color: "#fdfdfdff", fontSize: 36, mr: 2 }} />
          <Box>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#00ffc6", mb: 0.5 }}
            >
              Result Driven Strategy For Your Business
            </Typography>
            <Typography sx={{ color: "#ffffffff" }}>
              Promote your brand with strategic marketing solutions tailored for
              success.
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: "flex", alignItems: "flex-start", mb: 3 }}>
          <LanguageIcon sx={{ color: "#fdfdfdff", fontSize: 36, mr: 2 }} />
          <Box>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#00ffc6", mb: 0.5 }}
            >
              Growing & Scale Up Businesses
            </Typography>
            <Typography sx={{ color: "#ffffffff" }}>
              Fueling growth and scaling up businesses with strategic solutions.
            </Typography>
          </Box>
        </Box>

        <Box sx={{ display: "flex", alignItems: "flex-start" }}>
          <GroupIcon sx={{ color: "#fdfdfdff", fontSize: 36, mr: 2 }} />
          <Box>
            <Typography
              variant="h6"
              sx={{ fontWeight: 600, color: "#00ffc6", mb: 0.5 }}
            >
              We Are Your Extended Team
            </Typography>
            <Typography sx={{ color: "#ffffffff" }}>
              Partnering as your extended team for seamless collaboration and
              success.
            </Typography>
          </Box>
        </Box>
      </Grid>
    </Grid>
  );
}
