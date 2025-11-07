// import React from "react";
// import { Box } from "@mui/material";

// const Demo = ({ cover, title, character, link }) => (
//   <Box
//     component="a"
//     href={link}
//     target="_blank"
//     rel="noopener noreferrer"
//     sx={{
//       textDecoration: "none",
//       "--card-height": "300px",
//       "--card-width": "200px",
//       display: "flex",
//       justifyContent: "center",
//       alignItems: "flex-end",
//       position: "relative",
//       width: "var(--card-width)",
//       height: "var(--card-height)",
//       perspective: "2500px",
//       margin: "0 50px",
//       "&:hover .wrapper": {
//         transform: "perspective(900px) translateY(-5%) rotateX(25deg)",
//         boxShadow: "2px 35px 32px -8px rgba(0,0,0,0.75)",
//       },
//       "&:hover .title": {
//         transform: "translate3d(0, -50px, 100px)",
//       },
//       "&:hover .character": {
//         opacity: 1,
//         transform: "translate3d(0, -30%, 100px)",
//       },
//     }}
//   >
//     {/* Background wrapper with blur gradient */}
//     <Box
//       className="wrapper"
//       sx={{
//         transition: "all 0.5s",
//         position: "absolute",
//         width: "100%",
//         height: "100%",
//         zIndex: -1,
//         "&::before, &::after": {
//           content: '""',
//           position: "absolute",
//           left: 0,
//           width: "100%",
//           opacity: 0,
//           transition: "all 0.5s",
//         },
//         "&::before": {
//           top: 0,
//           height: "100%",
//           backgroundImage:
//             "linear-gradient(to top, transparent 46%, rgba(12,13,19,0.5) 68%, rgba(12,13,19,1) 97%)",
//         },
//         "&::after": {
//           bottom: 0,
//           height: "80px",
//           backgroundImage:
//             "linear-gradient(to bottom, transparent 46%, rgba(12,13,19,0.5) 68%, rgba(12,13,19,1) 97%)",
//           opacity: 1,
//         },
//         ".MuiBox-root:hover &::before, .MuiBox-root:hover &::after": {
//           opacity: 1,
//         },
//         ".MuiBox-root:hover &::after": {
//           height: "120px",
//         },
//       }}
//     >
//       <Box
//         component="img"
//         src={cover}
//         alt="cover"
//         sx={{
//           width: "100%",
//           height: "100%",
//           objectFit: "cover",
//         }}
//       />
//     </Box>

//     {/* Title Image */}
//     <Box
//       component="img"
//       src={title}
//       alt="title"
//       className="title"
//       sx={{
//         width: "100%",
//         transition: "transform 0.5s",
//       }}
//     />

//     {/* Character Image */}
//     <Box
//       component="img"
//       src={character}
//       alt="character"
//       className="character"
//       sx={{
//         width: "100%",
//         opacity: 0,
//         position: "absolute",
//         zIndex: -1,
//         transition: "all 0.5s",
//       }}
//     />
//   </Box>
// );

// export default Demo;
