import React, { useContext, useState } from 'react'
import './SideBar.css'
import { assets } from '../../assets/assets'
import { Context } from '../../config/context/Context'

const SideBar = () => {
    const [extended,setExtended]= useState(false)
    const {onSent,prevPrompts,setRecentPrompt} = useContext(Context)
  return (
    <div className='sidebar'>
      <div className="top"> 
        <img onClick={() =>setExtended(prev=>!prev)}className='menu' src={assets.menu_icon} alt="" />
        <div className='new-chat'>
          <img src={assets.plus_icon} alt="" /> 
         {extended?<p> New Chat </p>:null}
        </div>
        {extended
         ?<div className='recent'>
          <p className='recent-title'>Recent</p>
          {prevPrompts}
          <div className='recent-entry'>
            <img src={assets.message_icon} alt=""/>
            <p> What is react... </p>
          </div>
        </div>
        :null
        }
      </div>

      <div className='bottom'>
        <div className="bottom-item recent-entry">
          <img src={assets.question_icon} alt="" />
         {extended?<p> HELP </p>:null}
        </div>
        <div className="bottom-item recent-entry">
          <img src={assets.history_icon} alt="" />
          {extended?<p> ACTIVITY </p>:null}
        </div>
        <div className="bottom-item recent-entry">
          <img src={assets.setting_icon} alt="" />
          {extended?<p> SETTING </p>:null}
        </div>
      </div>
    </div>
  )
}

export default SideBar
