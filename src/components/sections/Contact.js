import React, { useState } from 'react';
import { FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    message: '',
  });
  const [status, setStatus] = useState({ type: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: '', message: '' });

    const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '32410f96-9ed6-413b-a62f-3212fb612835';

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formData.fullname,
          email: formData.email,
          message: formData.message,
          from_name: formData.fullname,
          subject: `New Portfolio Message from ${formData.fullname}`,
        }),
      });

      const result = await response.json();

      if (result.success) {
        setStatus({
          type: 'success',
          message: 'Thank you! Your message has been sent successfully.',
        });
        setFormData({ fullname: '', email: '', message: '' });
      } else {
        setStatus({
          type: 'error',
          message: result.message || 'Something went wrong. Please try again or email directly.',
        });
      }
    } catch (error) {
      setStatus({
        type: 'error',
        message: 'Network error. Please check your connection and try again.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <article className="animate-fade-in pb-24 xl:pb-0">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-text-primary relative inline-block pb-4">
          Contact
          <span className="absolute bottom-0 left-0 w-10 h-1 bg-accent rounded-full"></span>
        </h2>
      </header>

      <section className="mb-8">
        {/* Map placeholder */}
        <div className="w-full h-64 md:h-96 rounded-xl overflow-hidden border border-cardBorder bg-[#2b2b2c] mb-8 grayscale hover:grayscale-0 transition-all duration-500">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d117506.2307527627!2d72.45781326442651!3d23.020448154508493!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e848aba5bd449%3A0x4fcedd11614f6516!2sAhmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>

      <section>
        <h3 className="text-2xl font-bold text-text-primary mb-6">Contact Form</h3>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <input 
              type="text" 
              name="fullname" 
              value={formData.fullname}
              onChange={handleChange}
              placeholder="Full name" 
              required
              className="w-full bg-[#1c1c1d] border border-cardBorder rounded-xl px-4 py-4 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors"
            />
            <input 
              type="email" 
              name="email" 
              value={formData.email}
              onChange={handleChange}
              placeholder="Email address" 
              required
              className="w-full bg-[#1c1c1d] border border-cardBorder rounded-xl px-4 py-4 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors"
            />
          </div>
          <textarea 
            name="message" 
            value={formData.message}
            onChange={handleChange}
            placeholder="Your Message" 
            required
            rows="5"
            className="w-full bg-[#1c1c1d] border border-cardBorder rounded-xl px-4 py-4 text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors resize-none"
          ></textarea>
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="w-full sm:w-auto">
              {status.message && (
                <div
                  className={`flex items-center gap-2 text-sm px-4 py-2 rounded-lg ${
                    status.type === 'success'
                      ? 'text-emerald-400 bg-emerald-500/10 border border-emerald-500/20'
                      : 'text-rose-400 bg-rose-500/10 border border-rose-500/20'
                  }`}
                >
                  {status.type === 'success' ? (
                    <FiCheckCircle className="flex-shrink-0" />
                  ) : (
                    <FiAlertCircle className="flex-shrink-0" />
                  )}
                  <span>{status.message}</span>
                </div>
              )}
            </div>

            <button 
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 bg-[#2b2b2c] text-accent border border-cardBorder px-6 py-4 rounded-xl font-medium hover:bg-accent hover:text-background transition-colors w-full sm:w-auto shadow-sm disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  <span>Sending...</span>
                </>
              ) : (
                <>
                  <FiSend />
                  <span>Send Message</span>
                </>
              )}
            </button>
          </div>
        </form>
      </section>
    </article>
  );
}
