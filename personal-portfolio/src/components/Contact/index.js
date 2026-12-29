import { useState } from 'react'
import './index.scss'
const logo = './images/logo-s.png'

function BlogComponent() {
    
    return (
        <>
            <p>This is going to be the blog section</p>
        </>
    );
}

function ContactComponent() {
    const [submit, setSubmit] = useState(true);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [result, setResult] = useState("");

    const onSubmit = async (event) => {
    event.preventDefault();
    setResult("Sending....");
    const formData = new FormData(event.target);
    formData.append("access_key", "269e3e7e-8ca9-451e-a83e-0e6d18f58a8c");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();
    if (data.success) {
      setResult("Form Submitted Successfully");
      setSubmit(true);
      event.target.reset();
    } else {
      setResult("Error");
    }
  };

    return (
        <>
            <section className="contact">
                <form onSubmit={onSubmit}>
                    <div className="form">
                    <div className='text-allignment'>
                    <h1 className='title'>Contact Me!</h1>
                    <p className='text'>Curious? If you have any questions or want to start a conversation, don't hesitate to fill the form below! I'm also open to project invitations and new business opportunities.</p>
                </div>
                    <div className="row-container">
                        <div className="name">
                            <textarea
                                name='Name'
                                placeholder="Name"
                                className="name-area"
                                required
                                disabled={isSubmitting}
                            />
                            <span className='focus-area' aria-hidden='true'></span>
                        </div>
                        <div className="email">
                            <input
                                name='Email'
                                inputMode='email' 
                                type='email'
                                placeholder='Email'
                                className="email-area"
                                required
                                disabled={isSubmitting}
                            />
                            <span className='focus-area' aria-hidden='true'></span>
                        </div>
                        </div>
                        <div className="column-container">
                        <div className="subject">
                            <textarea
                                name='Subject'
                                placeholder="Subject"
                                className="subject-area"
                                required
                                disabled={isSubmitting}
                            />
                            <span className='focus-area' aria-hidden='true'></span>
                        </div>
                        <div className="inquiry">
                            <textarea 
                                name='Inquiry'
                                className="inquiry-area"
                                placeholder="Write about your inquiry!"
                                required
                                disabled={isSubmitting}
                            />
                            <span className='focus-area' aria-hidden='true'></span>
                        </div>
                        </div>
                        <input
                            className="form-submit" 
                            type="submit" 
                            value="Submit"
                            />
                        </div>
                    </form> 

                    
            </section>
            {submit &&
                    <div className='thanks-background'>
                        <div className="thanks">
                            <h1>Thanks for Sumbitting!</h1>
                            <p>Really glad I could work with you, see you later :p // this is temporary btw</p>
                        </div>
                    </div> 
                }
        </>
    )
}

export default function ContactSection() {

    return (
    <main className='consec'>
        <ContactComponent />
        <BlogComponent/>
    </main>
    );
}