import React from 'react'
import MainBanner from '../../Components/HomeComponent/MainBanner/MainBanner'
import CenterSection from '../../Components/HomeComponent/CenterSection/CenterSection'
import DeliveringBusiness from '../../Components/HomeComponent/DeliveringBusiness/DeliveringBusiness'
import ServicesCard from '../../Components/ServicesComponents/ServicesCards/ServicesCard'
import { Box, Typography } from '@mui/material'
import ParticlesBackground from '../../Utils/Constant/ParticlesBackground/ParticlesBackground'
import OurClients from '../../Components/HomeComponent/OurClients/OurClients'
import DoubleSection from '../../Components/HomeComponent/DoubleSection/DoubleSection'
import { aboutData, chooseUsData } from '../../Components/HomeComponent/DoubleSection/DoubleSectionData'
import AwardWinning from '../../Components/HomeComponent/AwardWinning/AwardWinning'
import PricingCards from '../../Components/PricingComponent/PricingCards/PricingCards.jsx'
import AnimatedUnderlineHeading from '../../Utils/Constant/AnimatedUnderlineHeading/AnimatedUnderlineHeading'
import CounterBox from "../../Components/HomeComponent/CounterBox/CounterBox.jsx"
import ButtonBgImageBanner from '../../Utils/Constant/ButtonBgImageBanner/ButtonBgImageBanner.jsx'
// import CircularText from '../../Utils/Constant/Bits/CircularText/CircularText.jsx'
// import CircularText from '../../Utils/Constant/Bits/CircularText/CircularText.jsx'

const Home = () => {
  return (
    <div>

       <Box sx={{ position: "relative", overflow: "hidden" }}>

      
      <ParticlesBackground />

      <MainBanner />
    </Box>
        
        {/* <MainBanner/> */}

        <DoubleSection {...aboutData}/>

        <DeliveringBusiness/>
        


        <AwardWinning/>

        <CounterBox/>

        
        <DoubleSection {...chooseUsData}/>

        {/* <ChooseUsSection/> */}

        <ServicesCard/>

        <CenterSection/>
        {/* <ContactUs/> */}
        <OurClients/>



         <Typography variant="h3" fontWeight="bold" sx={{ mb: 3 }}>
          <AnimatedUnderlineHeading text="Our Pricing Structure" />
        </Typography>

        <PricingCards/>

        <ButtonBgImageBanner heading="If You Want To Design Or Develop Your Project." 
  buttonText="Get a Quote"/>



  

















































        {/* <Demo2/> */}

        {/* <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        background: "#191c29",
      }}
    >
      <Demo
        link="https://www.mythrillfiction.com/the-dark-rider"
        cover="https://ggayane.github.io/css-experiments/cards/dark_rider-cover.jpg"
        title="https://ggayane.github.io/css-experiments/cards/dark_rider-title.png"
        character="https://ggayane.github.io/css-experiments/cards/dark_rider-character.webp"
      />
      <Demo
        link="https://www.mythrillfiction.com/force-mage"
        cover="https://ggayane.github.io/css-experiments/cards/force_mage-cover.jpg"
        title="https://ggayane.github.io/css-experiments/cards/force_mage-title.png"
        character="https://ggayane.github.io/css-experiments/cards/force_mage-character.webp"
      />

      <Demo
        link="https://www.mythrillfiction.com/force-mage"
        cover="https://brightspotcdn.byu.edu/dims4/default/841f0c6/2147483647/strip/true/crop/500x762+0+0/resize/500x762!/quality/90/?url=https%3A%2F%2Fbrigham-young-brightspot-us-east-2.s3.us-east-2.amazonaws.com%2F41%2F71%2Fd7d439b4fbd9ccee241416bf8d5c%2Fsorcerors-stone.jpg"
        title="https://ggayane.github.io/css-experiments/cards/force_mage-title.png"
        character="https://e7.pngegg.com/pngimages/857/1007/png-clipart-harry-potter-harry-potter-wand-movies-harry-potter-thumbnail.png"
      />
      
    </Box> */}
      
    </div>
  )
}

export default Home
