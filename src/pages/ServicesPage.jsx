import React from 'react'
import '../pages/ServicesPage.css'
import Navbar from '../components/Navbar/Navbar'
import Footer from '../components/Footer/Footer'

const ServicesPage = () => {
  return (
    <>
      <Navbar scrollValue={60} />

      <section className="services-page">

        <div className="services-page-heading">

          <span>Services Offered by AFLISH Group of Companies </span>

          <h1>
            Empowering Society
            Through Innovation
          </h1>

        </div>

        <div className="services-page-grid">
 <div className="services-page-card">

  {/* SERVICE IMAGE */}

  <div className="service-image">

    <img
     src="/images/img2.jpeg"
      alt="Loan Assistance"
    />

    </div>
  <h2>Loan Assistance Services</h2>
              <p>AFLISH Group of Companies helps individuals who face difficulties in obtaining loans from banks or financial institutions. </p>
 <p>Services Include: 
 Personal Loan Assistance 
 Business Loan Guidance 
 Vehicle Loan Support
  Property Loan Assistance
  Financial Consultation 
  Loan Waiver Support Awareness
  The company aims to help people fulfill their dreams of business growth, home ownership, and financial stability. 
 
            </p>
</div>
          
          <div className="services-page-card">

  <h2>Credit Card Services</h2>

  <p>
   Many individuals are unable to access banking facilities or credit cards due to limited financial records. 
 AFLISH Group of Companies supports eligible individuals by guiding them regarding: 

 Credit Card Assistance 
  Financial Documentation
  Banking Awareness
 Credit Management Support 
  </p>

</div>
<div className="services-page-card">

  <h2>E-Commerce Sector</h2>

  <p>
    
The company also works in the field of e-commerce by promoting digital business opportunities and online growth. 
  Objectives:
Supporting small businesses
 Promoting online selling 
Encouraging digital entrepreneurship 
 Helping youth generate income online 
  </p>

</div>
<div className="services-page-card">

<h2>Property & Real Estate</h2>
  <p>
   AFLISH Group of Companies assists people in property-related guidance and investment opportunities.
Services:
  Property Consultation
Real Estate Assistance 
  Investment Guidance
 Affordable Property Solutions 
  </p>

</div>
<div className="services-page-card">

<h2>Franchise Partner Opportunities</h2>
  <p>
    The company believes in creating entrepreneurs and employment opportunities across India. 
 Franchise Benefits: 
   Business Growth Opportunities
 Independent Income Source 
 Brand Partnership 
 Regional Expansion 
  </p>

</div>
<div className="services-page-card">

<h2>Vehicle Loan Support</h2>
  <p>
    The company helps individuals achieve their dream of owning vehicles through vehicle loan support and financial guidance. 
 Vehicle Categories: 
    Two-Wheelers
  Cars
  Commercial Vehicles 
  Business Transport 
  </p>

</div>
<div className="services-page-card">

<h2>Social Welfare Activities</h2>
  <p>
AFLISH Group of Companies also focuses on: 
 Education Support 
 Healthcare Awareness 
  Economic Development 
  Employment Opportunities 
  Financial Awareness Programs 
The company believes that social progress is the foundation of a stronger nation.
  </p>

</div>

        </div>

      </section>

      <Footer />
    </>
  )
}

export default ServicesPage

