import { ArrowRight, ArrowUpRight, Check, MapPin, MessageCircle, Phone, Sparkles, Star } from 'lucide-react';
import Header from './components/Header.jsx';
import HeroArtwork from './components/HeroArtwork.jsx';
import CourseCard from './components/CourseCard.jsx';
import EnquiryForm from './components/EnquiryForm.jsx';
import Footer from './components/Footer.jsx';
import { courses, principles } from './data/content.js';
import { hasAddress, hasPhone, hasWhatsApp, siteConfig } from './config.js';
import { useEffect, useState } from 'react';
import CourseDetails from './components/CourseDetails.jsx';

function SectionHeading({ eyebrow, title, description, align = 'left' }) {
  return (
    <div className={`section-heading section-heading--${align}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description && <p className="section-heading__description">{description}</p>}
    </div>
  );
}

function ContactDetail({ icon: Icon, label, children, href, external = false, showArrow = false }) {
  const content = (
    <>
      <span className="contact-detail__icon"><Icon size={19} aria-hidden="true" /></span>
      <span className="contact-detail__text">
        <span className="contact-detail__label">{label}</span>
        <span className="contact-detail__value">{children}</span>
      </span>
      {showArrow && <ArrowUpRight className="contact-detail__arrow" size={16} aria-hidden="true" />}
    </>
  );

  if (!href) return <div className="contact-detail">{content}</div>;

  return (
    <a
      className="contact-detail"
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      aria-label={`${label}: ${children}`}
    >
      {content}
    </a>
  );
}

function getCourseIdFromHash() {
  const match = window.location.hash.match(
    /^#\/courses\/([^/?#]+)/
  );

  if (!match) return null;

  try {
    return decodeURIComponent(match[1]);
  } catch {
    return null;
  }
}

export default function App() {
 const [activeCourseId, setActiveCourseId] = useState(
  () => getCourseIdFromHash()
);

const activeCourse = courses.find(
  (course) => course.id === activeCourseId
);

// Sync page with browser navigation and back button
useEffect(() => {
  const syncWithLocation = () => {
    const courseId = getCourseIdFromHash();

    setActiveCourseId(courseId);

    if (!courseId) {
      const sectionId = window.location.hash.replace(/^#/, '');

      if (sectionId && !sectionId.startsWith('/')) {
        window.setTimeout(() => {
          document
            .getElementById(sectionId)
            ?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      }
    }
  };

  window.addEventListener('hashchange', syncWithLocation);
  window.addEventListener('popstate', syncWithLocation);

  return () => {
    window.removeEventListener('hashchange', syncWithLocation);
    window.removeEventListener('popstate', syncWithLocation);
  };
}, []);

// Keep course pages at the top when opened
useEffect(() => {
  if (activeCourseId) {
    window.scrollTo({ top: 0, behavior: 'auto' });
    document.title = `${activeCourse?.title || 'Course'} | Scholar Coaching Center`;
  } else {
    document.title = 'Scholar Coaching Center';
  }
}, [activeCourseId, activeCourse]);

// Navigate back to homepage sections
const navigateToSection = (sectionId) => {
  const nextHash = `#${sectionId}`;

  if (window.location.hash !== nextHash) {
    window.location.hash = nextHash;
  } else {
    setActiveCourseId(null);

    window.setTimeout(() => {
      document
        .getElementById(sectionId)
        ?.scrollIntoView({ behavior: 'smooth' });
    }, 0);
  }
};

// Display dynamic course details
if (activeCourse) {
  return (
    <>
      <Header onSectionNavigate={navigateToSection} />

      <main>
        <CourseDetails
          course={activeCourse}
          onBack={() => navigateToSection('courses')}
          onEnquire={() => navigateToSection('contact')}
        />
      </main>

      <Footer onSectionNavigate={navigateToSection} />
    </>
  );
}

// Keep your existing homepage return below this line
return (
    <>
      <Header />
      <main>
        <section className="hero" id="home">
          <div className="hero__orb hero__orb--one" aria-hidden="true" />
          <div className="hero__orb hero__orb--two" aria-hidden="true" />
          <div className="container hero__inner">
            <div className="hero__copy">
              <div className="hero__pill"><Sparkles size={15} /> CURIOUS MINDS. CONFIDENT FUTURES.</div>
              <h1>Learn boldly.<br /><span>Grow with confidence.</span></h1>
              <p className="hero__description">A welcoming place for school learning, focused Science and Mathematics, and the art of Vedic Maths.</p>
              <div className="hero__actions">
                <a className="button button--primary" href="#courses">Explore courses <ArrowRight size={17} /></a>
                <a className="button button--outline" href="#contact">Talk to us <ArrowUpRight size={16} /></a>
              </div>
              <p className="hero__subjects">School tuition <span>•</span> Science & Maths <span>•</span> Vedic Mathematics</p>
            </div>
            <div className="hero__visual"><HeroArtwork /></div>
          </div>
          <div className="hero__bottom-line" aria-hidden="true" />
        </section>

        <section className="about section-pad" id="about">
          <div className="container about__grid">
            <div className="about__copy">
              <p className="eyebrow">ABOUT SCHOLAR</p>
              <h2>More than lessons.<br />A stronger mindset.</h2>
              <p>Scholar Coaching Center brings together school tuition for Classes 1–10, focused Science and Mathematics support for Classes 9–12, and engaging Vedic Mathematics. Our aim is to make learning feel clear, encouraging and full of possibility.</p>
              <a className="text-link text-link--navy" href="#courses">Discover our learning paths <ArrowUpRight size={16} /></a>
            </div>
            <div className="about-note">
              <div className="about-note__icon"><Sparkles size={24} /></div>
              <p className="about-note__quote">When concepts make sense, confidence follows.</p>
              <p className="about-note__body">Every question is a chance to understand something a little better.</p>
              <div className="about-note__dots" aria-hidden="true"><i /><i /><i /></div>
            </div>
          </div>
        </section>

        <section className="courses-section section-pad" id="courses">
          <div className="container">
            <SectionHeading
              eyebrow="WHAT YOU CAN LEARN"
              title="Learning paths for every stage."
              description="Choose the academic support that matches your class, subject and learning goals."
            />
            <div className="courses-grid">
              {courses.map((course) => <CourseCard key={course.id} course={course} />)}
            </div>
          </div>
        </section>

        <section className="why-section section-pad" id="why">
          <div className="container">
            <SectionHeading
              eyebrow="THE SCHOLAR APPROACH"
              title="A learning experience built around understanding."
              description="Good learning is about more than finishing a chapter. It is about building the confidence to think, ask and improve."
            />
            <div className="principles-grid">
              {principles.map((item) => {
                const Icon = item.icon;
                return (
                  <article className={`principle-card principle-card--${item.tone}`} key={item.number}>
                    <div className="principle-card__top"><span>{item.number}</span><Icon size={21} /></div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </article>
                );
              })}
            </div>
            <div className="why-footer"><span className="why-footer__star"><Star size={16} fill="currentColor" /></span><span>Curiosity is welcome here. Every step forward matters.</span></div>
          </div>
        </section>

        <section className="stories-section section-pad" id="stories">
          <div className="container">
            <SectionHeading
              eyebrow="PROGRESS WORTH CELEBRATING"
              title="Every learner has a story worth sharing."
              description="A space for verified student achievements and genuine feedback from students and parents."
              align="left"
            />
            <div className="stories-grid">
              <article className="story-card story-card--achievement">
                <span className="story-card__label">STUDENT ACHIEVEMENT</span>
                <div className="story-card__icon"><Star size={19} /></div>
                <h3>A place for a result that inspires.</h3>
                <p>Add a verified exam result, academic milestone or student achievement here.</p>
                <span className="story-card__note"><Check size={15} /> Share only confirmed results.</span>
              </article>
              <article className="story-card story-card--voice">
                <span className="story-card__label">PARENT & STUDENT VOICES</span>
                <div className="story-card__icon"><MessageCircle size={19} /></div>
                <h3>Real words. Real experiences.</h3>
                <p>Add a genuine parent or student testimonial here, with their permission.</p>
                <span className="story-card__note"><Check size={15} /> Use feedback shared with consent.</span>
              </article>
            </div>
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="container contact__grid">
            <div className="contact__copy">
              <p className="eyebrow eyebrow--light">LET’S GET STARTED</p>
              <h2>Let’s find the right learning path.</h2>
              <p className="contact__description">Tell us the student’s class, the subjects they are interested in, and what they would like help with. We’ll use your enquiry to understand what you are looking for.</p>
              <div className="contact__details" aria-label="Coaching centre contact details">
                <ContactDetail
                  icon={Phone}
                  label="PHONE NUMBER"
                  href={hasPhone ? siteConfig.phoneHref : undefined}
                >
                  {hasPhone ? siteConfig.phoneDisplay || `+${siteConfig.phoneNumber}` : 'Add coaching centre phone number'}
                </ContactDetail>

                <ContactDetail
                  icon={MessageCircle}
                  label="WHATSAPP"
                  href={hasWhatsApp ? siteConfig.whatsappHref : undefined}
                  external={hasWhatsApp}
                  showArrow={hasWhatsApp}
                >
                  {hasWhatsApp ? siteConfig.whatsappDisplay : 'Add WhatsApp number in settings'}
                </ContactDetail>

                <ContactDetail
                  icon={MapPin}
                  label="VISIT THE CENTER"
                  href={hasAddress ? siteConfig.mapsUrl : undefined}
                  external={hasAddress}
                  showArrow={hasAddress}
                >
                  {hasAddress ? siteConfig.address : 'Add coaching centre address'}
                </ContactDetail>
              </div>
              {siteConfig.enquiryEmail && <a className="contact__email" href={`mailto:${siteConfig.enquiryEmail}`}>Prefer email? {siteConfig.enquiryEmail} <ArrowUpRight size={15} /></a>}
            </div>
            <EnquiryForm />
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
