import { cn } from "@/lib/utlis";
import { Mail, MapPin, Phone, Send, Loader, ExternalLink } from "lucide-react";
import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { toast, Toaster } from "sonner";

// Initialize EmailJS only if a valid public key is provided
if (import.meta.env.VITE_EMAILJS_PUBLIC_KEY) {
  emailjs.init(import.meta.env.VITE_EMAILJS_PUBLIC_KEY);
}

const inputClassName = `
  w-full
  px-4 py-3
  rounded-lg
  border border-white/10
  bg-white/5
  backdrop-blur-md
  text-white
  placeholder:text-gray-400
  transition-all duration-300
  outline-none
  focus:border-violet-500
  focus:ring-2 focus:ring-violet-500/40
  hover:border-violet-400/40
  shadow-lg
`;

export const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validation
    if (!formData.name.trim()) {
      toast.error("Please enter your name");
      return;
    }
    if (!formData.email.trim()) {
      toast.error("Please enter your email");
      return;
    }
    if (!formData.message.trim()) {
      toast.error("Please enter a message");
      return;
    }

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email");
      return;
    }

    setLoading(true);

    try {
      // If EmailJS is initialized with a valid key, send the email
      if (
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY &&
        import.meta.env.VITE_EMAILJS_SERVICE_ID &&
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID
      ) {
        await emailjs.send(
          import.meta.env.VITE_EMAILJS_SERVICE_ID,
          import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
          {
            from_name: formData.name,
            from_email: formData.email,
            message: formData.message,
            to_email: "parthtiwaskar124@gmail.com",
          },
        );
        toast.success("Message sent successfully! 🎉");
      } else {
        // Fallback: log to console and show success message
        console.log("Email would be sent to:", {
          name: formData.name,
          email: formData.email,
          message: formData.message,
        });
        toast.success(
          "Message received! (Configure EmailJS to actually send emails)",
        );
      }
      setFormData({ name: "", email: "", message: "" });
    } catch (error) {
      console.error("Error sending message:", error);
      toast.error("Failed to send message. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Toaster position="top-right" richColors />
      <section id="contact" className="py-20 px-4 relative">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              GET IN <span className="text-violet-500">TOUCH</span>
            </h2>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto leading-relaxed">
              Have a project in mind or just want to say hi? Feel free to reach
              out! I'm always open to new opportunities and collaborations.
            </p>
          </div>

          {/* Contact Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Info */}
            <div className="space-y-8">
              <h3 className="text-2xl font-semibold mb-8">Get in touch</h3>

              {/* Email */}
              <div className="flex items-start gap-5 group">
                <div className="p-4 rounded-lg bg-violet-500/10 group-hover:bg-violet-500/20 transition-colors shrink-0">
                  <Mail className="h-6 w-6 text-violet-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Email</h4>
                  <a
                    href="mailto:parthtiwaskar124@gmail.com"
                    className="text-gray-400 hover:text-violet-400 transition-colors"
                  >
                    parthtiwaskar124@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-5 group">
                <div className="p-4 rounded-lg bg-violet-500/10 group-hover:bg-violet-500/20 transition-colors shrink-0">
                  <Phone className="h-6 w-6 text-violet-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Phone</h4>
                  <a
                    href="tel:+919112374118"
                    className="text-gray-400 hover:text-violet-400 transition-colors"
                  >
                    +91 9112374118
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start gap-5 group">
                <div className="p-4 rounded-lg bg-violet-500/10 group-hover:bg-violet-500/20 transition-colors shrink-0">
                  <MapPin className="h-6 w-6 text-violet-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-white mb-1">Location</h4>
                  <p className="text-gray-400">Nagpur, Maharashtra, India</p>
                </div>
              </div>

              {/* Social Links */}
              <div className="pt-8">
                <h4 className="font-semibold text-white mb-4">
                  Connect with me
                </h4>
                <div className="flex gap-4">
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-violet-500/10 hover:bg-violet-500/20 transition-colors text-violet-400 hover:text-violet-300 text-sm font-medium flex items-center gap-2"
                  >
                    LinkedIn
                    <ExternalLink size={14} />
                  </a>
                  <a
                    href="#"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 rounded-lg bg-violet-500/10 hover:bg-violet-500/20 transition-colors text-violet-400 hover:text-violet-300 text-sm font-medium flex items-center gap-2"
                  >
                    GitHub
                    <ExternalLink size={14} />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-linear-to-br from-white/5 to-white/10 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-xl">
              <h3 className="text-2xl font-semibold mb-8 text-white">
                Send a Message
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name Field */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="name"
                    className="text-sm font-medium text-gray-200"
                  >
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className={inputClassName}
                  />
                </div>

                {/* Email Field */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium text-gray-200"
                  >
                    Your Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className={inputClassName}
                  />
                </div>

                {/* Message Field */}
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="message"
                    className="text-sm font-medium text-gray-200"
                  >
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    placeholder="Tell me about your project..."
                    rows={5}
                    className={inputClassName}
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full mt-8 bg-linear-to-r from-violet-600 to-violet-500 hover:from-violet-700 hover:to-violet-600 disabled:from-gray-600 disabled:to-gray-500 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-violet-500/50 disabled:shadow-none"
                >
                  {loading ? (
                    <>
                      <Loader size={18} className="animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={18} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
