import React, { useState, useEffect, useRef } from 'react';

const App = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('home');
    const [formStatus, setFormStatus] = useState({ submitting: false, success: false, error: null });

    // Animation on scroll observer
    useEffect(() => {
        const observerOptions = {
            threshold: 0.1
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('aos-animate');
                }
            });
        }, observerOptions);

        const elements = document.querySelectorAll('.aos-item');
        elements.forEach(el => observer.observe(el));

        return () => observer.disconnect();
    }, []);

    // Update active section on scroll
    useEffect(() => {
        const handleScroll = () => {
            const sections = document.querySelectorAll('section');
            let current = 'home';
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (window.pageYOffset >= sectionTop - 150) {
                    current = section.getAttribute('id');
                }
            });
            setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

    return (
        <div className="app-wrapper">
            {/* 1-to-1 Session Banner */}
            <div className="top-banner">
                🎨 ✨ Personalized 1-to-1 Sessions Only — Book Your Spot Now!
            </div>

            {/* Header Navigation */}
            <header>
                <div className="container nav">
                    <a href="#home" className="logo">
                        <i className="fas fa-palette"></i>
                        Colours Park
                    </a>
                    <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`} id="navLinks">
                        <li><a href="#home" className={activeSection === 'home' ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>Home</a></li>
                        <li><a href="#courses" className={activeSection === 'courses' ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>Courses</a></li>
                        <li><a href="#about" className={activeSection === 'about' ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>About</a></li>
                        <li><a href="#gallery" className={activeSection === 'gallery' ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>Gallery</a></li>
                        <li><a href="#contact" className={activeSection === 'contact' ? 'active' : ''} onClick={() => setIsMenuOpen(false)}>Contact</a></li>
                    </ul>
                    <div className="mobile-menu-btn" onClick={toggleMenu}>
                        <i className={`fas ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
                    </div>
                </div>
            </header>

            {/* Hero Section */}
            <section className="hero" id="home">
                <div className="container hero-grid">
                    <div className="hero-content aos-item">
                        <h1>Unleash the <span style={{ color: 'var(--primary)' }}>Artist</span> Within Your Child</h1>
                        <p>Nurturing creativity with high-quality, personalised 1-to-1 sessions designed for ages 3 to 16.</p>
                        <div className="hero-btns">
                            <a href="#courses" className="btn btn-primary">Explore Courses</a>
                            <a href="#contact" className="btn btn-outline">Book a Session</a>
                        </div>
                    </div>
                    <div className="hero-image aos-item">
                        <img src="/art_academy_hero_1773132174790.png" alt="Creative Child Painting" />
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <div className="container">
                <div className="stats-bar aos-item">
                    <div className="stats-grid">
                        <div className="stat-item">
                            <h3>1:1</h3>
                            <p>Session Ratio</p>
                        </div>
                        <div className="stat-item">
                            <h3>₹500</h3>
                            <p>Starting Price</p>
                        </div>
                        <div className="stat-item">
                            <h3>3–16</h3>
                            <p>Age Group</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Why Choose Us */}
            <section id="features">
                <div className="container text-center">
                    <div className="section-header aos-item">
                        <h2>Why Choose Colours Park Art Academy?</h2>
                        <p>We provide more than just art classes; we provide a creative sanctuary for young minds.</p>
                    </div>
                    <div className="why-grid">
                        {[
                            { icon: 'fa-user-check', title: 'Personalised', text: "Each session is 1-to-1, tailored to your child's pace and skill level." },
                            { icon: 'fa-piggy-bank', title: 'Affordable', text: 'High-quality art education starting at just ₹500 per session.' },
                            { icon: 'fa-heart', title: 'Nurturing', text: 'A supportive environment that builds confidence through creativity.' },
                            { icon: 'fa-rocket', title: 'Skill-based', text: 'Structured curriculum focusing on fundamental techniques and advanced arts.' }
                        ].map((feature, idx) => (
                            <div key={idx} className="why-card aos-item">
                                <i className={`fas ${feature.icon}`}></i>
                                <h3>{feature.title}</h3>
                                <p>{feature.text}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Courses Section */}
            <section id="courses" style={{ backgroundColor: 'var(--white)' }}>
                <div className="container">
                    <div className="section-header aos-item">
                        <h2>Our Artistic Journeys</h2>
                        <p>Explore our specialized courses tailored for different stages of artistic development.</p>
                    </div>
                    <div className="courses-grid">
                        <div className="course-card aos-item">
                            <div className="course-badge">1-to-1 Only</div>
                            <div className="course-img">
                                <img src="/Basic Drawing Course.png" alt="Basic drawing course" />
                            </div>
                            <div className="course-body">
                                <h3>Basic Drawing Course</h3>
                                <div className="course-info">
                                    <div className="info-item"><i className="far fa-clock"></i> 2 Hours/Day</div>
                                    <div className="info-item"><i className="fas fa-calendar-alt"></i> 15 Days</div>
                                    <div className="info-item"><i className="fas fa-users"></i> Ages 3–16</div>
                                    <div className="info-item"><i className="fas fa-paint-brush"></i> Kit Included</div>
                                </div>
                                <div className="course-price">₹1500</div>
                                <a href="#contact" className="btn btn-outline">Enquire Now</a>
                            </div>
                        </div>

                        <div className="course-card aos-item">
                            <div className="course-badge">1-to-1 Only</div>
                            <div className="course-img">
                                <img src="/Basic of Colouring.avif" alt="Basic of colouring" />
                            </div>
                            <div className="course-body">
                                <h3>Basic of Colouring</h3>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginBottom: '15px' }}>Using oil pastels</p>
                                <div className="course-info">
                                    <div className="info-item"><i className="far fa-clock"></i> 1 Hour/Day</div>
                                    <div className="info-item"><i className="fas fa-calendar-alt"></i> 1 Week</div>
                                    <div className="info-item"><i className="fas fa-users"></i> Ages 3–16</div>
                                    <div className="info-item"><i className="fas fa-palette"></i> Pastel Kit</div>
                                </div>
                                <div className="course-price">₹1000</div>
                                <a href="#contact" className="btn btn-outline">Enquire Now</a>
                            </div>
                        </div>

                        <div className="course-card aos-item">
                            <div className="course-badge">1-to-1 Only</div>
                            <div className="course-img">
                                <img src="/Basic of Pencil Shading.jpg" alt="Basic of Pencil shading" />
                            </div>
                            <div className="course-body">
                                <h3>Basic of Pencil Shading</h3>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginBottom: '15px' }}>Types of pencil shading</p>
                                <div className="course-info">
                                    <div className="info-item"><i className="far fa-clock"></i> 1 Hour/Day</div>
                                    <div className="info-item"><i className="fas fa-calendar-alt"></i> 1 Week</div>
                                    <div className="info-item"><i className="fas fa-users"></i> Ages 3–16</div>
                                    <div className="info-item"><i className="fas fa-pencil-alt"></i> Shading Kit</div>
                                </div>
                                <div className="course-price">₹1000</div>
                                <a href="#contact" className="btn btn-outline">Enquire Now</a>
                            </div>
                        </div>

                        <div className="course-card aos-item">
                            <div className="course-badge">1-to-1 Only</div>
                            <div className="course-img">
                                <img src="/Basic of Pencil Colouring.jpg" alt="Basic of Pencil colouring" />
                            </div>
                            <div className="course-body">
                                <h3>Basic of Pencil Colouring</h3>
                                <p style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginBottom: '15px' }}>Using pencil colours</p>
                                <div className="course-info">
                                    <div className="info-item"><i className="far fa-clock"></i> 1 Hour/Day</div>
                                    <div className="info-item"><i className="fas fa-calendar-alt"></i> 1 Week</div>
                                    <div className="info-item"><i className="fas fa-users"></i> Ages 3–16</div>
                                    <div className="info-item"><i className="fas fa-paint-brush"></i> Pencil Set</div>
                                </div>
                                <div className="course-price">₹500</div>
                                <a href="#contact" className="btn btn-outline">Enquire Now</a>
                            </div>
                        </div>

                        <div className="course-card aos-item">
                            <div className="course-badge">1-to-1 Only</div>
                            <div className="course-img">
                                <img src="/Basic of Drawing and Colouring.jpg" alt="Basic of drawing and colouring course" />
                            </div>
                            <div className="course-body">
                                <h3>Basic of Drawing and Colouring</h3>
                                <div className="course-info">
                                    <div className="info-item"><i className="far fa-clock"></i> 1 Hour/Day</div>
                                    <div className="info-item"><i className="fas fa-calendar-alt"></i> 1 Week</div>
                                    <div className="info-item"><i className="fas fa-users"></i> Ages 3–16</div>
                                    <div className="info-item"><i className="fas fa-magic"></i> Mixed Kit</div>
                                </div>
                                <div className="course-price">₹500</div>
                                <a href="#contact" className="btn btn-outline">Enquire Now</a>
                            </div>
                        </div>

                        <div className="cta-card aos-item">
                            <h3>Start Your Artistic Journey</h3>
                            <p>Age limit - 3 to 16 years. All sessions are 1-to-1 for personalized attention.</p>
                            <a href="#contact" className="btn btn-white">Book a Free Trail</a>
                        </div>
                    </div>
                </div>
            </section>

            {/* About Section */}
            <section id="about">
                <div className="container about-split">
                    <div className="hero-image aos-item">
                        <img src="https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" alt="Art Session" style={{ transform: 'rotate(-2deg)' }} />
                    </div>
                    <div className="about-content aos-item">
                        <div className="section-header" style={{ textAlign: 'left', marginBottom: '30px' }}>
                            <h2>Our Mission & Approach</h2>
                            <p>At Colours Park Art Academy, we believe every child is a born artist. Our mission is to provide the guidance and tools to let that inner artist flourish.</p>
                        </div>
                        <div className="values-list">
                            <div className="value-item">
                                <div className="value-icon"><i className="fas fa-star"></i></div>
                                <div>
                                    <h4>Personalised Mentorship</h4>
                                    <p>We focus exclusively on 1-to-1 sessions, ensuring your child gets the undivided attention they deserve.</p>
                                </div>
                            </div>
                            <div className="value-item">
                                <div className="value-icon"><i className="fas fa-seedling"></i></div>
                                <div>
                                    <h4>Nurturing Environment</h4>
                                    <p>We create a safe, warm, and inspiring space where children feel comfortable experimenting and making mistakes.</p>
                                </div>
                            </div>
                            <div className="value-item">
                                <div className="value-icon"><i className="fas fa-graduation-cap"></i></div>
                                <div>
                                    <h4>Skill-Focused Learning</h4>
                                    <p>From primary strokes to advanced shading, we teach the "why" behind every technique.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Gallery Section */}
            <section id="gallery" style={{ backgroundColor: 'var(--white)' }}>
                <div className="container text-center">
                    <div className="section-header aos-item">
                        <h2>A Glimpse into Our Studio</h2>
                        <p>Beautiful works of art created by our talented little masters.</p>
                    </div>
                    <div className="gallery-grid">
                        <div className="gallery-item tall aos-item">
                            <img src="/Art/Art-1.jpg" alt="Art 1" />
                        </div>
                        <div className="gallery-item wide aos-item">
                            <img src="/Art/Art-2.jpg" alt="Art 2" />
                        </div>
                        <div className="gallery-item aos-item">
                            <img src="/Art/Art-3.jpg" alt="Art 3" />
                        </div>
                        <div className="gallery-item aos-item">
                            <img src="/Art/Art-4.jpg" alt="Art 4" />
                        </div>
                        <div className="gallery-item wide aos-item">
                            <img src="/Art/Art-5.jpg" alt="Art 5" />
                        </div>
                    </div>
                    <div style={{ marginTop: '50px', textAlign: 'center' }} className="aos-item">
                        <a href="#contact" className="btn btn-primary">Book a Session to Start Creating</a>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact">
                <div className="container">
                    <div className="section-header aos-item">
                        <h2>Get in Touch</h2>
                        <p>Have questions? We'd love to hear from you. Start your child's artistic journey today.</p>
                    </div>
                    <div className="contact-grid">
                        <div className="contact-info aos-item">
                            <h3>Contact Information</h3>
                            <p style={{ marginBottom: '40px' }}>Reach out via phone or fill out the form, and we'll get back to you within 24 hours.</p>

                            <div className="contact-method">
                                <div className="method-icon"><i className="fas fa-phone"></i></div>
                                <div>
                                    <p style={{ fontWeight: 600 }}>Call Us Anytime</p>
                                    <a href="tel:6380187024" style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--primary)' }}>6380187024</a>
                                </div>
                            </div>

                            <div className="contact-method">
                                <div className="method-icon"><i className="fas fa-map-marker-alt"></i></div>
                                <div>
                                    <p style={{ fontWeight: 600 }}>Location</p>
                                    <p>Art Academy Studio Space</p>
                                </div>
                            </div>

                            <div style={{ marginTop: '50px' }}>
                                <a href="tel:6380187024" className="btn btn-primary">Tap to Call Now</a>
                            </div>
                        </div>

                        <div className="contact-form aos-item">
                            {formStatus.success ? (
                                <div className="success-message text-center" style={{ padding: '40px', background: 'rgba(235, 110, 83, 0.1)', borderRadius: '15px', border: '2px dashed var(--primary)' }}>
                                    <i className="fas fa-check-circle fa-3x" style={{ color: 'var(--primary)', marginBottom: '20px' }}></i>
                                    <h3>Enquiry Sent Successfully!</h3>
                                    <p>Thank you for reaching out. We have received your enquiry and will get back to you at <strong>6380187024</strong> or via email soon.</p>
                                    <button onClick={() => setFormStatus({ ...formStatus, success: false })} className="btn btn-outline" style={{ marginTop: '20px' }}>Send Another Enquiry</button>
                                </div>
                            ) : (
                                <form onSubmit={async (e) => {
                                    e.preventDefault();
                                    setFormStatus({ submitting: true, success: false, error: null });

                                    const formData = new FormData(e.target);
                                    const data = Object.fromEntries(formData.entries());

                                    try {
                                        const response = await fetch("https://formsubmit.co/ajax/r.hariharan0212@gmail.com", {
                                            method: "POST",
                                            headers: {
                                                'Content-Type': 'application/json',
                                                'Accept': 'application/json'
                                            },
                                            body: JSON.stringify(data)
                                        });

                                        if (response.ok) {
                                            setFormStatus({ submitting: false, success: true, error: null });
                                            e.target.reset();
                                        } else {
                                            throw new Error('Something went wrong');
                                        }
                                    } catch (err) {
                                        setFormStatus({ submitting: false, success: false, error: 'Failed to send enquiry. Please try again or call us.' });
                                    }
                                }}>
                                    {formStatus.error && (
                                        <div style={{ color: '#e74c3c', marginBottom: '15px', fontSize: '0.9rem' }}>
                                            <i className="fas fa-exclamation-circle"></i> {formStatus.error}
                                        </div>
                                    )}
                                    <div className="form-group">
                                        <label>Full Name</label>
                                        <input type="text" name="name" className="form-control" placeholder="Enter your name" required />
                                    </div>
                                    <div className="form-group">
                                        <label>Interested Course</label>
                                        <select name="course" className="form-control" required defaultValue="">
                                            <option value="" disabled>Select a journey</option>
                                            <option>Basic Drawing Course</option>
                                            <option>Basic of Colouring</option>
                                            <option>Basic of Pencil Shading</option>
                                            <option>Basic of Pencil Colouring</option>
                                            <option>Basic of Drawing and Colouring</option>
                                            <option>Custom Sessions</option>
                                        </select>
                                    </div>
                                    <div className="form-group">
                                        <label>Message</label>
                                        <textarea name="message" className="form-control" placeholder="Tell us about your child's interest..."></textarea>
                                    </div>
                                    <button type="submit" className="btn btn-primary btn-submit" disabled={formStatus.submitting}>
                                        {formStatus.submitting ? 'Sending...' : 'Send Enquiry'}
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer>
                <div className="container footer-grid">
                    <div className="footer-brand">
                        <h2>Colours Park</h2>
                        <p>Nurturing creativity in children with personalized 1-to-1 art sessions. Affordable, skill-based art education for the next generation of geniuses.</p>
                        <div className="social-links" style={{ display: 'flex', gap: '15px' }}>
                            <a href="#"><i className="fab fa-instagram fa-lg"></i></a>
                            <a href="#"><i className="fab fa-facebook fa-lg"></i></a>
                            <a href="#"><i className="fab fa-whatsapp fa-lg"></i></a>
                        </div>
                    </div>
                    <div className="footer-links">
                        <h4>Quick Links</h4>
                        <ul>
                            <li><a href="#home">Home</a></li>
                            <li><a href="#courses">Courses</a></li>
                            <li><a href="#about">About</a></li>
                            <li><a href="#gallery">Gallery</a></li>
                        </ul>
                    </div>
                    <div className="footer-links">
                        <h4>Support</h4>
                        <ul>
                            <li><a href="#contact">Contact</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                            <li><a href="#">Terms of Use</a></li>
                            <li><a href="#">FAQ</a></li>
                        </ul>
                    </div>
                    <div className="footer-links">
                        <h4>Admin</h4>
                        <p style={{ opacity: 0.7, fontSize: '0.9rem' }}>Studio visits by appointment only.</p>
                        <p style={{ marginTop: '15px', fontWeight: 700, color: 'var(--primary)' }}>Call: 6380187024</p>
                    </div>
                </div>
                <div className="container footer-bottom">
                    &copy; 2024 Colours Park Art Academy. All rights reserved. Built with ❤️ for young artists.
                </div>
            </footer>
        </div>
    );
};

export default App;
