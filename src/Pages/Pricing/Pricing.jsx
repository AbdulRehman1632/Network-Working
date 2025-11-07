import React from 'react'
import PricingCards from '../../Components/PricingComponent/PricingCards/PricingCards.jsx'
import { Box } from '@mui/material'
import AnimatedUnderlineHeading from '../../Utils/Constant/AnimatedUnderlineHeading/AnimatedUnderlineHeading.jsx'

const Pricing = () => {
  return (
    <div>

      <Box sx={{ mt: 5 }}>
  <AnimatedUnderlineHeading 
    text="Our Pricing Packages" 
    align="center" 
    color="white" 
  />
</Box>

      <PricingCards/>
      
    </div>
  )
}

export default Pricing
