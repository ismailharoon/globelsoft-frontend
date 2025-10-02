"use client"
import Link from "next/link";
import { Plus } from "lucide-react"
import { useEffect, useRef, useState } from "react"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Code,
  Smartphone,
  Settings,
  Palette,
  Search,
  Star,
  ArrowRight,
  CheckCircle,
  Users,
  Award,
  Clock,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import Image from "next/image"

const ContactForm: React.FC = () => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const [FullName, setFullName] = useState("");
  const [Email, setEmail] = useState("");
  const [PhoneNumber, setPhone] = useState("");
  const [ServiceNeeded, setService] = useState("");
  const [ProjectMessage, setMessage] = useState("");
  const [message, setSuccessMessage] = useState("");
  const [error, setError] = useState(""); 

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setSuccessMessage("");
    setError("");

     // Validation before sending request
    if (!FullName || !Email || !PhoneNumber) {
      setError("Please fill in all required fields.");
      return;
    }

    // Email format check
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(Email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // Phone number check (only digits, 10–15 length for now)
    const phoneRegex = /^[0-9]{10,15}$/;
    if (!phoneRegex.test(PhoneNumber)) {
      setError("Please enter a valid phone number (10–15 digits).");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ FullName, Email, PhoneNumber, ServiceNeeded, ProjectMessage }),
      });

      if (res.ok) {
        setSuccessMessage("✅ Your message has been sent successfully!");
        setFullName("");
        setEmail("");
        setPhone("");
        setService("");
        setMessage("");
      } else {
        setError("Something went wrong. Please try again.");
      }
    } catch (err) {
      setError("Server error. Please try later.");
    }
  };

  return (
    <Card className="bg-white hover:shadow-2xl hover:scale-[1.02] transition-all duration-300 border-primary-foreground/20">
      <CardHeader>
        <CardTitle className="text-2xl text-center text-gradient">Get in Touch</CardTitle>
        <CardDescription className="text-center text-gray-600">
          Fill out the form below and we'll get back to you within 24 hours
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="name" className="text-sm font-medium text-gray-700">Name</label>
            <Input
              id="name"
              placeholder="Your full name"
              value={FullName}
              onChange={(e) => setFullName(e.target.value)}
              className="smooth-transition focus:scale-105 glass border-primary/20"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="email" className="text-sm font-medium text-gray-700">Email</label>
            <Input
              id="email"
              type="email"
              placeholder="your@email.com"
              value={Email}
              onChange={(e) => setEmail(e.target.value)}
              className="smooth-transition focus:scale-105 glass border-primary/20"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="phone" className="text-sm font-medium text-gray-700">Phone</label>
            <Input
              id="phone"
              placeholder="+92 300 1234567"
              value={PhoneNumber}
              onChange={(e) => setPhone(e.target.value)}
              className="smooth-transition focus:scale-105 glass border-primary/20"
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="service" className="text-sm font-medium text-gray-700">Service Needed</label>
            <Input
              id="service"
              placeholder="Web Development, Mobile App, etc."
              value={ServiceNeeded}
              onChange={(e) => setService(e.target.value)}
              className="smooth-transition focus:scale-105 glass border-primary/20"
            />
          </div>
          <div className="md:col-span-2 space-y-2">
            <label htmlFor="message" className="text-sm font-medium text-gray-700">Project Details</label>
            <Textarea
              id="message"
              placeholder="Tell us about your project requirements..."
              rows={4}
              value={ProjectMessage}
              onChange={(e) => setMessage(e.target.value)}
              className="smooth-transition focus:scale-105 glass border-primary/20"
            />
          </div>
          <div className="md:col-span-2">
            <Button
              type="submit"
              size="lg"
              className="w-full btn-hover bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-primary-foreground shadow-xl"
            >
              Send Message
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
                {error && <p className="text-red-600 mt-2">{error}</p>}
                {message && <p className="text-green-600 mt-2">{message}</p>}
          </div>
        </form>
      </CardContent>
    </Card>
  );
};


function useIntersectionObserver(options = {}) {
  const [isIntersecting, setIsIntersecting] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsIntersecting(entry.isIntersecting)
      },
      { threshold: 0.1, ...options },
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  return [ref, isIntersecting]
}


const Testimonials = () => {
  const API_URL = process.env.NEXT_PUBLIC_API_URL;
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const testimonialsRef = useRef<HTMLDivElement>(null);
  const [testimonialsInView, setTestimonialsInView] = useState(false);

  // Testimonials state (fetched from backend)
  const [testimonials, setTestimonials] = useState<
    { name: string; email: string, company: string; content: string; rating: number }[]
  >([]);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    content: "",
    rating: 0,
  });

  const [showForm, setShowForm] = useState(false);

useEffect(() => {
  fetch(`${API_URL}/api/testimonials`)
    .then((res) => res.json())
    .then((data) => {
      console.log("✅ Testimonials:", data);
      setTestimonials(data); // direct set
    })
    .catch((err) => console.error("Error fetching testimonials:", err));
}, []);




  // Auto-slide effect
  useEffect(() => {
    if (testimonials.length > 0) {
      const interval = setInterval(() => {
        setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [testimonials.length]);

  // Intersection observer
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setTestimonialsInView(entry.isIntersecting),
      { threshold: 0.2 }
    );
    if (testimonialsRef.current) {
      observer.observe(testimonialsRef.current);
    }
    return () => {
      if (testimonialsRef.current) observer.unobserve(testimonialsRef.current);
    };
  }, []);

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name ||!formData.email || !formData.company || !formData.content || formData.rating < 1) {
      alert("⚠️ Please fill in all fields including rating.");
      return;
    }

    try {
      const res = await fetch(`${API_URL}/api/testimonials`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        const newTestimonial = await res.json();
        setTestimonials([...testimonials, newTestimonial]);
        setFormData({ name: "",email: "", company: "", content: "", rating: 0 });
        setShowForm(false); // form close
      } else {
        alert("❌ Failed to submit testimonial.");
      }
    } catch (error) {
      console.error("Error submitting testimonial:", error);
    }
  };

  return (
    <section className="py-16 bg-gradient-to-b from-card to-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">What Our Clients Say</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            The partner of choice, fueling growth for Pakistani enterprises and delivering world-class results internationally.
          </p>
        </div>

        {/* Testimonials Slider */}
        <div
          ref={testimonialsRef}
          className={`relative max-w-4xl mx-auto transition-all duration-1000 ${
            testimonialsInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="overflow-hidden rounded-xl bg-white/5 p-4">
            <div
              className="flex transition-transform duration-700 ease-in-out"
              style={{ transform: `translateX(-${currentTestimonial * 100}%)` }}
            >
              {testimonials.map((testimonial, index) => (
                <Card
                  key={index}
                  className="w-full flex-shrink-0 text-center mx-4 glass border-primary/10"
                >
                  <CardHeader className="pb-4">
                    <div className="flex justify-center mb-4">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                    <CardDescription className="text-lg leading-relaxed italic text-foreground">
                      "{testimonial.content}"
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="font-semibold text-gradient text-lg">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.company}</div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center mt-6 space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() =>
                setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length)
              }
              className="hover-scale glass border-primary/20"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <div className="flex space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentTestimonial(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 hover:scale-125 ${
                    index === currentTestimonial
                      ? "bg-gradient-to-r from-primary to-secondary scale-125 shadow-lg"
                      : "bg-muted-foreground/30 hover:bg-primary/50"
                  }`}
                />
              ))}
            </div>
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentTestimonial((prev) => (prev + 1) % testimonials.length)}
              className="hover-scale glass border-primary/20"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Add Comment Button + Form */}
        <div className="text-center mt-10">
          {!showForm ? (
            <Button onClick={() => setShowForm(true)} className="flex items-center gap-2 mx-auto">
              <Plus className="h-4 w-4" /> Add Comment
            </Button>
          ) : (
            
            <div className="max-w-2xl mx-auto mt-6 p-6 glass rounded-xl border border-primary/10">
              <h3 className="text-2xl font-semibold mb-4 text-gradient">Add Your Comment</h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <Input
                  type="text"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                <Input
                  type="text"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
                <Input
                  type="text"
                  placeholder="Company Name"
                  value={formData.company}
                  onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                  required
                />
                <Textarea
                  placeholder="Your Feedback"
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  required
                />
                <Input
                  type="number"
                  min="1"
                  max="5"
                  placeholder="Rating (1-5)"
                  value={formData.rating}
                  onChange={(e) => setFormData({ ...formData, rating: Number(e.target.value) })}
                  required
                />
                <div className="flex gap-4">
                  <Button type="submit" className="flex-1">
                    Submit
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setShowForm(false)}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};





export default function HomePage() {
  const [heroRef, heroInView] = useIntersectionObserver()
  
  const [servicesRef, servicesInView] = useIntersectionObserver()
  const [portfolioRef, portfolioInView] = useIntersectionObserver()
  const [testimonialsRef, testimonialsInView] = useIntersectionObserver()

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

<section className="relative py-20 lg:py-32 overflow-hidden">
  {/* Background Video */}
  <video
    autoPlay
    loop
    muted
    playsInline
    className="absolute inset-0 w-full h-full object-cover opacity-90"
  >
    <source src="/hero-bg.mp4" type="video/mp4" />
  </video>

  {/* Dark Gradient Overlay */}
  <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>

  {/* Content */}
  <div
    ref={heroRef}
    className={`container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 transition-all duration-1000 ${
      heroInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
    }`}
  >
    <div className="max-w-4xl mx-auto text-center">
      <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 text-balance">
        Innovating Ideas into{" "}
        <span className="text-gradient animate-pulse-glow">Digital Solutions</span>
      </h1>
      <p className="text-xl text-gray-200 mb-8 text-pretty max-w-2xl mx-auto leading-relaxed">
        Your Partner in Web, Mobile, and Digital Innovation. We transform your
        business ideas into powerful digital solutions that drive growth and
        success.
      </p>

<div className="flex flex-col sm:flex-row gap-4 justify-center">
<Link href="/contact#inquiry-form" scroll={false}>
  <Button
    size="lg"
    className="btn-hover bg-gradient-to-r from-primary to-secondary hover:from-secondary hover:to-primary text-primary-foreground text-lg px-8 shadow-xl"
  >
    Get a Quote
    <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
  </Button>
</Link>


  <Link href="/services">
    <Button
      size="lg"
      variant="outline"
      className="text-lg px-8 glass hover:glass-dark hover:scale-105 transition-all duration-300 shadow-lg border-primary/20 bg-transparent text-white"
    >
      View Services
    </Button>
  </Link>
</div>

    </div>
  </div>
</section>


      <section className="py-16 bg-gradient-to-b from-card to-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">Our Services</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Comprehensive digital solutions tailored to your business needs
            </p>
          </div>
          <div ref={servicesRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Code,
                title: "Web Development",
                description: "Modern, responsive websites and web applications built with cutting-edge technologies.",
                gradient: "from-blue-500/10 to-cyan-500/10",
              },
              {
                icon: Smartphone,
                title: "Mobile Apps",
                description: "Native and cross-platform mobile applications for iOS and Android platforms.",
                gradient: "from-purple-500/10 to-pink-500/10",
              },
              {
                icon: Settings,
                title: "Custom Software",
                description: "Tailored software solutions including HRMS, ERP, POS, and school management systems.",
                gradient: "from-orange-500/10 to-red-500/10",
              },
              {
                icon: Palette,
                title: "UI/UX Design",
                description: "Beautiful, user-friendly designs that enhance user experience and brand identity.",
                gradient: "from-green-500/10 to-emerald-500/10",
              },
              {
                icon: Search,
                title: "SEO & Marketing",
                description: "Digital marketing strategies to boost your online presence and search rankings.",
                gradient: "from-yellow-500/10 to-orange-500/10",
              },
            ].map((service, index) => (
              <Card
                key={index}
                className={`hover-lift cursor-pointer group glass border-primary/10 ${
                  servicesInView ? "animate-slide-in-up" : "opacity-0"
                } stagger-${index + 1}`}
              >
                <CardHeader>
                  <div
                    className={`w-16 h-16 bg-gradient-to-br ${service.gradient} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}
                  >
                    <service.icon className="h-8 w-8 text-primary icon-animate" />
                  </div>
                  <CardTitle className="text-xl group-hover:text-gradient transition-all duration-300">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-background to-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">Featured Projects</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Showcasing our latest work and successful client partnerships
            </p>
          </div>
          <div ref={portfolioRef} className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                id: 1,
                title: "Budrzz E-Commerce Platform",
                description: "This e-commerce redesign was built for BADRZZ to elevate its online presence, targeting modern men who seek premium formal wear.",
                image: "/E-commerce.jfif",
                tags: ["React", "Node.js", "MongoDB"],
              },
              {
                id: 2,
                title: "Bookify Retail Inventory & Profit Optimization System",
                description: "Bookify Retail Inventory & Profit Optimization System is a powerful, all-in-one platform for modern retail.",
                image: "/Bookify.jpeg",
                tags: ["MVC .net Core", "C#", "MySQL"],
              },
              {
                id: 3,
                title: "OrderStream Mobile Application",
                description: "This application demonstrates a high-volume, consumer-facing platform with a modern, intuitive UI/UX for effortless food discovery.",
                image: "/mobileApp.jfif",
                tags: ["React Native", "Firebase", "Node.js"],
              },
            ].map((project, index) => (
              <Card
                key={index}
                className={`group hover-lift overflow-hidden cursor-pointer glass border-primary/10 ${
                  portfolioInView ? "animate-slide-in-up" : "opacity-0"
                } stagger-${index + 1}`}
              >
                <div className="relative overflow-hidden image-zoom">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={400}
                    height={300}
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/60 via-primary/20 to-transparent opacity-0 transition-all duration-500" />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">

                 
                    <a href={`/portfolio#${String(project.id)}`}>
                    <Button
                      variant="secondary"
                      size="sm"
                      className="glass hover:scale-110 transition-transform duration-300"
                    >
                      View Project
                    </Button>
                    </a>
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-xl group-hover:text-gradient transition-all duration-300">
                    {project.title}
                  </CardTitle>
                  <CardDescription className="text-base">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="text-xs hover:scale-110 transition-all duration-300 glass"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-b from-card to-background">
        <Testimonials />
      </section>

      <section className="py-16 bg-gradient-to-b from-background to-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gradient mb-4">Why Choose GlobelSoft?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine expertise, innovation, and dedication to deliver exceptional results
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: CheckCircle,
                title: "Quality Assured",
                description: "Rigorous testing and quality control processes",
                color: "text-green-500",
              },
              {
                icon: Clock,
                title: "On-Time Delivery",
                description: "We respect deadlines and deliver projects on schedule",
                color: "text-blue-500",
              },
              {
                icon: Users,
                title: "Expert Team",
                description: "Skilled professionals with years of experience",
                color: "text-purple-500",
              },
              {
                icon: Award,
                title: "Affordable Pricing",
                description: "Competitive rates without compromising quality",
                color: "text-orange-500",
              },
            ].map((feature, index) => (
              <div key={index} className="text-center group hover-scale">
                <div
                  className="w-20 h-20 glass rounded-full flex items-center justify-center mx-auto mb-4 group-hover:shadow-xl transition-all duration-300 animate-float"
                  style={{ animationDelay: `${index * 0.5}s` }}
                >
                  <feature.icon className={`h-10 w-10 ${feature.color} icon-animate`} />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2 group-hover:text-gradient transition-all duration-300">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-gradient-to-br from-primary via-secondary to-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4 animate-pulse-glow">
                Ready to Start Your Project?
              </h2>
              <p className="text-xl text-primary-foreground/90 mb-8">
                Let's discuss how we can help transform your ideas into digital reality
              </p>
            </div>
            <ContactForm/>
          </div>
        </div>
      </section>

      <Footer />
    </div> 
  )
}
