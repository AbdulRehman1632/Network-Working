import React from 'react'
import LogoContentArea from "../../../Components/ServicesComponents/ServicesListComponent/LogoDesignComponent/LogoContentArea.jsx"
import ServicesCustomBanner from '../../../Utils/Constant/ServicesCustomBanner/ServicesCustomBanner.jsx'
import ServicesContentBanner from '../../../Utils/Constant/ServicesContentBanner/ServicesContentBanner.jsx'
import { LogoDesignData, logoFaqData } from '../../../Components/ServicesComponents/ServicesListComponent/LogoDesignComponent/LogoData.jsx'
import CustomFaqs from '../../../Utils/Constant/CustomFaqs/CustomFaqs.jsx'

const LogoDesign = () => {
  return (
    <div>
       <ServicesCustomBanner image="https://res.cloudinary.com/dpm8fa6gn/image/upload/v1755961809/pexels-antoni-shkraba-4348404-1-scaled-1_pvd7nr.webp" 
  heading="Logo Design Solutions"/>

  <ServicesContentBanner banners={LogoDesignData} />

  <CustomFaqs faqs={logoFaqData} />
      
    </div>
  )
}

export default LogoDesign
