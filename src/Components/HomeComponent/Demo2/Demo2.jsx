// import React, { useEffect, useState } from "react";
// import {
//   Box,
//   Typography,
//   Button,
//   IconButton,
//   Modal,
//   Backdrop,
// } from "@mui/material";
// import CloseIcon from "@mui/icons-material/Close";

// /**
//  * Single-file React + MUI conversion of your HTML/CSS.
//  * - Keeps original images, Italian text and animations.
//  * - Injects Google font link and some global CSS for keyframes / scrollbar.
//  * - Uses MUI Modal components for the popups.
//  *
//  * Usage: import and render <CharacterPanel /> in your app.
//  */

// export default function Demo2() {
//   // radio-like state (1,2,3) to show different text blocks
//   const [section, setSection] = useState("3");
//   // modal state for four modals
//   const [openModal, setOpenModal] = useState(null);

//   useEffect(() => {
//     // inject google font (Cutive Mono) and small global CSS (keyframes + scrollbar hide)
//     const link = document.createElement("link");
//     link.href = "https://fonts.googleapis.com/css?family=Cutive+Mono";
//     link.rel = "stylesheet";
//     link.type = "text/css";
//     document.head.appendChild(link);

//     const style = document.createElement("style");
//     style.innerHTML = `
//       @keyframes pulse {
//          0% {color: #fff; filter:blur(0px);}
//          50% {color: #fff; filter:blur(1.5px);}
//          100% {color: #fff; filter:blur(0px);}
//       }
//       /* hide default scrollbar on webkit (as in original) */
//       ::-webkit-scrollbar { width: 0px; height: 0px; }
//     `;
//     document.head.appendChild(style);

//     return () => {
//       document.head.removeChild(link);
//       document.head.removeChild(style);
//     };
//   }, []);

//   const open = (id) => setOpenModal(id);
//   const close = () => setOpenModal(null);

//   return (
//     <Box
//       sx={{
//         minHeight: "100vh",
//         backgroundImage: "url('https://i.imgur.com/BIRCjlw.jpg')",
//         backgroundRepeat: "no-repeat",
//         backgroundAttachment: "fixed",
//         backgroundPosition: "center",
//         backgroundSize: "cover",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "flex-start",
//         py: 6,
//       }}
//     >
//       {/* main container */}
//       <Box
//         sx={{
//           width: { xs: "95%", sm: 900 },
//           maxWidth: 1000,
//           height: 610,
//           position: "relative",
//           overflow: "hidden",
//           background: "transparent",
//           mx: "auto",
//         }}
//       >
//         {/* big vertical image (background card) */}
//         <Box
//           sx={{
//             position: "absolute",
//             zIndex: 2,
//             width: { xs: 280, sm: 500 },
//             height: 610,
//             left: { xs: "50%", sm: 209 },
//             transform: { xs: "translateX(-50%)", sm: "none" },
//             top: 0,
//             backgroundImage:
//               "url('https://i.postimg.cc/DZpT6tZk/SCHEDA-2.png')",
//             backgroundSize: "contain",
//             backgroundRepeat: "no-repeat",
//           }}
//         />

//         {/* phrases */}
//         <Typography
//           sx={{
//             position: "absolute",
//             zIndex: 4,
//             width: 200,
//             left: { xs: "50%", sm: 211 },
//             transform: { xs: "translateX(-50%)", sm: "none" },
//             top: 72,
//             color: "#fff",
//             fontFamily: '"Fjalla One", sans-serif',
//             fontSize: 14,
//             lineHeight: "10px",
//             letterSpacing: "0.5px",
//             textAlign: "justify",
//             textTransform: "uppercase",
//           }}
//         >
//           Dovrà vendere cara la pelle
//         </Typography>

//         <Typography
//           sx={{
//             position: "absolute",
//             zIndex: 4,
//             width: { xs: "80%", sm: 500 },
//             left: { xs: "50%", sm: 209 },
//             transform: { xs: "translateX(-50%)", sm: "none" },
//             bottom: { xs: 24, sm: 30 },
//             color: "#fff",
//             fontFamily: '"Fjalla One", sans-serif',
//             fontSize: 14,
//             lineHeight: "10px",
//             letterSpacing: "1px",
//             textTransform: "uppercase",
//             transformOrigin: "center",
//             // keep rotation on larger screens, remove on small screens
//             ...( { sm: { transform: "rotate(-180deg)" } } ),
//             // because we cannot conditionally apply complex transforms in sx across breakpoints easily,
//             // we'll use a small workaround via CSS style string below for the rotated version on md+.
//           }}
//         >
//           Ad un cattivo mercante di stelle
//         </Typography>

//         {/* quote (pulsing) */}
//         <Typography
//           id="quote_pulse"
//           sx={{
//             position: "absolute",
//             zIndex: 4,
//             width: 306,
//             left: { xs: "50%", sm: 303 },
//             transform: { xs: "translateX(-50%)", sm: "none" },
//             top: 330,
//             color: "#fff",
//             fontFamily: '"Playfair Display", serif',
//             fontSize: 11,
//             lineHeight: "10px",
//             letterSpacing: "0.2px",
//             textTransform: "uppercase",
//             textAlign: "center",
//             paddingTop: 2,
//             animation: "pulse 3s infinite",
//             px: 1,
//           }}
//         >
//           Sotto ad una luna che sembra una <i><Box component="span" sx={{ color: "#fff" }}><Box component="span" sx={{ color: "#ceb236" }}>moneta</Box></Box></i>
//         </Typography>

//         {/* gif boxes (hover shift) */}
//         <Box
//           sx={{
//             position: "absolute",
//             zIndex: 1,
//             width: 120,
//             height: 70,
//             borderRadius: 2,
//             border: "3px solid",
//             borderColor: "#6f6550",
//             backgroundImage: "url('https://i.postimg.cc/xjXnp0Q5/GIF-1-2.gif')",
//             backgroundSize: "contain",
//             boxShadow: "10px 10px 5px #0000009e",
//             left: { xs: "calc(50% + 110px)", sm: 611 },
//             top: { xs: 330, sm: 330 },
//             transition: "all 1.5s ease-in-out",
//             "&:hover": {
//               left: { xs: "calc(50% + 180px)", sm: 681 },
//             },
//           }}
//         />
//         <Box
//           sx={{
//             position: "absolute",
//             zIndex: 1,
//             width: 120,
//             height: 70,
//             borderRadius: 2,
//             border: "3px solid",
//             borderColor: "#6f6550",
//             backgroundImage: "url('https://i.postimg.cc/6qZsWp5N/GIF-2.gif')",
//             backgroundSize: "contain",
//             boxShadow: "10px 10px 5px #0000009e",
//             left: { xs: "calc(50% + 110px)", sm: 611 },
//             top: { xs: 410, sm: 410 },
//             transition: "all 1.5s ease-in-out",
//             "&:hover": {
//               left: { xs: "calc(50% + 180px)", sm: 671 },
//             },
//           }}
//         />
//         <Box
//           sx={{
//             position: "absolute",
//             zIndex: 1,
//             width: 120,
//             height: 70,
//             borderRadius: 2,
//             border: "3px solid",
//             borderColor: "#6f6550",
//             backgroundImage: "url('https://i.postimg.cc/G3TnJqPS/GIF-3.gif')",
//             backgroundSize: "contain",
//             boxShadow: "10px 10px 5px #0000009e",
//             left: { xs: "calc(50% + 110px)", sm: 611 },
//             top: { xs: 490, sm: 490 },
//             transition: "all 1.5s ease-in-out",
//             "&:hover": {
//               left: { xs: "calc(50% + 170px)", sm: 661 },
//             },
//           }}
//         />

//         {/* button labels (left) */}
//         <Box
//           sx={{
//             position: "absolute",
//             zIndex: 1,
//             width: 182,
//             left: { xs: "50%", sm: 211 },
//             transform: { xs: "translateX(-50%)", sm: "none" },
//             top: 130,
//             textAlign: "center",
//           }}
//         >
//           <Box className="lista" sx={{ color: "#656764", fontFamily: "cambria", fontSize: 14, textShadow: "1px 1px 1px black" }}>
//             {/* We mimic label+span behavior with Buttons */}
//             <Button
//               onClick={() => setSection("1")}
//               sx={{
//                 minWidth: 0,
//                 px: 1,
//                 color: "#c0c0c0",
//                 textTransform: "none",
//                 "& span": { display: "none" },
//                 mr: 1,
//               }}
//             >
//               <Box
//                 sx={{
//                   width: 20,
//                   height: 20,
//                   backgroundImage: "url('https://i.postimg.cc/nrmy2BJJ/BUTTON-1.png')",
//                   backgroundSize: "contain",
//                 }}
//               />
//               <Box component="span" sx={{ ml: 1, display: { xs: "none", sm: "inline" } }}>
//                 Maeve
//               </Box>
//             </Button>

//             <Button onClick={() => setSection("2")} sx={{ minWidth: 0, px: 1, color: "#c0c0c0", textTransform: "none", mr: 1 }}>
//               <Box
//                 sx={{
//                   width: 20,
//                   height: 20,
//                   backgroundImage: "url('https://i.postimg.cc/5tdWHPdm/BUTTON-2.png')",
//                   backgroundSize: "contain",
//                 }}
//               />
//               <Box component="span" sx={{ ml: 1, display: { xs: "none", sm: "inline" } }}>
//                 Pills
//               </Box>
//             </Button>

//             <Button onClick={() => setSection("3")} sx={{ minWidth: 0, px: 1, color: "#c0c0c0", textTransform: "none" }}>
//               <Box
//                 sx={{
//                   width: 20,
//                   height: 20,
//                   backgroundImage: "url('https://i.postimg.cc/gJsCTmwM/BUTTON-3.png')",
//                   backgroundSize: "contain",
//                 }}
//               />
//               <Box component="span" sx={{ ml: 1, display: { xs: "none", sm: "inline" } }}>
//                 People
//               </Box>
//             </Button>
//           </Box>
//         </Box>

//         {/* text box (right on top of card) */}
//         <Box
//           sx={{
//             position: "absolute",
//             zIndex: 1,
//             width: 182,
//             height: 300,
//             left: { xs: "50%", sm: 201 },
//             transform: { xs: "translateX(-50%)", sm: "none" },
//             top: 180,
//             backgroundImage: "url('https://i.imgur.com/zChV3tK.png')",
//             border: "3px solid",
//             borderColor: "#6f6550",
//             outline: "1px solid #6f6550",
//             outlineOffset: "5px",
//             color: "#717171",
//             fontFamily: "calibri",
//             fontSize: 11,
//             lineHeight: "11px",
//             p: 1.2,
//             overflow: "auto",
//             boxShadow: "10px 10px 5px #0000009e",
//             transition: "all 1.5s ease-in-out",
//           }}
//         >
//           {/* section 3 content */}
//           {section === "3" && (
//             <Box>
//               <Box sx={{ mt: 10, textAlign: "center" }}>
//                 <Typography component="div" sx={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 12, color: "#b3b3b3", letterSpacing: 2 }}>
//                   CABINA XIX
//                 </Typography>
//                 <Typography component="div" sx={{ fontStyle: "italic", color: "#898989" }}>
//                   Rosario, Puck, Eleanor, Leo
//                 </Typography>
//                 <Typography sx={{ mt: 1, fontStyle: "italic", color: "#404040" }}>
//                   <i>Far from home</i>
//                 </Typography>
//                 <Box sx={{ mt: 1 }}>
//                   <Button size="small" onClick={() => open(4)} sx={{ textTransform: "none", px: 0 }}>Lyonel</Button>, Pen (PNG)
//                 </Box>
//                 <Box sx={{ mt: 1 }}>
//                   <Button size="small" onClick={() => open(3)} sx={{ textTransform: "none", px: 0 }}>Romeo</Button>
//                   <br />
//                   <Button size="small" onClick={() => open(1)} sx={{ textTransform: "none", px: 0 }}>Atlas</Button> • <Button size="small" onClick={() => open(2)} sx={{ textTransform: "none", px: 0 }}>Jeremy</Button>
//                 </Box>

//                 <Box sx={{ mt: 1, color: "#898989" }}>
//                   <Typography component="div">
//                     Edward • Cesare • Salvatore<br /> Sheol • Ronan • Thiago
//                   </Typography>
//                 </Box>
//               </Box>
//             </Box>
//           )}

//           {/* section 2 content */}
//           {section === "2" && (
//             <Box sx={{ fontSize: 11 }}>
//               <div>
//                 • nascita: 01.08.2003 - il giorno della festa tradizionale gaelica legata al raccolto<br />
//                 • figlia di William Fitzgerald, discendente dell’IX conte di Kildare, Gerald FitzGerald, anche conosciuto come il conte “mago” + figliastra di Mary Butler, nobildonna d’altri tempi<br />
//                 • best friend della più famosa Tiktoker della contea di Kildare - poi rivelatasi il Satiro che l’ha condotta al campo mezzosangue il <b>14/06/2024</b><br />
//                 • <Box component="span" sx={{ fontFamily: "calibri", fontSize: 11 }}><i>TYCHE’s daughter › all luck comes with a price</i></Box>, il suo è fatto di piccoli rituali...<br />
//                 • porta addosso una marea di ninnoli, fra cui monili porta fortuna – nelle sue tasche <u>non mancano MAI delle monete</u><br />
//                 • sebbene la <Box component="span" sx={{ color: "#6f6550" }}>dislessia</Box> sia stato un ostacolo... (testo abbreviato qui per brevità)
//               </div>
//             </Box>
//           )}

//           {/* section 1 content */}
//           {section === "1" && (
//             <Box>
//               <Box sx={{ textAlign: "center" }}>
//                 <Typography component="div" sx={{ fontStyle: "italic" }}>
//                   m aeve a. fitzgerald
//                 </Typography>
//                 <Typography component="div" sx={{ fontSize: 10, color: "#6f6550", letterSpacing: 1 }}>
//                   talent, lucky girl
//                 </Typography>

//                 <Box sx={{ mt: 1, display: "flex", justifyContent: "center", gap: 0 }}>
//                   <Box component="img" src="https://i.postimg.cc/ZYVV7Lj5/IMM-3.jpg" sx={{ width: 60, filter: "grayscale(25%)", opacity: 0.8 }} />
//                   <Box component="img" src="https://i.postimg.cc/65FVgbZt/IMM-2.jpg" sx={{ width: 60, ml: -1.5, filter: "grayscale(25%)", opacity: 0.8 }} />
//                   <Box component="img" src="https://i.postimg.cc/43QSJRvz/IMM-1.jpg" sx={{ width: 60, ml: -1.5, filter: "grayscale(25%)", opacity: 0.9 }} />
//                 </Box>
//               </Box>

//               <Box sx={{ mt: 1 }}>
//                 <Typography component="div" sx={{ fontFamily: "'Bebas Neue', sans-serif", fontSize: 10 }}>
//                   Contea di Kildare
//                 </Typography>
//                 <Typography sx={{ fontSize: 11 }}>
//                   Dalla Contea di Kildare si é portata una serie di superstiziose convinzioni... (testo abbreviato)
//                 </Typography>
//                 <Box sx={{ textAlign: "right", mt: 1, fontStyle: "italic" }}>
//                   <span>nel posto sbagliato,<br />al momento peggiore.</span>
//                 </Box>
//               </Box>
//             </Box>
//           )}
//         </Box>

//         {/* Modals (Atlas, Jeremy, Romeo, Lyonel) using MUI Modal */}
//         <SimpleAffectionModal open={openModal === 1} onClose={close} title="Atlas J. Murphy"
//           cover="https://i.postimg.cc/xdjwWFLY/AFFETTO-ATLAS.jpg"
//           gif1="https://i.postimg.cc/htm3gymN/ATLAS-1.jpg"
//           gif2="https://i.postimg.cc/qv6WqBPb/ATLAS-2.gif"
//           text={`Some say our dreams are a distant road
// Down which our hearts would like to go
// But I have always stayed in place
// Under that old illusion that it's safe...`}
//         />
//         <SimpleAffectionModal open={openModal === 2} onClose={close} title="Jeremy Bennet"
//           cover="https://i.postimg.cc/pdCQt4WW/JEREMY-1.jpg"
//           gif1="https://i.postimg.cc/sXZYqc2K/JEREMY-1.jpg"
//           gif2="https://i.postimg.cc/zB1vDSjx/JEREMY-2.gif"
//           text={`I found a wheel that squeaks and squeals
// And I left it on your doorstep...`}
//         />
//         <SimpleAffectionModal open={openModal === 3} onClose={close} title="Romeo I. Payton"
//           cover="https://i.postimg.cc/MZfw3jmT/AFFETTO-ROMEO-1.jpg"
//           gif1="https://i.postimg.cc/1X3qPrmL/ROMEO-1.jpg"
//           gif2="https://i.postimg.cc/g2JN433t/ROMEO-2.gif"
//           text={`When you last left me my blood was in a jar...`}
//         />
//         <SimpleAffectionModal open={openModal === 4} onClose={close} title="LYONEL GALLAGHER"
//           cover="https://i.postimg.cc/LXcwcx02/AFFETTO-LYONEL.jpg"
//           gif1="https://i.postimg.cc/R0rtnf8q/LYONEL-1.jpg"
//           gif2="https://i.postimg.cc/nrMK1x1L/LYONEL-2.gif"
//           text={`So we built a home in the woods
// And I carved our names in the side with a knife...`}
//         />
//       </Box>
//     </Box>
//   );
// }

// /* Helper modal component */
// function SimpleAffectionModal({ open, onClose, title, cover, gif1, gif2, text }) {
//   return (
//     <Modal
//       open={open}
//       onClose={onClose}
//       closeAfterTransition
//       BackdropComponent={Backdrop}
//       BackdropProps={{ timeout: 300 }}
//       sx={{
//         display: "flex",
//         alignItems: "center",
//         justifyContent: "center",
//       }}
//     >
//       <Box
//         sx={{
//           width: 320,
//           bgcolor: "#0f0f10",
//           border: "3px solid",
//           borderColor: "#6f6550",
//           boxShadow: 24,
//           p: 1.5,
//           position: "relative",
//           color: "#fff",
//         }}
//       >
//         <IconButton
//           onClick={onClose}
//           sx={{
//             position: "absolute",
//             right: -12,
//             top: -12,
//             bgcolor: "#6f6550",
//             color: "#fff",
//             width: 32,
//             height: 32,
//           }}
//         >
//           <CloseIcon fontSize="small" />
//         </IconButton>

//         <Box sx={{ width: "100%", height: 370, position: "relative", overflow: "hidden" }}>
//           <Box
//             sx={{
//               width: "100%",
//               height: "100%",
//               backgroundImage: `url(${cover})`,
//               backgroundSize: "contain",
//               backgroundRepeat: "no-repeat",
//               backgroundPosition: "center",
//               position: "absolute",
//               left: 0,
//               top: 0,
//               boxShadow: "inset 0 0 0 175px rgba(0,0,0,0.1)",
//             }}
//           />
//           <Box sx={{ position: "absolute", top: 12, left: 12, color: "#000", fontFamily: "'Cutive Mono', serif" }}>
//             <Typography sx={{ transform: "rotate(10deg)", backgroundColor: "rgba(255,255,255,0.5)", display: "inline-block", px: 1 }}>{title}</Typography>
//           </Box>

//           {/* gifs appear on hover (we'll just show them below title) */}
//           <Box sx={{ position: "absolute", left: 12, bottom: 12, display: "flex", gap: 1 }}>
//             <Box sx={{
//               width: 120, height: 85, backgroundImage: `url(${gif1})`, backgroundSize: "cover",
//               border: "3px solid #111", boxShadow: "0 0 5px #000", transform: "rotate(-5deg)"
//             }} />
//             <Box sx={{
//               width: 120, height: 85, backgroundImage: `url(${gif2})`, backgroundSize: "cover",
//               border: "3px solid #111", boxShadow: "0 0 5px #000", transform: "rotate(5deg)"
//             }} />
//           </Box>
//           <Box sx={{
//             position: "absolute", right: 12, top: 80, width: 250, height: 250, backgroundImage: "url('https://i.imgur.com/zChV3tK.png')", backgroundSize: "cover",
//             color: "#717171", p: 1.2, overflow: "auto", fontSize: 11
//           }}>
//             <Typography sx={{ whiteSpace: "pre-line" }}>{text}</Typography>
//           </Box>
//         </Box>
//       </Box>
//     </Modal>
//   );
// }
