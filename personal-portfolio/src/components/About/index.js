import './index.scss'
const logo = './images/logo-s.png'

const Contact = () => {
     const handleClick = (e) => {
        e.preventDefault();
        alert("Button Clicked!");
    };

    return (
        <section className="contact">
            <div className="form">
                <form className="email">
                    <label>
                        Email:
                            <textArea 
                            type="email" 
                            placeholder='you@email.com'
                            className="email-area"
                            />
                    </label>
                    <input 
                    type="submit" 
                    value="Submit"
                    className="email-btn"
                    />
                </form>
                <form className="inquiry">
                    <label>
                        Inquiry: 
                            <textarea 
                            type="text" 
                            className="inquiry-area"
                            placeholder="Write about your inquiry!"
                            />
                    </label>
                    <input
                    className="inquiry-submit" 
                    type="submit" 
                    value="Submit"/>
                </form>
            </div>
            <div className="content"></div>
        </section>
    )
}

export default Contact