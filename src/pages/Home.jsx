import { useNavigate } from 'react-router-dom';
import Button from '../components/Button';
import ImageCarousel from '../components/ImageCarousel';
import './Home.css';

/**
 * Home Page - Landing page with hero, How It Works, Stats, and CTA sections
 */
const Home = () => {
  const navigate = useNavigate();
  
  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="home-hero">
        {/* Image Carousel - Full Background */}
        <div className="home-hero-carousel">
            <ImageCarousel
              images={[
                {
                  src: '/images/hero-carousel/aug1.webp',
                  alt: 'Augustana Campus - View 1'
                },
                {
                  src: '/images/hero-carousel/aug2.jpg',
                  alt: 'Augustana Campus - View 2'
                },
                {
                  src: '/images/hero-carousel/aug3.jpg',
                  alt: 'Augustana Campus - View 3'
                },
                {
                  src: '/images/hero-carousel/aug4.jpg',
                  alt: 'Augustana Campus - View 4'
                },
                {
                  src: '/images/hero-carousel/aug5.jpg',
                  alt: 'Augustana Campus - View 5'
                },
                {
                  src: '/images/hero-carousel/aug6.jpg',
                  alt: 'Augustana Campus - View 6'
                },
                {
                  src: '/images/hero-carousel/aug7.jpg',
                  alt: 'Augustana Campus - View 7'
                },
                {
                  src: '/images/hero-carousel/aug8.jpg',
                  alt: 'Augustana Campus - View 8'
                },
                {
                  src: '/images/hero-carousel/aug9.jpg',
                  alt: 'Augustana Campus - View 9'
                },
                {
                  src: '/images/hero-carousel/aug10.png',
                  alt: 'Augustana Campus - View 10'
                },
                {
                  src: '/images/hero-carousel/aug11.webp',
                  alt: 'Augustana Campus - View 11'
                },
                {
                  src: '/images/hero-carousel/aug12.jpg',
                  alt: 'Augustana Campus - View 12'
                }
              ]}
              autoSlideInterval={5000}
              showArrows={false}
            />
        </div>

        {/* Overlay for better text readability */}
        <div className="home-hero-overlay"></div>

        {/* Text Content - Overlaid on top */}
        <div className="home-hero-content">
            <div className="home-hero-text">
              <h1 className="home-hero-title">Augustana Hub</h1>
              <p className="home-hero-subtitle">
                Discover and connect with students at Augustana Campus.
              </p>
            <div className="home-hero-buttons">
              <Button variant="primary" size="lg" onClick={() => navigate('/register')}>
                Sign Up
              </Button>
              <Button variant="outline" size="lg" onClick={() => navigate('/explore')}>
                Explore Students
              </Button>
            </div>
          </div>
        </div>
      </section>
      
      {/* How It Works */}
      <section className="home-section home-how-it-works">
        <div className="home-section-container">
          <h2 className="home-section-title">How It Works</h2>
          
          <div className="home-steps">
            <div className="home-step">
              <div className="home-step-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="8.5" cy="7" r="4"></circle>
                  <line x1="20" y1="8" x2="20" y2="14"></line>
                  <line x1="23" y1="11" x2="17" y2="11"></line>
                </svg>
              </div>
              <div className="home-step-number">1</div>
              <h4 className="home-step-title">Register your profile</h4>
              <p className="home-step-description">
                Create your student profile with course, year, and background information
              </p>
            </div>
            
            <div className="home-step">
              <div className="home-step-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.35-4.35"></path>
                </svg>
              </div>
              <div className="home-step-number">2</div>
              <h4 className="home-step-title">Browse students by course and year</h4>
              <p className="home-step-description">
                Filter and search to find students in your program or with similar backgrounds
              </p>
            </div>
            
            <div className="home-step">
              <div className="home-step-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
                  <circle cx="9" cy="7" r="4"></circle>
                  <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
                  <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
                </svg>
              </div>
              <div className="home-step-number">3</div>
              <h4 className="home-step-title">Connect with peers</h4>
              <p className="home-step-description">
                Build your academic community and discover collaboration opportunities
              </p>
            </div>
          </div>
        </div>
      </section>
      
      {/* Stats Section */}
      <section className="home-section home-stats">
        <div className="home-section-container">
          <div className="home-stats-grid">
            <div className="home-stat">
              <div className="home-stat-number">500+</div>
              <p className="home-stat-label">Students registered</p>
            </div>
            <div className="home-stat">
              <div className="home-stat-number">12</div>
              <p className="home-stat-label">Academic programs</p>
            </div>
            <div className="home-stat">
              <div className="home-stat-number">20+</div>
              <p className="home-stat-label">Countries represented</p>
            </div>
          </div>
        </div>
      </section>
      
      {/* CTA Section */}
      <section className="home-section home-cta">
        <div className="home-cta-content">
          <h2 className="home-cta-title">Ready to join the community?</h2>
          <p className="home-cta-description">
            Create your profile and start connecting with students on campus
          </p>
          <Button variant="secondary" size="lg" onClick={() => navigate('/register')}>
            Create Your Profile
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;

