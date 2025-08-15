import React from 'react';
import Title from '../components/Title';  
import { assets } from '../assets/assets'; 
import NewsLetterBox from '../components/NewsLetterBox';
const About = () => {
  return (
    <div>
      {/* Heading Section */}
      <div className="text-2xl text-center pt-8 border-t">
        <Title text1={'ABOUT '} text2={'US'} />
      </div>

      {/* Main Content Section */}
      <div className="my-10 flex flex-col md:flex-row gap-16">
        {/* About Image */}
        <img 
          className="w-full md:max-w-[450px]" 
          src={assets.about_img} 
          alt="About Us" 
        />

        {/* Text Section */}
        <div className="flex flex-col justify-center gap-6 md:w-2/4 text-gray-600">
          <p>
            Welcome to our store! We offer top-quality products carefully selected 
            to meet your needs. Our team is passionate about delivering the best 
            shopping experience.
          </p>
          <p>
            Our journey began with a simple mission — to make online shopping easy, 
            enjoyable, and reliable. Thank you for choosing us!
          </p>
        </div>
      </div>

      {/* Why Choose Us Section */}
      <div className="text-xl py-4">
        <Title text1={'WHY   '} text2={'CHOOSE  US'} />

        <div className='flex flex-col md:flex-row text-sm mb-20'>
          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Quality Assurance:</b>
            <p className='text-gray-600'>
              We meticulously select and vet each product to ensure top-notch quality.
            </p>
          </div>

          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Convenience:</b>
            <p className='text-gray-600'>
              With our user-friendly interface and hassle-free checkout, shopping is a breeze.
            </p>
          </div>

          <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
            <b>Exceptional Customer Service:</b>
            <p className='text-gray-600'>
              Our team of dedicated professionals is here to assist you every step of the way.
            </p>
          </div>
        </div>

        <NewsLetterBox />
      </div>
    </div>
  );
};

export default About;
