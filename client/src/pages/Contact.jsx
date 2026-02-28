import { useState, useRef } from "react";
import emailjs from "@emailjs/browser";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Button from "../components/ui/Button";
import FadeIn from "../components/motion/FadeIn";
import { contact } from "../data/contact";

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export default function Contact() {
    const formRef = useRef();
    const [status, setStatus] = useState("idle"); // idle | sending | success | error
    const [formData, setFormData] = useState({
        firstName: "", lastName: "", email: "", phone: "", location: "", message: ""
    });
    const [errors, setErrors] = useState({});

    const nameRegex = /^[a-zA-Z\s]+$/;
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[0-9+\s()-]{1,15}$/;

    const validate = () => {
        const newErrors = {};
        if (!formData.firstName.trim()) newErrors.firstName = "First name is required.";
        else if (!nameRegex.test(formData.firstName)) newErrors.firstName = "Only letters are allowed.";

        if (!formData.lastName.trim()) newErrors.lastName = "Last name is required.";
        else if (!nameRegex.test(formData.lastName)) newErrors.lastName = "Only letters are allowed.";

        if (!formData.email.trim()) newErrors.email = "Email address is required.";
        else if (!emailRegex.test(formData.email)) newErrors.email = "Please enter a valid email address.";

        if (!formData.phone.trim()) newErrors.phone = "Phone number is required.";
        else if (!/^[0-9+\s()-]+$/.test(formData.phone)) newErrors.phone = "Only numbers are allowed.";
        else if (formData.phone.replace(/\D/g, "").length > 15) newErrors.phone = "Phone number must not exceed 15 digits.";

        if (!formData.location.trim()) newErrors.location = "Location is required.";

        if (!formData.message.trim()) newErrors.message = "Please enter your message.";

        return newErrors;
    };

    // Block non-letter keys in name fields (allow letters, spaces, backspace, arrows)
    const blockNonAlpha = (e) => {
        const allowed = /^[a-zA-Z\s]$/;
        if (!allowed.test(e.key) && !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.key)) {
            e.preventDefault();
        }
    };

    // Block non-numeric keys in phone field (allow digits, +, space, backspace, arrows)
    const blockNonNumeric = (e) => {
        const allowed = /^[0-9+\s()\-]$/;
        if (!allowed.test(e.key) && !['Backspace', 'Delete', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.key)) {
            e.preventDefault();
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
        // Clear the error for this field as the user types
        if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        setStatus("sending");

        const templateParams = {
            name: `${formData.firstName} ${formData.lastName}`,
            email: formData.email,
            phone: formData.phone,
            location: formData.location,
            message: formData.message,
        };

        emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
            .then(() => {
                setStatus("success");
                setFormData({ firstName: "", lastName: "", email: "", phone: "", location: "", message: "" });
                setErrors({});
            })
            .catch(() => {
                setStatus("error");
            });
    };

    return (
        <div className="pb-24 relative z-10">

            {/* ---- PAGE HERO BANNER ---- */}
            <section className="relative bg-slate-900 py-14 overflow-hidden">
                <div className="absolute -top-24 -right-24 w-96 h-96 bg-brand/20 rounded-full blur-[100px] pointer-events-none" />
                <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-brand-light/10 rounded-full blur-[100px] pointer-events-none" />

                <Container className="relative z-10">
                    <FadeIn>
                        <p className="text-brand font-semibold text-sm uppercase tracking-widest mb-3">Al Wajeha Group</p>
                        <h1 className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-4">Contact Us</h1>
                        <p className="text-slate-300 text-lg max-w-xl font-light">
                            Get in touch with our team — we're ready to bring your next project to life.
                        </p>
                    </FadeIn>
                </Container>
            </section>

            {/* ---- CONTENT ---- */}
            <Container className="mt-8">

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-0">
                    <FadeIn delay={0.1}>
                        <div className="space-y-5 h-full">
                            <Card className="p-6 flex items-center space-x-5 border-l-4 border-l-brand">
                                <div className="w-14 h-14 bg-brand/10 rounded-2xl flex items-center justify-center text-brand flex-shrink-0">
                                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-brand uppercase tracking-widest mb-1">Call Us</p>
                                    <p className="text-lg font-bold text-slate-800">{contact.Tel}</p>
                                </div>
                            </Card>

                            <Card className="p-6 flex items-center space-x-5 border-l-4 border-l-brand">
                                <div className="w-14 h-14 bg-brand/10 rounded-2xl flex items-center justify-center text-brand flex-shrink-0">
                                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-brand uppercase tracking-widest mb-1">Fax</p>
                                    <p className="text-lg font-bold text-slate-800">{contact.Fax}</p>
                                </div>
                            </Card>

                            <Card className="p-6 flex items-center space-x-5 border-l-4 border-l-brand">
                                <div className="w-14 h-14 bg-brand/10 rounded-2xl flex items-center justify-center text-brand flex-shrink-0">
                                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-brand uppercase tracking-widest mb-1">Email Us</p>
                                    <p className="text-lg font-bold text-slate-800">{contact.email}</p>
                                </div>
                            </Card>

                            <Card className="p-6 flex items-center space-x-5 border-l-4 border-l-brand">
                                <div className="w-14 h-14 bg-brand/10 rounded-2xl flex items-center justify-center text-brand flex-shrink-0">
                                    <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-brand uppercase tracking-widest mb-1">Location</p>
                                    <p className="text-lg font-bold text-slate-800">{contact.address}</p>
                                </div>
                            </Card>
                        </div>
                    </FadeIn>

                    {/* Contact Form */}
                    <FadeIn delay={0.2}>
                        <Card className="p-6 md:p-8 h-full">
                            <h3 className="text-2xl font-bold text-slate-800 mb-8">Send a Message</h3>

                            {status === "success" ? (
                                <div className="flex flex-col items-center justify-center py-16 text-center">
                                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                                        <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                        </svg>
                                    </div>
                                    <h4 className="text-xl font-bold text-slate-800 mb-2">Message Sent!</h4>
                                    <p className="text-slate-500 mb-6">Thank you for contacting us. We'll get back to you shortly.</p>
                                    <button
                                        onClick={() => setStatus("idle")}
                                        className="text-brand font-medium hover:underline"
                                    >
                                        Send another message
                                    </button>
                                </div>
                            ) : (
                                <form ref={formRef} className="space-y-6" onSubmit={handleSubmit} noValidate>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-1">
                                            <label className="text-sm font-medium text-slate-700">First Name</label>
                                            <input
                                                type="text"
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                onKeyDown={blockNonAlpha}
                                                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand transition-shadow ${errors.firstName ? 'border-red-400 bg-red-50' : 'border-slate-200'}`}
                                                placeholder="John"
                                            />
                                            {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-sm font-medium text-slate-700">Last Name</label>
                                            <input
                                                type="text"
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                onKeyDown={blockNonAlpha}
                                                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand transition-shadow ${errors.lastName ? 'border-red-400 bg-red-50' : 'border-slate-200'}`}
                                                placeholder="Doe"
                                            />
                                            {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-1">
                                            <label className="text-sm font-medium text-slate-700">Email Address</label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={handleChange}
                                                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand transition-shadow ${errors.email ? 'border-red-400 bg-red-50' : 'border-slate-200'}`}
                                                placeholder="john@example.com"
                                            />
                                            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                                        </div>
                                        <div className="space-y-1">
                                            <label className="text-sm font-medium text-slate-700">Phone Number</label>
                                            <input
                                                type="tel"
                                                name="phone"
                                                value={formData.phone}
                                                onChange={handleChange}
                                                onKeyDown={blockNonNumeric}
                                                maxLength={15}
                                                className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand transition-shadow ${errors.phone ? 'border-red-400 bg-red-50' : 'border-slate-200'}`}
                                                placeholder="+971 50 000 0000"
                                            />
                                            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
                                        </div>
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-sm font-medium text-slate-700">Location / City</label>
                                        <input
                                            type="text"
                                            name="location"
                                            value={formData.location}
                                            onChange={handleChange}
                                            className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand transition-shadow ${errors.location ? 'border-red-400 bg-red-50' : 'border-slate-200'}`}
                                            placeholder="Dubai, UAE"
                                        />
                                        {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location}</p>}
                                    </div>
                                    <div className="space-y-1">
                                        <label className="text-sm font-medium text-slate-700">Message</label>
                                        <textarea
                                            rows="5"
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            className={`w-full px-4 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-brand focus:border-brand transition-shadow ${errors.message ? 'border-red-400 bg-red-50' : 'border-slate-200'}`}
                                            placeholder="How can we help you?"
                                        />
                                        {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                                    </div>

                                    {status === "error" && (
                                        <p className="text-red-500 text-sm font-medium">
                                            Something went wrong. Please try again or email us directly.
                                        </p>
                                    )}

                                    <Button
                                        variant="primary"
                                        className="w-full text-lg py-4"
                                        disabled={status === "sending"}
                                    >
                                        {status === "sending" ? "Sending..." : "Send Message"}
                                    </Button>
                                </form>
                            )}
                        </Card>
                    </FadeIn>
                </div>

                {/* Google Map */}
                <FadeIn delay={0.3}>
                    <div className="mt-10 w-full h-[420px] md:h-[500px] rounded-3xl overflow-hidden shadow-lg border border-slate-200">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1275.2031871755653!2d55.62238412444785!3d25.3102750379361!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ef5f353df75a393%3A0x589be05dfa624bc4!2sAl%20Wajeha%20Diesel%20Trading!5e0!3m2!1sen!2sin!4v1772178122150!5m2!1sen!2sin"
                            className="w-full h-full border-0"
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="Al Wajeha Group Location"
                        />
                    </div>
                </FadeIn>
            </Container>
        </div>
    );
}
