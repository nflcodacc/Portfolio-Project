import { useState } from 'react'
import './index.scss'
const logo = './images/logo-s.png'


export default function Contact() {
    const [email, setEmail] = useState('');
    const [inquiry, setInquiry] = useState('');
    const [name, setName] = useState('');
    const [subject, setSubject] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const submitForm = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await new Promise((resolve) => setTimeout(resolve, 1500));
            alert('Submitted email: ${email}');
            setEmail('');
            setInquiry('');
            setName('');
            setSubject('');
        } catch (error) {
            console.error("Submission failed", error);
        } finally {
            setIsSubmitting(false);
            console.log("Form has been submitted succesfully");
        }
    }; 

    return (
        <main>
            <section className='right-page'>

            </section>
        <section className="contact">
            
            <div className="form">
                <div className='text-allignment'>
                <h1 className='title'>Contact Me!</h1>
                <p className='text'>Curious? If you have any questions or want to start a conversation, don't hesitate to fill the form below! I'm also open to project invitations and new business opportunities.</p>
            </div>
            
            <div className="row-container">
                <form className="name">
                    <textarea
                        placeholder="Name"
                        className="name-area"
                        onChange={(e) => setName(e.target.value)}
                        required
                        disabled={isSubmitting}
                    />
                    <span className='focus-area' aria-hidden='true'></span>
                </form>
                <form className="email">
                    <input
                        inputMode='email' 
                        type='email'
                        placeholder='Email'
                        className="email-area"
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        disabled={isSubmitting}
                    />
                    <span className='focus-area' aria-hidden='true'></span>
                </form>
                </div>
                <div className="column-container">
                <form className="subject">
                    <textarea
                        placeholder="Subject"
                        className="subject-area"
                        onChange={(e) => setSubject(e.target.value)}
                        required
                        disabled={isSubmitting}
                    />
                    <span className='focus-area' aria-hidden='true'></span>
                </form>
                <form className="inquiry">
                    <textarea 
                        className="inquiry-area"
                        placeholder="Write about your inquiry!"
                        onChange={(e) => setInquiry(e.target.value)}
                        required
                        disabled={isSubmitting}
                    />
                    <span className='focus-area' aria-hidden='true'></span>
                </form>
                </div>
                 <input
                    className="form-submit" 
                    type="submit" 
                    value="Submit"
                    onClick={submitForm}
                    />
                </div>
            <div className="content"></div>
        </section>
        </main>
    )
}