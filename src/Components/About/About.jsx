import React from 'react'
import './About.css'
import about_img from '../../assets/about.jpg'



const About = () => {
  return (
    <div className='about'>
      <div className="about-left">
        <img src= {about_img} className='about-img' />
        <i class="ri-play-circle-fill play-icon"></i>
      </div>
      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Lorem ipsum dolor sit.</h2>
        <p>
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Veritatis debitis minus distinctio ad odit repellat quidem illo similique in itaque! Amet maiores similique excepturi, ea sit omnis dolorum nostrum aspernatur aperiam corrupti quo eaque quisquam illum ipsa nisi adipisci odit voluptates iusto voluptatum praesentium quod. Reprehenderit dolorem inventore exercitationem ea. <br /><br />
            Lorem, ipsum dolor sit amet consectetur adipisicing elit. Nam explicabo non debitis obcaecati aperiam eveniet tempora accusantium quod nostrum iure laudantium, necessitatibus et. Adipisci dignissimos ex facilis culpa porro? Ducimus natus omnis consectetur explicabo facilis iste aliquam, asperiores alias voluptatibus! Sapiente ullam officia pariatur explicabo numquam quas aperiam tenetur esse?
        </p>
      </div>
    </div>
  )
}

export default About
