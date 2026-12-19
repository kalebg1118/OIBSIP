
import { useState } from "react";

function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        message: ""
    });

    const [submitted, setSubmitted] = useState(false);

    const handleChange = (event) => {
        setForm({
            ...form,
            [event.target.name]: event.target.value
        });
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        setSubmitted(true);

        setForm({
            name: "",
            email: "",
            message: ""
        });
    };

    return (
        <main className="contact-page">
            <section className="contact-heading">
                <p className="gold-text">WE'D LOVE TO HEAR FROM YOU</p>
                <h1>CONTACT <span>US</span></h1>
                <p>
                    Have a question or feedback? Send us a message.
                </p>
            </section>

            <section className="contact-content">
                <div className="contact-info">
                    <h2>GET IN TOUCH</h2>

                    <p>
                        Have questions about our menu or services?
                        We'd be happy to hear from you.
                    </p>

                    <div>
                        <h3>OUR RESTAURANT</h3>
                        <p>Pizza House</p>
                    </div>

                    <div>
                        <h3>MESSAGE US</h3>
                        <p>Use the contact form to send us your feedback.</p>
                    </div>
                </div>

                <form className="contact-form" onSubmit={handleSubmit}>
                    <h2>SEND A MESSAGE</h2>

                    <label>Your Name</label>
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        required
                    />

                    <label>Email Address</label>
                    <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                    />

                    <label>Your Message</label>
                    <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        placeholder="Write your message..."
                        rows="5"
                        required
                    />

                    <button type="submit" className="gold-button">
                        SEND MESSAGE
                    </button>

                    {submitted && (
                        <p className="success-message">
                            Thank you! Your message has been received on this page.
                        </p>
                    )}

                    <p className="form-note">
                        This is currently a front-end demonstration.
                        Messages are not sent to the restaurant yet.
                    </p>
                </form>
            </section>
        </main>
    );
}

export default Contact;
