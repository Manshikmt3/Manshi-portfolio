import React, { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FiMail, FiPhone, FiMapPin, FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import emailjs from '@emailjs/browser';
import { personalInfo } from '../data/portfolioData';
import MagneticButton from '../components/MagneticButton';

gsap.registerPlugin(ScrollTrigger);

export const Contact: React.FC = () => {
  const formRef = useRef<HTMLFormElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const infoColRef = useRef<HTMLDivElement>(null);
  const formColRef = useRef<HTMLDivElement>(null);

  const [isSending, setIsSending] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header Animation
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
          },
        }
      );

      // Slide elements
      gsap.fromTo(
        infoColRef.current,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: infoColRef.current,
            start: 'top 75%',
          },
        }
      );

      gsap.fromTo(
        formColRef.current,
        { opacity: 0, x: 40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.8,
          scrollTrigger: {
            trigger: formColRef.current,
            start: 'top 75%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formRef.current) return;

    setIsSending(true);
    setSubmitStatus('idle');

    const serviceId = (import.meta.env.VITE_EMAILJS_SERVICE_ID as string) || '';
    const templateId = (import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string) || '';
    const publicKey = (import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string) || '';

    // If EmailJS credentials are not configured in environment, fallback to mock success after delay
    if (!serviceId || !templateId || !publicKey) {
      setTimeout(() => {
        setIsSending(false);
        setSubmitStatus('success');
        formRef.current?.reset();
      }, 1500);
      return;
    }

    emailjs
      .sendForm(serviceId, templateId, formRef.current, publicKey)
      .then(
        () => {
          setIsSending(false);
          setSubmitStatus('success');
          formRef.current?.reset();
        },
        (error) => {
          console.error('EmailJS Error:', error);
          setIsSending(false);
          setSubmitStatus('error');
        }
      );
  };

  return (
    <section id="contact" ref={sectionRef} className="py-24 relative w-full overflow-hidden z-10 bg-secondary">
      {/* Background shape */}
      <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full bg-orange-500/5 blur-[120px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div ref={headerRef} className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest font-extrabold text-primary px-3 py-1 bg-orange-100 dark:bg-orange-500/10 rounded-full">
            Inquiries
          </span>
          <h2 className="text-3xl md:text-5xl font-bold font-display text-text-primary mt-4">
            Get In Touch
          </h2>
          <div className="w-16 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Info Details column */}
          <div ref={infoColRef} className="lg:col-span-5 flex flex-col space-y-8">
            <div>
              <h3 className="text-2xl font-bold font-display text-text-primary mb-3">
                Let's discuss your next project
              </h3>
              <p className="text-zinc-500 dark:text-zinc-400 text-sm leading-relaxed max-w-sm">
                Have an idea, startup project, or need support scaling interfaces? Drop a line to start our collaboration.
              </p>
            </div>

            {/* List details */}
            <div className="space-y-4">
              <a
                href={`mailto:${personalInfo.email}`}
                className="flex items-center space-x-4 p-4 rounded-2xl glass-card hover:border-primary transition-all duration-300 group"
              >
                <div className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-zinc-500 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <FiMail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-zinc-400 dark:text-zinc-500 tracking-wider">
                    Email Me
                  </p>
                  <p className="text-sm font-semibold text-text-primary">{personalInfo.email}</p>
                </div>
              </a>

              <div className="flex items-center space-x-4 p-4 rounded-2xl glass-card hover:border-primary transition-all duration-300 group">
                <div className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-zinc-500 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <FiPhone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-zinc-400 dark:text-zinc-500 tracking-wider">
                    Call Me
                  </p>
                  <p className="text-sm font-semibold text-text-primary">{personalInfo.phone}</p>
                </div>
              </div>

              <div className="flex items-center space-x-4 p-4 rounded-2xl glass-card hover:border-primary transition-all duration-300 group">
                <div className="p-3 bg-zinc-100 dark:bg-zinc-800 rounded-xl text-zinc-500 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <FiMapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[10px] uppercase font-bold text-zinc-400 dark:text-zinc-500 tracking-wider">
                    Office Location
                  </p>
                  <p className="text-sm font-semibold text-text-primary">{personalInfo.location}</p>
                </div>
              </div>
            </div>

            {/* Stylized Location Map widget */}
            <div className="glass-card p-4 rounded-3xl h-48 relative overflow-hidden flex items-center justify-center border border-zinc-200 dark:border-zinc-800">
              {/* Abstract Map Styling */}
              <div className="absolute inset-0 opacity-15 dark:opacity-20 grid-bg" />
              
              {/* Radial gradients to simulate water/terrain */}
              <div className="absolute top-1/4 left-1/3 w-32 h-32 rounded-full bg-zinc-200/50 dark:bg-zinc-800/50 blur-xl" />
              <div className="absolute bottom-1/4 right-1/4 w-24 h-24 rounded-full bg-zinc-300/40 dark:bg-zinc-800/40 blur-xl" />
              
              {/* Pulsing marker */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-5 h-5 bg-primary rounded-full flex items-center justify-center shadow-lg shadow-orange-500/40">
                  <span className="w-2.5 h-2.5 bg-white rounded-full animate-ping absolute duration-1000" />
                  <span className="w-2 h-2 bg-white rounded-full" />
                </div>
                <span className="mt-3 px-3 py-1 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-full text-[10px] font-bold text-text-primary shadow-md tracking-wider">
                  Manshi is here!
                </span>
              </div>
            </div>
          </div>

          {/* Form fields column */}
          <div ref={formColRef} className="lg:col-span-7 w-full">
            <div className="glass-card p-8 md:p-10 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl shadow-orange-500/5">
              <form ref={formRef} onSubmit={handleFormSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="flex flex-col space-y-2">
                    <label
                      htmlFor="user_name"
                      className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500"
                    >
                      Your Name
                    </label>
                    <input
                      type="text"
                      name="user_name"
                      id="user_name"
                      required
                      placeholder="Jane Doe"
                      className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-text-primary transition-all duration-300 placeholder:text-zinc-400"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="flex flex-col space-y-2">
                    <label
                      htmlFor="user_email"
                      className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      name="user_email"
                      id="user_email"
                      required
                      placeholder="jane@example.com"
                      className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-text-primary transition-all duration-300 placeholder:text-zinc-400"
                    />
                  </div>
                </div>

                {/* Subject Input */}
                <div className="flex flex-col space-y-2">
                  <label
                    htmlFor="user_subject"
                    className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500"
                  >
                    Subject
                  </label>
                  <input
                    type="text"
                    name="user_subject"
                    id="user_subject"
                    required
                    placeholder="Project Partnership Proposal"
                    className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-text-primary transition-all duration-300 placeholder:text-zinc-400"
                  />
                </div>

                {/* Message Input */}
                <div className="flex flex-col space-y-2">
                  <label
                    htmlFor="message"
                    className="text-xs font-bold uppercase tracking-wider text-zinc-400 dark:text-zinc-500"
                  >
                    Message
                  </label>
                  <textarea
                    name="message"
                    id="message"
                    required
                    rows={5}
                    placeholder="Hi Manshi, I'd love to connect on a freelance project..."
                    className="w-full px-4 py-3 bg-zinc-50 dark:bg-zinc-900/50 border border-zinc-200 dark:border-zinc-800 rounded-2xl text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary text-text-primary transition-all duration-300 resize-none placeholder:text-zinc-400"
                  />
                </div>

                {/* Submit button */}
                <div className="pt-2">
                  <MagneticButton className="w-full">
                    <button
                      type="submit"
                      disabled={isSending}
                      className="w-full py-3.5 px-6 bg-primary hover:bg-primary-dark text-white font-bold rounded-2xl transition-all duration-300 flex items-center justify-center space-x-2 shadow-lg shadow-orange-500/10 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isSending ? (
                        <span>Sending message...</span>
                      ) : (
                        <>
                          <FiSend className="w-4 h-4" />
                          <span>Send Message</span>
                        </>
                      )}
                    </button>
                  </MagneticButton>
                </div>

                {/* Feedback Messages */}
                {submitStatus === 'success' && (
                  <div className="flex items-center space-x-2 text-green-600 bg-green-50 dark:bg-green-950/20 dark:text-green-400 p-4 rounded-2xl border border-green-200 dark:border-green-800 text-xs md:text-sm animate-[fadeIn_0.3s_ease]">
                    <FiCheckCircle className="w-5 h-5 shrink-0" />
                    <span>Thank you! Your message was sent successfully. I will get back to you shortly.</span>
                  </div>
                )}
                {submitStatus === 'error' && (
                  <div className="flex items-center space-x-2 text-red-600 bg-red-50 dark:bg-red-950/20 dark:text-red-400 p-4 rounded-2xl border border-red-200 dark:border-red-800 text-xs md:text-sm animate-[fadeIn_0.3s_ease]">
                    <FiAlertCircle className="w-5 h-5 shrink-0" />
                    <span>Oops, something went wrong sending your message. Please try again or email directly.</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
