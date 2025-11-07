import React from 'react'
import ServicesCustomBanner from '../../../Utils/Constant/ServicesCustomBanner/ServicesCustomBanner'
import ServicesContentBanner from '../../../Utils/Constant/ServicesContentBanner/ServicesContentBanner'
import { webDevBannersData, webDevFaqs } from '../../../Components/ServicesComponents/ServicesListComponent/WebDevComponent/WebDevData'
import CustomFaqs from '../../../Utils/Constant/CustomFaqs/CustomFaqs'

const WebsiteDevelopment = () => {
  return (
    <div>

       <ServicesCustomBanner image="https://res.cloudinary.com/dpm8fa6gn/image/upload/v1755961809/pexels-antoni-shkraba-4348404-1-scaled-1_pvd7nr.webp" 
  heading="Web Development Solutions"/>

  <ServicesContentBanner banners={webDevBannersData} />;

  <CustomFaqs faqs={webDevFaqs}/>
      
    </div>
  )
}

export default WebsiteDevelopment
