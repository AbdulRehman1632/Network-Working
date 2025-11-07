import React from 'react'
import ServicesCustomBanner from '../../../Utils/Constant/ServicesCustomBanner/ServicesCustomBanner'
import { DigitalMarketingData, DigitalMarketingFaqs } from '../../../Components/ServicesComponents/ServicesListComponent/DigitalMarketingComponent/MarketingData'
import ServicesContentBanner from '../../../Utils/Constant/ServicesContentBanner/ServicesContentBanner'
import CustomFaqs from '../../../Utils/Constant/CustomFaqs/CustomFaqs'

const DigitalMarketing = () => {
  return (
    <div>

           <ServicesCustomBanner image="https://res.cloudinary.com/dpm8fa6gn/image/upload/v1755961809/pexels-antoni-shkraba-4348404-1-scaled-1_pvd7nr.webp" 
  heading="Digital Marketing Solutions"/>

  <ServicesContentBanner banners={DigitalMarketingData} />

  <CustomFaqs faqs={DigitalMarketingFaqs} />
      
    </div>
  )
}

export default DigitalMarketing
