import React from 'react'
import './Contact.css'
import theme_pattern from '../../Assests/theme_pattern.svg'
import mail_icon from '../../Assests/mail_icon.svg'
import location_icon from '../../Assests/location_icon.svg'
import call_icon from '../../Assests/call_icon.svg'
import 'react-toastify/dist/ReactToastify.css';
import { ToastContainer, toast } from 'react-toastify';
import SocialLink from '../SocialLink/SocialLink'


const Contact = () => {

    const onSubmit = async (event) => {
        event.preventDefault();
        const formData = new FormData(event.target);

        formData.append("access_key", "9977c3df-190c-4e74-8d6e-3bd2df846d34");

        const object = Object.fromEntries(formData);
        const json = JSON.stringify(object);

        const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Accept: "application/json"
            },
            body: json
        }).then((res) => res.json());

        if (res.success) {
            toast.success("Message sent successfully! 🎉");
            event.target.reset(); // Clear the form
        } else {
            toast.error("Something went wrong. Please try again.");
        }
    };


    return (
        <div id='contact' className='contact'>
            <div className="contact-title">
                <h1 className='contact-title-heading'>Get in touch</h1>
                <img src={theme_pattern} alt='' />
            </div>
            <div className="contact-section">
                <div className="contact-left">
                    <h1>Let's talk</h1>
                    <SocialLink/>
                    {/* <p>I'm currently avaliable to take on new projects, so feel free to send me a message about anything that you want me to work on. You can contact anytime.</p> */}
                    {/* <SocialLink/> */}
                    <div className="contact-details">
                        <div className="contact-detail">
                            <img src={mail_icon} alt='' /><p>krishnaborade259@gmail.com</p>
                        </div>
                        <div className="contact-detail">
                            <img src={call_icon} alt='' /><p>+91 9405956861</p>
                        </div>
                        <div className="contact-detail">
                            <img src={location_icon} alt='' /><p>Pune, Maharastra</p>
                        </div>
                    </div>
                </div>
                <form onSubmit={onSubmit} className="contact-right">
                    <label htmlFor=''>Your Name</label>
                    <input type='text' placeholder='Enter your name' name='name' />
                    <label htmlFor=''>Your Email</label>
                    <input type='email' placeholder='Enter your email' name='email' />
                    <label htmlFor=''>write your message here</label>
                    <textarea name='message' placeholder='Enter your message' rows="8" />
                    <button type='submit' className='contact-submit'>Submit now</button>
                </form>
            </div>
            {/* Toast container for toastify to render */}
            <ToastContainer position="top-right" autoClose={3000} />
        </div>
    )
}

export default Contact
