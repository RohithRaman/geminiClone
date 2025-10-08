import React, { useContext } from 'react'
import { assets } from '../../assets/assets'
import './Main.css'
import { Context } from '../../context/Context'

const Main = () => {

    const {onSend, recentPrompt, showResult, loading, resultData, setInput, input} = useContext(Context)


  return (
    <div className="main">
        <div className="nav">
            <p>Gemini</p>
            <img src={assets.user_icon} alt="" />
        </div>
        <div className="main-container">

            {!showResult
            ? <>
                <div className="greet">
                    <p><span>Hello, Name</span></p>
                    <p>How can I help you today?</p>
                </div>
                <div className="cards">
                    <div className="card">
                        <p>place</p>
                        <img src={assets.compass_icon} alt="" />
                    </div>
                    <div className="card">
                        <p>idea</p>
                        <img src={assets.bulb_icon} alt="" />
                    </div>
                    <div className="card">
                        <p>message</p>
                        <img src={assets.message_icon} alt="" />
                    </div>
                    <div className="card">
                        <p>Code</p>
                        <img src={assets.code_icon} alt="" />
                    </div>
                </div>
            </>
            :<div className='result'>
                <div className="result-title">
                    <img src={assets.code_icon} alt="" />
                    {recentPrompt}
                </div>
                <div className="result-data">
                    <img src={assets.gemini_icon} alt="" />
                    
                    {loading
                    ?<div className="loader">
                        <hr />
                        <hr />
                        <hr />
                    </div>
                    :
                    <p>{resultData}</p>
                    }
                    
                    
                </div>
            </div>
            }

            
            <div className="main-bottom">
                <div className="search-box">
                    <input onChange={(e)=>setInput(e.target.value)} value={input} type="text" placeholder='Enter Prompt here'/>
                    <div>
                        <img src={assets.gallery_icon} alt="" />
                        <img src={assets.mic_icon} alt="" />
                        <img onClick={()=>onSend()} src={assets.send_icon} alt="" />
                    </div>
                </div>
                <p className="bottom-info">
                    Gemini May display inaccurate info, double check it
                </p>
            </div>
        </div>
    </div>
  )
}

export default Main