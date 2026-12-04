import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Terminal, CheckCircle2, Linkedin, Github } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const validate = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = 'Name field is required';
    if (!formData.email.trim()) {
      errors.email = 'Email field is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = 'Please provide a valid email address';
    }
    if (!formData.message.trim()) errors.message = 'Message field is required';
    return errors;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setSubmitStatus('submitting');

    // Simulate cyber network submission
    setTimeout(() => {
      setSubmitStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 2000);
  };

  return (
    <section id="contact" className="py-24 px-6 sm:px-8 relative scroll-mt-16">
      {/* Background neon flares */}
      <div className="absolute bottom-0 right-0 w-[450px] h-[450px] rounded-full bg-cyber-blue/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        {/* Section Heading */}
        <div className="text-center space-y-4 reveal-on-scroll">
          <h2 className="text-xs font-mono text-cyber-blue uppercase tracking-widest">
            07 // Get_In_Touch
          </h2>
          <h3 className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
            Contact <span className="text-gradient">Information</span>
          </h3>
          <div className="w-16 h-1 bg-gradient-to-r from-cyber-blue to-cyber-purple mx-auto rounded-full" />
        </div>

        {/* Form and info split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch text-left">
          {/* Left Panel: Contact Coordinates */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8 reveal-on-scroll">
            <div className="glass-panel p-8 rounded-2xl space-y-8 h-full flex flex-col justify-center">
              <div className="space-y-3">
                <h4 className="text-2xl font-bold text-white tracking-wide">Orbits of Contact</h4>
                <p className="text-sm text-gray-400 font-light leading-relaxed">
                  Have an exciting role, project opportunity, or academic query? Feel free to reach out via
                  the secure terminal or standard communication coordinates.
                </p>
              </div>

              {/* Coordinates List */}
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-cyber-blue/10 border border-cyber-blue/30 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-cyber-blue" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Secure Email</p>
                    <a href="mailto:mohan@example.com" className="text-sm font-semibold text-white hover:text-cyber-blue transition-colors">
                      mohan.krishna@example.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-cyber-pink/10 border border-cyber-pink/30 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-cyber-pink" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Mobile Link</p>
                    <a href="tel:+919876543210" className="text-sm font-semibold text-white hover:text-cyber-pink transition-colors">
                      +91 98765 43210
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-cyber-purple/10 border border-cyber-purple/35 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-cyber-purple-light" />
                  </div>
                  <div>
                    <p className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">Location Grid</p>
                    <p className="text-sm font-semibold text-white">
                      Madanapalle, Andhra Pradesh, India
                    </p>
                  </div>
                </div>
              </div>

              {/* Social networks shortcut */}
              <div className="pt-6 border-t border-glass-border/40">
                <p className="text-xs font-mono text-gray-500 uppercase tracking-widest mb-4">Network Protocols</p>
                <div className="flex gap-4">
                  <a
                    href="https://linkedin.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyber-gray/30 border border-glass-border hover:border-cyber-blue hover:text-cyber-blue text-sm text-gray-300 font-mono transition-colors"
                  >
                    <Linkedin className="w-4 h-4" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyber-gray/30 border border-glass-border hover:border-cyber-purple hover:text-cyber-purple-light text-sm text-gray-300 font-mono transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Interactive Glass Form */}
          <div className="lg:col-span-7 glass-panel p-8 rounded-2xl relative overflow-hidden reveal-on-scroll">
            {submitStatus === 'success' ? (
              // Success terminal dashboard view
              <div className="h-full min-h-[380px] flex flex-col justify-between items-center text-center py-12">
                <div className="space-y-4 flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-cyber-blue/10 border border-cyber-blue/45 flex items-center justify-center mb-2 animate-bounce">
                    <CheckCircle2 className="w-8 h-8 text-cyber-blue" />
                  </div>
                  <h4 className="text-2xl font-bold text-white">Transmission_Success</h4>
                  <p className="text-sm text-gray-400 max-w-sm font-light leading-relaxed">
                    Thank you! Your message packet has bypassed standard routers and reached my local database buffer.
                  </p>
                </div>

                <div className="w-full max-w-md bg-cyber-darker/80 border border-glass-border rounded-xl p-5 font-mono text-left text-xs space-y-2 text-cyber-blue">
                  <p className="text-gray-500">// Terminal Echo Response</p>
                  <p><span className="text-cyber-purple-light">&gt; </span>status: 200 OK</p>
                  <p><span className="text-cyber-purple-light">&gt; </span>message: "relayed_successfully"</p>
                  <p><span className="text-cyber-purple-light">&gt; </span>packetSize: ~456b</p>
                  <p><span className="text-cyber-purple-light">&gt; </span>bufferState: cleared</p>
                </div>

                <button
                  onClick={() => setSubmitStatus('idle')}
                  className="px-6 py-2.5 rounded-lg border border-glass-border hover:border-cyber-blue text-sm font-mono text-gray-300 hover:text-white transition-colors cursor-pointer"
                >
                  Send_New_Packet
                </button>
              </div>
            ) : (
              // Main Interactive Contact Form
              <form onSubmit={handleSubmit} className="space-y-6 h-full flex flex-col justify-between">
                <div className="flex items-center gap-2 text-cyber-blue mb-4">
                  <Terminal className="w-5 h-5 animate-pulse" />
                  <span className="font-mono text-sm font-semibold">contact_form.init()</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-xs font-mono text-gray-400">Sender Name *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. John Doe"
                      className={`w-full px-4 py-3 rounded-lg glass-input text-sm ${
                        formErrors.name ? 'border-cyber-pink shadow-[0_0_10px_rgba(255,0,127,0.15)]' : ''
                      }`}
                    />
                    {formErrors.name && (
                      <p className="text-[10px] font-mono text-cyber-pink">{formErrors.name}</p>
                    )}
                  </div>

                  {/* Email field */}
                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-xs font-mono text-gray-400">Sender Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="e.g. client@domain.com"
                      className={`w-full px-4 py-3 rounded-lg glass-input text-sm ${
                        formErrors.email ? 'border-cyber-pink shadow-[0_0_10px_rgba(255,0,127,0.15)]' : ''
                      }`}
                    />
                    {formErrors.email && (
                      <p className="text-[10px] font-mono text-cyber-pink">{formErrors.email}</p>
                    )}
                  </div>
                </div>

                {/* Subject field */}
                <div className="space-y-1.5">
                  <label htmlFor="subject" className="text-xs font-mono text-gray-400">Communication Subject</label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="e.g. Project Collaboration Proposal"
                    className="w-full px-4 py-3 rounded-lg glass-input text-sm"
                  />
                </div>

                {/* Message field */}
                <div className="space-y-1.5">
                  <label htmlFor="message" className="text-xs font-mono text-gray-400">Detailed Message Packet *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Input detailed brief regarding coordinates, timeline, or feedback..."
                    className={`w-full px-4 py-3 rounded-lg glass-input text-sm resize-none ${
                      formErrors.message ? 'border-cyber-pink shadow-[0_0_10px_rgba(255,0,127,0.15)]' : ''
                    }`}
                  />
                  {formErrors.message && (
                    <p className="text-[10px] font-mono text-cyber-pink">{formErrors.message}</p>
                  )}
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={submitStatus === 'submitting'}
                  className="w-full py-4.5 rounded-lg bg-gradient-to-r from-cyber-blue to-cyber-purple text-cyber-darker font-bold font-mono tracking-widest text-sm flex items-center justify-center gap-2 hover:shadow-[0_0_20px_rgba(0,240,255,0.3)] hover:brightness-110 active:scale-[0.99] transition-all disabled:opacity-50 cursor-pointer"
                >
                  {submitStatus === 'submitting' ? (
                    <>
                      <div className="w-5 h-5 rounded-full border-2 border-cyber-darker border-t-transparent animate-spin" />
                      <span>transmitting_packet...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-cyber-darker" />
                      <span>TRANSMIT_PACKET</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
