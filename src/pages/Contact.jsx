import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, MessageCircle, HelpCircle } from 'lucide-react';
import Footer from '../components/Footer';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setSubmitMessage('Thank you for your message! We\'ll get back to you within 24 hours.');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setIsSubmitting(false);
    }, 1000);
  };

  const contactInfo = [
    {
      icon: <MapPin size={24} />,
      title: 'Visit Us',
      details: ['123 Student Street', 'London, UK SW1A 1AA'],
      link: null
    },
    {
      icon: <Phone size={24} />,
      title: 'Call Us',
      details: ['+44 20 7946 0958', 'Mon-Fri: 9AM-6PM GMT'],
      link: 'tel:+442079460958'
    },
    {
      icon: <Mail size={24} />,
      title: 'Email Us',
      details: ['support@amberstudent.com', 'We reply within 24 hours'],
      link: 'mailto:support@amberstudent.com'
    },
    {
      icon: <Clock size={24} />,
      title: 'Support Hours',
      details: ['24/7 Emergency Support', 'Live Chat: 9AM-9PM GMT'],
      link: null
    }
  ];

  const faqs = [
    {
      question: 'How do I book a property?',
      answer: 'Simply browse our properties, select your preferred accommodation, and follow the booking process. You\'ll need to create an account and provide necessary documentation.'
    },
    {
      question: 'Is there a booking fee?',
      answer: 'No, we don\'t charge any booking fees. You only pay the property rent and any deposits required by the property provider.'
    },
    {
      question: 'Can I cancel my booking?',
      answer: 'Yes, you can cancel your booking according to the cancellation policy of the specific property. Most properties offer free cancellation up to a certain date.'
    },
    {
      question: 'How do I know if a property is verified?',
      answer: 'All properties on our platform are thoroughly verified. We conduct physical inspections and verify all documentation before listing any property.'
    }
  ];

  return (
    <div className="contact-page">
      {/* Hero Section */}
      <section className="contact-hero">
        <div className="container">
          <div className="contact-hero-content">
            <h1>Get in Touch</h1>
            <p>We're here to help you find your perfect student accommodation</p>
          </div>
        </div>
      </section>

      {/* Contact Info Section */}
      <section className="contact-info-section">
        <div className="container">
          <div className="contact-info-grid">
            {contactInfo.map((info, index) => (
              <div key={index} className="contact-info-card card">
                <div className="contact-icon">
                  {info.icon}
                </div>
                <h3>{info.title}</h3>
                <div className="contact-details">
                  {info.details.map((detail, idx) => (
                    <p key={idx}>
                      {info.link && idx === 0 ? (
                        <a href={info.link}>{detail}</a>
                      ) : (
                        detail
                      )}
                    </p>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map Section */}
      <section className="contact-form-section">
        <div className="container">
          <div className="contact-form-content">
            <div className="contact-form-wrapper">
              <div className="form-header">
                <h2>Send us a Message</h2>
                <p>Have a question or need assistance? We'd love to hear from you.</p>
              </div>

              {submitMessage && (
                <div className="success-message">
                  <MessageCircle size={20} />
                  {submitMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <div className="form-group">
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="form-input"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label className="form-label">Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="form-input"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Subject</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="form-input"
                    required
                  >
                    <option value="">Select a subject</option>
                    <option value="booking-inquiry">Booking Inquiry</option>
                    <option value="property-question">Property Question</option>
                    <option value="technical-support">Technical Support</option>
                    <option value="partnership">Partnership Opportunity</option>
                    <option value="feedback">Feedback</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    className="form-textarea"
                    rows="6"
                    placeholder="Tell us how we can help you..."
                    required
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="btn btn-primary btn-full"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>Sending...</>
                  ) : (
                    <>
                      <Send size={20} />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            </div>

            <div className="contact-map">
              <div className="map-placeholder">
                <img 
                  src="https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=800" 
                  alt="Office location"
                />
                <div className="map-overlay">
                  <div className="map-info">
                    <h3>Visit Our Office</h3>
                    <p>123 Student Street<br />London, UK SW1A 1AA</p>
                    <a href="#" className="btn btn-outline">Get Directions</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="faq-section">
        <div className="container">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
            <p>Quick answers to common questions</p>
          </div>
          <div className="faq-grid">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item card">
                <div className="faq-question">
                  <HelpCircle size={20} />
                  <h3>{faq.question}</h3>
                </div>
                <p className="faq-answer">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;