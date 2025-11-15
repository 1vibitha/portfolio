import React from 'react'
import './myprojects.css'
import IMG1 from '../../assets/img5.jpg'
import IMG2 from '../../assets/img2.png'
import IMG3 from '../../assets/img3.png'
import IMG4 from '../../assets/img4.png'

const Myprojects = () => {
  return (
    <section id='myprojects'>

      <h5>My Recent Works</h5>
      <h2>Projects</h2>

      <div className="container portfolio__container">

        <article className='portfolio__item'>
            <div className="portfolio__item-image">
                <img src={IMG1} alt="" />
            </div>
            <h3>Hospital Management System</h3>
            <small className='text-light'>Django| Python | Html | Css</small>
            <div className="portfolio__item-cta">
              <a href="https://github.com/1vibitha/Hospital_Management_System.git" target="_blank" rel='noreferrer' className='btn'>Github</a>
            </div>
              
        </article>
        <article className='portfolio__item'>
            <div className="portfolio__item-image">
                <img src={IMG2} alt="" />
            </div>
            <h3>Car Rental System</h3>
            <small className='text-light'>Django| Python | Html | Css</small>
            <div className="portfolio__item-cta">
              <a href="https://github.com/1vibitha/car-rental-system" target="_blank" rel='noreferrer' className='btn'>Github</a>  
            </div>
            
        </article>
        <article className='portfolio__item'>
            <div className="portfolio__item-image">
                <img src={IMG4} alt="" />
            </div>
            <h3>My Portfolio(This website)</h3>
            <small className='text-light'>ReactJs</small>
            <div className="portfolio__item-cta">
              <a href="https://github.com/Thakshila-Bandara/my-portfolio" target="_blank" rel='noreferrer' className='btn'>Github</a>
            </div>
            
        </article>
        <article className='portfolio__item'>
            <div className="portfolio__item-image">
                <img src={IMG3} alt="" />
            </div>
            <h3>Grocery Delivery</h3>
            <small className='text-light'>MERN Stack | Tailwin Css </small>
            <div className="portfolio__item-cta">
              <a href="https://github.com/1vibitha/main_pro.git" target="_blank" rel='noreferrer' className='btn'>Github</a>
                         </div>
            
        </article>
      </div>
    </section>
  )
}

export default Myprojects