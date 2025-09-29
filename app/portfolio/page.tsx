"use client";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Github, ArrowRight, Calendar, Users, Star } from "lucide-react"
import Image from "next/image"
import Link from "next/link";

export default function PortfolioPage() {
    const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const projects = [
    {
      id: 1,
      title: "Budrzz E-Commerce Platform",
      category: "E-Commerce",
      description:
        "This e-commerce redesign was built for BADRZZ to elevate its online presence, targeting modern men who seek premium formal wear. The design uses a sophisticated black, white, and gold aesthetic to provide a minimalist and high-end shopping experience, thereby reinforcing the brand's luxury positioning",
      image: "/E-commerce.jfif",
      technologies: ["React", "Node.js", "MongoDB", "Stripe", "AWS"],
      results: {
        metric1: { value: "300%", label: "Sales Increase" },
        metric2: { value: "50K+", label: "Active Users" },
        metric3: { value: "99.9%", label: "Uptime" },
      },
      duration: "4 months",
      client: "Budrzz",
      year: "2024",
      featured: true,
    },
    {
      id: 2,
      title: "Booify Retail Inventory & Profit Optimization System",
      category: "Enterprise Resource Planning (ERP)",
      description:
        "Booify Retail Inventory & Profit Optimization System is a powerful, all-in-one platform for modern retail. It goes beyond simple counting, providing real-time inventory tracking, AI-driven demand forecasting, and dynamic pricing tools to minimize waste, prevent stockouts, and automatically boost your bottom line.",
      image: "/Bookify.jpeg",
      technologies: ["MVC dotNet Core", "C#", "MySQL", "Socket.io", "Docker"],
      results: {
        metric1: { value: "60%", label: "Efficiency Boost" },
        metric2: { value: "1000+", label: "Enteries Daily" },
        metric3: { value: "24/7", label: "System Availability" },
      },
      duration: "6 months",
      client: "T-Surgico",
      year: "2024",
      featured: true,
    },
    {
      id: 3,
      title: "OrderStream Mobile Application",
      category: "Mobile App",
      description:
        "This application demonstrates a high-volume, consumer-facing platform with a modern, intuitive UI/UX for effortless food discovery. Key features include real-time order processing, secure payment integration, and precise geolocation services for delivery tracking, showcasing robust back-end and front-end engineering expertise",
      image: "/mobileApp.jfif",
      technologies: ["React Native", "Firebase", "Node.js", "PostgreSQL", "JWT"],
      results: {
        metric1: { value: "100K+", label: "Downloads" },
        metric2: { value: "4.8/5", label: "App Store Rating" },
        metric3: { value: "Zero", label: "Security Breaches" },
      },
      duration: "5 months",
      client: "Texas",
      year: "2023",
      featured: true,
    },
    {
      id: 4,
      title: "Seamless School Management System",
      category: "Education",
      description:
        "Comprehensive school management system with student information system, online classes, grade management, and parent portal.",
      image: "/Schooling.png",
      technologies: ["Angular", "Spring Boot", "PostgreSQL", "WebRTC", "AWS"],
      results: {
        metric1: { value: "5000+", label: "Students Managed" },
        metric2: { value: "95%", label: "Parent Satisfaction" },
        metric3: { value: "40%", label: "Admin Time Saved" },
      },
      duration: "3 months",
      client: "Elite Schools Network",
      year: "2023",
      featured: false,
    },
    {
      id: 5,
      title: "Hilab POS System",
      category: "Restaurant",
      description:
        "Modern point-of-sale system with inventory management, staff scheduling, customer loyalty programs, and detailed analytics.",
      image: "/PosResturant.jpeg",
      technologies: ["React", "Express.js", "MongoDB", "Socket.io", "Electron"],
      results: {
        metric1: { value: "45%", label: "Order Speed Increase" },
        metric2: { value: "30%", label: "Cost Reduction" },
        metric3: { value: "200+", label: "Restaurants Using" },
      },
      duration: "4 months",
      client: "Hilab",
      year: "2023",
      featured: false,
    },
    {
      id: 6,
      title: "AI PropertyHub Real Estate Platform",
      category: "Real Estate",
      description:
        "Complete real estate platform with property listings, virtual tours, mortgage calculator, and agent management system.",
      image: "/realState.webp",
      technologies: ["Next.js", "Prisma", "PostgreSQL", "Cloudinary", "Stripe"],
      results: {
        metric1: { value: "10K+", label: "Properties Listed" },
        metric2: { value: "85%", label: "Lead Conversion" },
        metric3: { value: "500+", label: "Agents Active" },
      },
      duration: "5 months",
      client: "Prime Properties Ltd",
      year: "2023",
      featured: false,
    },
  ]

  const categories = ["All", "E-Commerce", "Healthcare", "FinTech", "Education", "Restaurant", "Real Estate"]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

<section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background Image */}
      <img
        src="/portfolio.jpg" // apni image ka naam yaha dalna
        alt="Portfolio Background"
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
            Our Portfolio
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 text-balance">
            Success Stories &{" "}
            <span className="text-gradient animate-pulse-glow">Case Studies</span>
          </h1>
          <p className="text-xl text-gray-200 mb-8 text-pretty max-w-2xl mx-auto leading-relaxed">
            Explore our portfolio of successful projects that have transformed
            businesses across various industries. Each project represents our
            commitment to excellence and innovation.
          </p>
        </div>
      </div>
    </section>

      {/* Featured Projects */}
      <section className="py-16" id="viewProject">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Featured Projects</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our most impactful and innovative solutions that have driven exceptional results for our clients
            </p>
          </div>
          <div className="space-y-16">
            {projects
              .filter((project) => project.featured)
              .map((project, index) => (
                <div
                  id={String(project.id)} 
                  key={project.id}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${index % 2 === 1 ? "lg:grid-flow-col-dense" : ""}`}
                >
                  <div className={index % 2 === 1 ? "lg:col-start-2" : ""}>
                    <Badge variant="outline" className="mb-4">
                      {project.category}
                    </Badge>
                    <h3 className="text-3xl font-bold text-foreground mb-4">{project.title}</h3>
                    <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{project.description}</p>

                    <div className="grid grid-cols-3 gap-4 mb-6">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">{project.results.metric1.value}</div>
                        <div className="text-sm text-muted-foreground">{project.results.metric1.label}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">{project.results.metric2.value}</div>
                        <div className="text-sm text-muted-foreground">{project.results.metric2.label}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-primary">{project.results.metric3.value}</div>
                        <div className="text-sm text-muted-foreground">{project.results.metric3.label}</div>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.technologies.map((tech) => (
                        <Badge key={tech} variant="secondary" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>

                    <div className="flex items-center space-x-4 text-sm text-muted-foreground mb-6">
                      <div className="flex items-center">
                        <Calendar className="h-4 w-4 mr-1" />
                        {project.duration}
                      </div>
                      <div className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {project.client}
                      </div>
                    </div>

                  </div>
                  <div className={index % 2 === 1 ? "lg:col-start-1" : ""}>
                    <div className="relative group">
                      <Image
                        src={project.image || "/placeholder.svg"}
                        alt={project.title}
                        width={600}
                        height={400}
                        className="rounded-lg shadow-xl group-hover:shadow-2xl transition-shadow duration-300"
                      />
                      <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg" />
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>
      </section>

      {/* All Projects Grid */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">All Projects</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Browse through our complete portfolio of successful projects across different industries
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => (
              <Button
                key={category}
                variant="outline"
                size="sm"
                className="hover:bg-primary hover:text-primary-foreground bg-transparent"
              >
                {category}
              </Button>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Card key={project.id} className="group hover:shadow-xl transition-all duration-300 overflow-hidden">
                <div className="relative overflow-hidden">
                  <Image
                    src={project.image || "/placeholder.svg"}
                    alt={project.title}
                    width={400}
                    height={250}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary">{project.category}</Badge>
                  </div>
                  <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="flex space-x-2">
                    </div>
                  </div>
                </div>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {project.title}
                    </CardTitle>
                    <span className="text-sm text-muted-foreground">{project.year}</span>
                  </div>
                  <CardDescription className="text-base leading-relaxed">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1 mb-4">
                    {project.technologies.slice(0, 3).map((tech) => (
                      <Badge key={tech} variant="outline" className="text-xs">
                        {tech}
                      </Badge>
                    ))}
                    {project.technologies.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{project.technologies.length - 3}
                      </Badge>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-1" />
                      {project.duration}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}

<section className="py-16 bg-primary">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    <div className="max-w-3xl mx-auto text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
        Work with Us to Build Your Success Story
      </h2>
      <p className="text-xl text-primary-foreground/90 mb-8">
        Ready to join our portfolio of successful projects? Let's discuss how we can help transform your business
        with innovative digital solutions.
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        
        <Link href="/contact#inquiry-form" scroll={false}>
          <Button size="lg" variant="secondary" className="text-lg px-8">
            Start Your Project
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>

        <Link href="/contact#inquiry-form" scroll={false}>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
          >
            Get Free Consultation
          </Button>
        </Link>

      </div>
    </div>
  </div>
</section>


      <Footer />
    </div>
  )
}
