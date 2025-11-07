import React, { useState } from "react";
import {
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
  Box,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AnimatedUnderlineHeading from "../AnimatedUnderlineHeading/AnimatedUnderlineHeading";

const CustomFaqs = ({ faqs }) => {
  // ✅ First FAQ open by default
  const [expanded, setExpanded] = useState(0);

  const handleChange = (panel) => (event, isExpanded) => {
    setExpanded(isExpanded ? panel : false);
  };

  return (
    <Box
      sx={{
        backgroundColor: "black",
        color: "white",
        py: 6,
        px: { xs: 2, md: 6 },
        textAlign: "center",
      }}
    >
      {/* Heading */}
      <Typography variant="h4" gutterBottom sx={{ fontWeight: "bold", mb: 4 }}>
        <Box sx={{ mt: 0 }}>
          <AnimatedUnderlineHeading text="Frequently Asked Questions" />
        </Box>
      </Typography>

      {/* FAQs */}
      <Box
        sx={{
          maxWidth: "900px",
          margin: "0 auto",
          textAlign: "left",
        }}
      >
        {faqs.map((faq, index) => (
          <Accordion
            key={index}
            expanded={expanded === index}
            onChange={handleChange(index)}
            sx={{
              backgroundColor: "#1c1c1c",
              color: "white",
              mb: 2,
              boxShadow: "none",
              borderRadius: "8px",
              overflow: "hidden",
              "&:before": { display: "none" },
              transition: "all 0.3s ease",
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: "white" }} />}
              sx={{
                backgroundColor: expanded === index ? "teal" : "#1c1c1c",
                transition: "background-color 0.3s ease",
                "&:hover": {
                  backgroundColor:
                    expanded === index ? "teal" : "#2a2a2a",
                },
              }}
            >
              <Typography
                variant="subtitle1"
                sx={{
                  fontWeight: "600",
                  color: "white",
                }}
              >
                {faq.question}
              </Typography>
            </AccordionSummary>
            <AccordionDetails>
              <Typography
                variant="body2"
                sx={{ color: "grey.300", lineHeight: 1.6 }}
              >
                {faq.answer}
              </Typography>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Box>
  );
};

export default CustomFaqs;
