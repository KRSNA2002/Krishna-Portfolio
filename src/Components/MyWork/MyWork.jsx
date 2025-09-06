import React from 'react'
import './MyWork.css'
import theme_pattern from '../../Assests/theme_pattern.svg'
import mywork_data from '../../Assests/mywork_data'
// import arrow_icon from '../../Assests/arrow_icon.svg'


const MyWork = () => {
    return (
        <div id='work' className='mywork'>
            <div className="mywork-title">
                <h1>Projects</h1>
                <img src={theme_pattern} alt='' />
            </div>
            <div className="mywork-container">
                {mywork_data.map((work, index) => {
                    return <>
                        <div className="mywork-project" onClick={() => {
                            if (work.w_link && work.w_link.trim() !== "") {
                                window.open(work.w_link, "_blank");
                            }
                        }}
                        >
                            <img key={index} src={work.w_img} alt='' title={work.w_title} />
                            <p>{work.w_name}</p>
                        </div>

                    </>
                })}
            </div>
            {/* <div className="mywork-showmore">
                <p>Show More</p>
                <img src={arrow_icon} alt='' />
            </div> */}
        </div>
    )
}

export default MyWork
