import { useContext } from 'react';
import './Main.css';
import { assets } from '../../assets/assets';
import { Context } from '../../context/Context';

const Main = () => {
    const { onSent, recentPrompt, showResult, loading, resultData, setInput, input } = useContext(Context);

    return (
        <div className='main'>  
          
            <div className="main-container">
                {!showResult ? (
                    <>
                       
                    <center style={{fontSize:'20px'}}>Colleguim Chat Bot</center>
                      
                    </>
                ) : (
                    <div className='result'>
                        <div className="result-title">
                          
                            <p>{recentPrompt}</p>
                        </div>
                        <div className="result-data">
                         
                            {loading ? (
                                <div className='loader'>
                                    <hr />
                                    <hr />
                                    <hr />
                                </div>
                            ) : (
                                <p dangerouslySetInnerHTML={{ __html: resultData }}></p>
                            )}
                        </div>
                    </div>
                )}
                <div className="main-bottom">
                    <div className="search-box">
                        <input
                            onChange={(e) => setInput(e.target.value)}
                            value={input}
                            type="text"
                            placeholder='Enter a prompt here '
                        />
                        <div>
                           
                            {input && <img onClick={() => onSent(input)} src={assets.send_icon} alt="" />}
                        </div>
                    </div>
                    <p className="bottom-info">
                        Colleguim
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Main;
