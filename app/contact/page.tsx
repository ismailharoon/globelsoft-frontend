"use client";
import { useRef } from "react";
import { useInView } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { useEffect } from "react";
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageSquare,
  Users,
  Calendar,
  CheckCircle,
  Globe,
  Linkedin,
  Twitter,
  Facebook,
  Instagram,
} from "lucide-react"


const InquiryForm: React.FC = () => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [company, setCompany] = useState("");
  const [service, setService] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [message, setMessage] = useState("");

  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const validateForm = () => {
    if (!/\S+@\S+\.\S+/.test(email)) {
      setError("Please enter a valid email address.");
      return false;
    }
    if (phone && !/^\+?\d{10,15}$/.test(phone)) {
      setError("Please enter a valid phone number.");
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (!validateForm()) return;

    try {
      const res = await fetch(`${API_URL}/api/inquiry`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email,
          phone,
          company,
          service,
          budget,
          timeline,
          message,
        }),
      });

      if (res.ok) {
        setSuccess("✅ Your inquiry has been submitted successfully!");
        setFirstName("");
        setLastName("");
        setEmail("");
        setPhone("");
        setCompany("");
        setService("");
        setBudget("");
        setTimeline("");
        setMessage("");
      } else {
        setError("❌ Failed to send inquiry. Please try again.");
      }
    } catch (err) {
      setError("❌ An error occurred. Please try again later.");
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center">
          <MessageSquare className="h-5 w-5 mr-2 text-primary" />
          Project Inquiry
        </CardTitle>
        <CardDescription>
          Tell us about your project and we'll provide a detailed proposal
        </CardDescription>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="firstName">First Name *</Label>
              <Input id="firstName" value={firstName} onChange={(e) => setFirstName(e.target.value)} required />
            </div>
            <div>
              <Label htmlFor="lastName">Last Name *</Label>
              <Input id="lastName" value={lastName} onChange={(e) => setLastName(e.target.value)} required />
            </div>
          </div>

          <div>
            <Label htmlFor="email">Email Address *</Label>
            <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div>
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
          </div>

          <div>
            <Label htmlFor="company">Company Name</Label>
            <Input id="company" value={company} onChange={(e) => setCompany(e.target.value)} />
          </div>

          <div>
            <Label htmlFor="service">Service Interested In *</Label>
            <Select onValueChange={setService}>
              <SelectTrigger>
                <SelectValue placeholder="Select a service" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="web-development">Web Development</SelectItem>
                <SelectItem value="mobile-apps">Mobile App Development</SelectItem>
                <SelectItem value="custom-software">Custom Software Development</SelectItem>
                <SelectItem value="ui-ux-design">UI/UX Design</SelectItem>
                <SelectItem value="seo-marketing">SEO & Digital Marketing</SelectItem>
                <SelectItem value="consultation">Free Consultation</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="budget">Project Budget</Label>
            <Select onValueChange={setBudget}>
              <SelectTrigger>
                <SelectValue placeholder="Select budget range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="under-5k">Under 50,000 PKR</SelectItem>
                <SelectItem value="5k-15k">100,000 PKR - 150,000 PKR</SelectItem>
                <SelectItem value="15k-50k">250,000 PKR - 500,000 PKR</SelectItem>
                <SelectItem value="50k-plus">500,000+ PKR</SelectItem>
                <SelectItem value="discuss">Let's Discuss</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="timeline">Project Timeline</Label>
            <Select onValueChange={setTimeline}>
              <SelectTrigger>
                <SelectValue placeholder="When do you need this completed?" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="asap">ASAP</SelectItem>
                <SelectItem value="1-month">Within 1 month</SelectItem>
                <SelectItem value="3-months">Within 3 months</SelectItem>
                <SelectItem value="6-months">Within 6 months</SelectItem>
                <SelectItem value="flexible">I'm flexible</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div>
            <Label htmlFor="message">Project Details *</Label>
            <Textarea
              id="message"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="min-h-[120px]"
              required
            />
          </div>

          <Button type="submit" className="w-full" size="lg">
            <Send className="h-4 w-4 mr-2" />
            Send Message
          </Button>

          {success && <p className="text-green-600 mt-2">{success}</p>}
          {error && <p className="text-red-600 mt-2">{error}</p>}

          <p className="text-sm text-muted-foreground text-center">
            By submitting this form, you agree to our privacy policy and terms of service.
          </p>
        </form>
      </CardContent>
    </Card>
  );
}


export default function ContactPage() {
    const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
  if (window.location.hash) {
    const id = window.location.hash.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  }
}, []);
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

 <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background Image */}
      <img
        src="/contact.jpg" // apni contact page ki background image ka naam lagao
        alt="Get In Touch Background"
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>

      {/* Content */}
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          ref={ref}
          className={`max-w-4xl mx-auto text-center transition-all duration-1000 ${
            isInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <Badge variant="secondary" className="mb-6">
            Get In Touch
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 text-balance">
            Let&apos;s Build Something{" "}
            <span className="text-gradient animate-pulse-glow">Amazing Together</span>
          </h1>
          <p className="text-xl text-gray-200 mb-8 text-pretty max-w-2xl mx-auto leading-relaxed">
            Ready to transform your business with cutting-edge technology? We&apos;re here to help you every
            step of the way. Get in touch with our team of experts today.
          </p>
        </div>
      </div>
    </section>

      {/* Contact Form & Info */}
      <section id="inquiry-form" className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <div className="mb-8">
                <h2 className="text-3xl font-bold text-foreground mb-4">Send Us a Message</h2>
                <p className="text-lg text-muted-foreground">
                  Fill out the form below and we'll get back to you within 24 hours.
                </p>
              </div>
              <InquiryForm/>
            </div>

            {/* Contact Information */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl font-bold text-foreground mb-4">Get In Touch</h2>
                <p className="text-lg text-muted-foreground mb-8">
                  We're here to help you succeed. Reach out to us through any of these channels.
                </p>
              </div>

              {/* Contact Cards */}
              <div className="space-y-6">
                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <MapPin className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Office Address</h3>
                        <p className="text-muted-foreground">
                          Office # 8, first Floor
                          <br />
                          Sadaf Arcade, DHA phase 1
                          <br />
                          Karachi, Pakistan 75522
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <Phone className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 id="phone" className="font-semibold text-foreground mb-2">Phone Numbers</h3>
                        <p className="text-muted-foreground">
                          Main: +92 370 3022821
                          <br/>
                          WhatsApp: +92 370 3022821
                          <br/>
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <Mail className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Email Addresses</h3>
                        <p className="text-muted-foreground">
                          General: contact@globelsoft.com
                          <br />
                          Sales: sales@globelsoft.com
                          <br />
                          Support: support@globelsoft.com
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start space-x-4">
                      <div className="bg-primary/10 p-3 rounded-lg">
                        <Clock className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-foreground mb-2">Business Hours</h3>
                        <p className="text-muted-foreground">
                          Monday - Friday: 9:00 AM - 6:00 PM
                          <br />
                          Saturday: 10:00 AM - 4:00 PM
                          <br />
                          Sunday: Closed
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Social Media */}
<Card>
  <CardHeader>
    <CardTitle>Follow Us</CardTitle>
    <CardDescription>
      Stay connected with us on social media for updates and insights
    </CardDescription>
  </CardHeader>
  <CardContent>
    <div className="flex space-x-4">
      <a
        href="https://www.linkedin.com/company/globelsoft"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Button variant="outline" size="icon">
          <Linkedin className="h-4 w-4" />
        </Button>
      </a>

      <a
        href="https://www.instagram.com/globelsoft"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Button variant="outline" size="icon">
          <Instagram className="h-4 w-4" />
        </Button>
      </a>

      <a
        href="https://www.facebook.com/globelsoft/61581257950363/"
        target="_blank"
        rel="noopener noreferrer"
      >
        <Button variant="outline" size="icon">
          <Facebook className="h-4 w-4" />
        </Button>
      </a>
    </div>
  </CardContent>
</Card>

            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Work With GlobelSoft?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Here's what makes us the right choice for your next project
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: CheckCircle,
                title: "24/7 Support",
                description: "Round-the-clock support to ensure your project runs smoothly",
              },
              {
                icon: Users,
                title: "Expert Team",
                description: "Skilled developers and designers with years of experience",
              },
              {
                icon: Calendar,
                title: "On-Time Delivery",
                description: "We respect deadlines and deliver projects on schedule",
              },
              {
                icon: MessageSquare,
                title: "Clear Communication",
                description: "Regular updates and transparent communication throughout",
              },
            ].map((feature, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-primary/10 w-16 h-16 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">{feature.title}</h3>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
              <p className="text-lg text-muted-foreground">
                Quick answers to common questions about our services and process
              </p>
            </div>
            <div className="space-y-6">
              {[
                {
                  question: "How long does a typical project take?",
                  answer:
                    "Project timelines vary based on complexity and scope. Simple websites take 2-4 weeks, while complex applications can take 3-6 months. We provide detailed timelines during our initial consultation.",
                },
                {
                  question: "Do you provide ongoing support after project completion?",
                  answer:
                    "Yes! We offer comprehensive support packages including maintenance, updates, and technical support. Our team is always available to help you succeed.",
                },
                {
                  question: "What technologies do you specialize in?",
                  answer:
                    "We work with modern technologies including React, Next.js, Node.js, Python, React Native, and various databases. We choose the best tech stack for each project's specific needs.",
                },
                {
                  question: "Can you work with our existing team?",
                  answer:
                    "We're experienced in collaborating with in-house teams and can integrate seamlessly into your existing workflow and development processes.",
                },
                {
                  question: "Do you offer fixed-price or hourly billing?",
                  answer:
                    "We offer both models depending on your preference and project requirements. Fixed-price works well for defined projects, while hourly billing offers flexibility for evolving requirements.",
                },
              ].map((faq, index) => (
                <Card key={index}>
                  <CardHeader>
                    <CardTitle className="text-lg">{faq.question}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-primary-foreground/90 mb-8">
              Let's discuss your ideas and turn them into reality. Get a free consultation and project estimate today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="/contact#inquiry-form">
              <Button size="lg" variant="secondary" className="text-lg px-8">
                Schedule Free Consultation
                <Calendar className="ml-2 h-5 w-5" />
              </Button>
              </a>
              <a href="/contact#phone">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
              >
                Call Us Now
                <Phone className="ml-2 h-5 w-5" />
              </Button>
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
