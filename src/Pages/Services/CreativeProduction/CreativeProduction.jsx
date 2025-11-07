import React from 'react'
import ServicesCustomBanner from '../../../Utils/Constant/ServicesCustomBanner/ServicesCustomBanner'
import { ProductionData, ProductionFaqs } from '../../../Components/ServicesComponents/ServicesListComponent/CreativeProductionComponent/ProductionData'
import ServicesContentBanner from '../../../Utils/Constant/ServicesContentBanner/ServicesContentBanner'
import CustomFaqs from '../../../Utils/Constant/CustomFaqs/CustomFaqs'

const CreativeProduction = () => {
  return (
    <div>
       <ServicesCustomBanner image="https://res.cloudinary.com/dpm8fa6gn/image/upload/v1755961809/pexels-antoni-shkraba-4348404-1-scaled-1_pvd7nr.webp" 
  heading="Creative Production And Animation"/>

  <ServicesContentBanner banners={ProductionData} />;

  <CustomFaqs faqs={ProductionFaqs} />
      
    </div>
  )
}

export default CreativeProduction
