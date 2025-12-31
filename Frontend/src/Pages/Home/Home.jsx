import React from 'react';
import './Home.css';

function Home() {
    return (
        <section className="home">
            <div className="overlay">
                <div className="content">
                    <h1>Welcome to My Mart</h1>
                    <p>
                        Discover amazing products, unbeatable prices, and exclusive offers all in one place.
                        Shop with confidence and experience seamless shopping today!
                    </p>
                    <button onClick={() => alert('Explore More clicked!')} className="btn-explore">
                        Explore More!!!
                    </button>
                </div>
            </div>
        </section>
    );
}

export default Home;
