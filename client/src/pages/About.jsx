
function About() {
    return (
        <main className="about-page">
            <section className="about-hero">
                <p className="gold-text">GET TO KNOW US</p>
                <h1>OUR <span>STORY</span></h1>
                <p>
                    More than pizza — we're about bringing people together
                    through great food and memorable moments.
                </p>
            </section>

            <section className="about-content">
                <div className="about-image">
                    <img
                        src="/images/Margherita Pizza on Rustic Wood.png"
                        alt="Freshly prepared Margherita pizza"
                    />
                </div>

                <div className="about-text">
                    <p className="gold-text">WELCOME TO PIZZA HOUSE</p>
                    <h2>GOOD FOOD. GREAT MOMENTS.</h2>

                    <p>
                        At Pizza House, we believe that great pizza starts
                        with quality ingredients, passion, and attention
                        to detail.
                    </p>

                    <p>
                        Our goal is to create delicious food that brings
                        friends and families together. Whether you're
                        enjoying a meal at home or sharing it with others,
                        every pizza should make the moment special.
                    </p>
                </div>
            </section>

            <section className="about-values">
                <div>
                    <h3>OUR MISSION</h3>
                    <p>
                        To serve delicious pizzas and create enjoyable
                        experiences for every customer.
                    </p>
                </div>

                <div>
                    <h3>OUR VISION</h3>
                    <p>
                        To become a trusted pizza destination known for
                        quality, flavor, and excellent service.
                    </p>
                </div>

                <div>
                    <h3>OUR VALUES</h3>
                    <p>
                        Quality, freshness, customer satisfaction,
                        and passion for great food.
                    </p>
                </div>
            </section>
        </main>
    );
}

export default About;
