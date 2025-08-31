import React, { useRef } from 'react'
import './Testimonials.css'
import user_1 from '../../assets/user-1.jpg'
import user_2 from '../../assets/user-2.jpg'
import user_3 from '../../assets/user-3.jpg'
import user_4 from '../../assets/user-4.jpg'

const Testimonials = () => {

    const slider = useRef();
    let tx = 0;

const slideForward = () =>{
        if(tx > -50){
            tx -=25;
        }
        slider.current.style.transform = `translateX(${tx}%)`;
}

const slideBackward = () =>{
        if(tx < 0){
            tx +=25;
        }
        slider.current.style.transform = `translateX(${tx}%)`;
}



  return (
    <div className='testimonials'>
      <i className="ri-arrow-right-line naxt-btn" onClick={slideForward}></i>
      <i className="ri-arrow-left-line back-btn" onClick={slideBackward}></i>
      <div className="slider">
        <ul ref = {slider}>
            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src= {user_1} alt="" />
                        <div>
                            <h3>William jackson</h3>
                            <span>Edusity, USA</span>
                        </div>
                    </div>
                    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Impedit in quod, adipisci nisi, aperiam aspernatur tempora atque sit aliquam quidem repellendus officiis velit ullam corrupti facere. Corrupti aperiam, dolores vel modi tempora minima iste expedita eaque nisi velit minus necessitatibus?</p>
                </div>
            </li>

            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src= {user_2} alt="" />
                        <div>
                            <h3>William jackson</h3>
                            <span>Edusity, USA</span>
                        </div>
                    </div>
                    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Impedit in quod, adipisci nisi, aperiam aspernatur tempora atque sit aliquam quidem repellendus officiis velit ullam corrupti facere. Corrupti aperiam, dolores vel modi tempora minima iste expedita eaque nisi velit minus necessitatibus?</p>
                </div>
            </li>

            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src= {user_3} alt="" />
                        <div>
                            <h3>William jackson</h3>
                            <span>Edusity, USA</span>
                        </div>
                    </div>
                    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Impedit in quod, adipisci nisi, aperiam aspernatur tempora atque sit aliquam quidem repellendus officiis velit ullam corrupti facere. Corrupti aperiam, dolores vel modi tempora minima iste expedita eaque nisi velit minus necessitatibus?</p>
                </div>
            </li>

            <li>
                <div className="slide">
                    <div className="user-info">
                        <img src= {user_4} alt="" />
                        <div>
                            <h3>William jackson</h3>
                            <span>Edusity, USA</span>
                        </div>
                    </div>
                    <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Impedit in quod, adipisci nisi, aperiam aspernatur tempora atque sit aliquam quidem repellendus officiis velit ullam corrupti facere. Corrupti aperiam, dolores vel modi tempora minima iste expedita eaque nisi velit minus necessitatibus?</p>
                </div>
            </li>
        </ul>
      </div>
    </div>
  )
}

export default Testimonials
