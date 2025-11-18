import React from 'react'
import'./Home.css'

import hero_banner from '../../assets/hero_banner.jpg'
import hero_title from '../../assets/hero_title.png'
import play_icon from '../../assets/play_icon.png'
import info_icon from '../../assets/info_icon.png'
import TitileCards from '../../Components/TitileCards/TitileCards'
import Footer from '../../Components/Footer/Footer'
import Navbar from '../../Components/Navbar/Navbar'
const Home = () => {
  return (
    <>
      <Navbar/>
      <div className='home'>
        
        <div className="hero">
        <img src={hero_banner} alt="" className='banner-img'/>
        <div className="hero-caption">
          <img src={hero_title} alt=""className='caption-img' />
          <p>Discovering his ties to a secret ancient order, a yong man living in mordern India embark on
            a quest to save the city from an immortal villain.
            
          </p>
          <div className="hero-btns">
            <button className='btn'><img src={play_icon} alt="" />Play</button>
            <button className='btn dark-btn'><img src={info_icon} alt="" />More info</button>
          </div>
          <TitileCards/>
        </div>
      </div>
      <div className="more-cards">
      <TitileCards  title={"Blockbuster Movies"} category={"top_rated"}/>
      <TitileCards title={"Only On ReelFlix"} category={"popular"}/>
      <TitileCards title={"Upcoming Movies"} category={"upcoming"}/>
      <TitileCards title={"Top Pics for you"} category={"now_playing"}/>

      <Footer/>
    
      </div>
      </div>
    </>
  )
}

export default Home