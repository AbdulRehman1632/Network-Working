import React from 'react'
import ServicesCustomBanner from '../../../Utils/Constant/ServicesCustomBanner/ServicesCustomBanner'
import { AutomationData,AutomationFaqs } from '../../../Components/ServicesComponents/ServicesListComponent/AIAutomationComponent/AutomationData'
import ServicesContentBanner from '../../../Utils/Constant/ServicesContentBanner/ServicesContentBanner'
import CustomFaqs from '../../../Utils/Constant/CustomFaqs/CustomFaqs'

const AIAutomation = () => {
  return (
    <div>
       <ServicesCustomBanner image="https://res.cloudinary.com/dpm8fa6gn/image/upload/v1755961809/pexels-antoni-shkraba-4348404-1-scaled-1_pvd7nr.webp" 
  heading="AI Automation Solutions"/>

  <ServicesContentBanner banners={AutomationData} />;

  <CustomFaqs faqs={AutomationFaqs} />
      
    </div>
  )
}

export default AIAutomation
