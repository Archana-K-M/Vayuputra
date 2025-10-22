import { useState } from 'react';
import { FiSend } from 'react-icons/fi';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setSubmitStatus({
        success: true,
        message: 'Your message has been sent successfully!'
      });
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
    } catch (error) {
      setSubmitStatus({
        success: false,
        message: 'Failed to send message. Please try again later.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {submitStatus && (
        <div className={`p-4 rounded-lg ${submitStatus.success ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
          {submitStatus.message}
        </div>
      )}

      <div className="space-y-4">
        <div>
          <label htmlFor="name" className="block text-white/80 mb-2">Name</label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-black/30 border border-orange-500/30 rounded-lg focus:border-orange-500 focus:outline-none text-white"
          />
        </div>

        <div>
          <label htmlFor="email" className="block text-white/80 mb-2">Email</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-black/30 border border-orange-500/30 rounded-lg focus:border-orange-500 focus:outline-none text-white"
          />
        </div>

        <div>
          <label htmlFor="subject" className="block text-white/80 mb-2">Subject</label>
          <select
            id="subject"
            name="subject"
            value={formData.subject}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-black/30 border border-orange-500/30 rounded-lg focus:border-orange-500 focus:outline-none text-white appearance-none"
          >
            <option value="">Select a subject</option>
            <option value="sponsorship">Sponsorship Inquiry</option>
            <option value="collaboration">Collaboration Opportunity</option>
            <option value="general">General Inquiry</option>
            <option value="technical">Technical Question</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div>
          <label htmlFor="message" className="block text-white/80 mb-2">Message</label>
          <textarea
            id="message"
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows="5"
            className="w-full px-4 py-3 bg-black/30 border border-orange-500/30 rounded-lg focus:border-orange-500 focus:outline-none text-white"
          ></textarea>
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className={`flex items-center justify-center px-6 py-3 rounded-lg transition-colors ${isSubmitting ? 'bg-orange-500/50 cursor-not-allowed' : 'bg-orange-500 hover:bg-orange-600'}`}
      >
        {isSubmitting ? (
          'Sending...'
        ) : (
          <>
            <FiSend className="mr-2" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
};

export default ContactForm;
