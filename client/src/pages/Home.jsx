
import { Link } from "react-router-dom";

function Home() {
    return (
        <main className="home-page">

            {/* HERO SECTION */}
            <section className="premium-hero">
                <div className="hero-overlay"></div>

                <div className="premium-hero-content">
                    <span className="hero-eyebrow">
                        ✦ WELCOME TO PIZZA HOUSE ✦
                    </span>

                    <h1>
                        A TASTE OF
                        <span> PERFECTION.</span>
                    </h1>

                    <p>
                        Crafted with passion. Baked to perfection.
                        Experience unforgettable flavors in every slice.
                    </p>

                    <div className="hero-actions">
                        <Link to="/menu" className="gold-button">
                            EXPLORE OUR MENU
                        </Link>

                        <Link to="/about" className="outline-button">
                            OUR STORY
                        </Link>
                    </div>

                    <div className="hero-signature">
                        <span></span>
                        FRESH INGREDIENTS · EXCEPTIONAL FLAVORS
                    </div>
                </div>

                <div className="hero-bottom-label">
                    EST. PIZZA HOUSE
                </div>
            </section>

            {/* INTRODUCTION */}
            <section className="home-intro">
                <div className="intro-label">
                    <span></span>
                    THE ART OF GREAT PIZZA
                    <span></span>
                </div>

                <h2>
                    NOT JUST PIZZA.
                    <span> AN EXPERIENCE.</span>
                </h2>

                <p>
                    Every great moment deserves great food.
                    Discover carefully prepared pizzas, delicious
                    flavors and the joy of sharing something special.
                </p>

                <Link to="/about" className="text-link">
                    DISCOVER OUR STORY <span>→</span>
                </Link>
            </section>

            {/* FEATURED EXPERIENCE */}
            <section className="featured-experience">

                <div className="featured-image">
                    <img
                        src="/images/Margherita Pizza on Rustic Wood.png"
                        alt="Fresh Margherita pizza"
                    />
                    <div className="image-caption">
                        <span>MADE WITH PASSION</span>
                    </div>
                </div>

                <div className="featured-content">
                    <p className="gold-text">OUR SIGNATURE EXPERIENCE</p>

                    <h2>
                        QUALITY YOU
                        <span> CAN TASTE.</span>
                    </h2>

                    <p>
                        From carefully selected ingredients to
                        delicious combinations, we believe that
                        every detail matters.
                    </p>

                    <p>
                        Discover a menu created for pizza lovers
                        and made for memorable moments.
                    </p>

                    <Link to="/menu" className="gold-button">
                        VIEW OUR MENU
                    </Link>
                </div>

            </section>

            {/* CALL TO ACTION */}
            <section className="home-cta">
                <p className="gold-text">YOUR NEXT FAVORITE PIZZA AWAITS</p>

                <h2>
                    MAKE EVERY
                    <span> SLICE SPECIAL.</span>
                </h2>

                <p>
                    Explore our menu and find the perfect flavor
                    for your next meal.
                </p>

                <Link to="/menu" className="gold-button">
                    DISCOVER THE MENU
                </Link>
            </section>

        </main>
    );
}

export default Home;
