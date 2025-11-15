import React from 'react'
import './about.css'
import myImage from '../../assets/my-new.jpeg'
import {GiGraduateCap} from 'react-icons/gi'
import {BsBookmarkStar} from 'react-icons/bs'
import {TfiWorld} from 'react-icons/tfi'

const About = () => {
  return (
    <section id='about'>
      
      <h5>Get To Know</h5>
      <h2>About Me</h2>

      <div className="container about__container">

          <div className="about__me">
            <div className="about__me-image">
                <img src={myImage} alt="Me" />
            </div>
          </div>

          <div className="about__content">
            <div className="about__cards">

              <article className='about__card'>
                  <GiGraduateCap className='about__icon'/>
                  <h5>Degree</h5>
                  <small>MCA<br /><i>Vidya Academy of Science and Technology</i></small>
              </article>

              <article className='about__card'>
                  <BsBookmarkStar className='about__icon'/>
                  <h5> GPA</h5>
                  <small>9.5</small>
              </article>

             

              

            </div>
            <p>
                    Highly motivated and enthusiastic graduate with a deep passion for Information Technology. Strong foundation in programming languages, web development, and databases gained through academic studies and hands-on projects. A quick learner who is always eager to stay updated with the latest trends and deliver scalable, user-focused solutions.
            </p>

          </div>
      </div>
    </section>
  )
}

export default About