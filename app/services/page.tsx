"use client"
import Link from "next/link";
import { useRef } from "react";
import { useInView } from "framer-motion";
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Code,
  Smartphone,
  Settings,
  Palette,
  Search,
  Globe,
  ShoppingCart,
  Database,
  Users,
  GraduationCap,
  TrendingUp,
  ArrowRight,
  CheckCircle,
} from "lucide-react"

export default function ServicesPage() {
    const servicesRef = useRef(null);
    const servicesInView = useInView(servicesRef, { once: true, margin: "-100px" });
  const services = [
    {
      icon: Code,
      title: "Web Development",
      description: "Modern, responsive websites and web applications built with cutting-edge technologies.",
      features: ["Business Websites", "E-commerce Platforms", "Content Management Systems", "Progressive Web Apps"],
      technologies: ["React", "Next.js", "Node.js", "PHP", "Laravel"],
      color: "bg-blue-500/10 text-blue-600",
    },
    {
      icon: Smartphone,
      title: "Mobile App Development",
      description: "Native and cross-platform mobile applications for iOS and Android platforms.",
      features: ["Native iOS Apps", "Native Android Apps", "Cross-platform Solutions", "App Store Optimization"],
      technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase"],
      color: "bg-green-500/10 text-green-600",
    },
    {
      icon: Settings,
      title: "Custom Software Solutions",
      description: "Tailored software solutions designed to meet your specific business requirements.",
      features: ["HRMS Systems", "ERP Solutions", "POS Systems", "School Management", "Inventory Management"],
      technologies: ["Python", "Java", "C#", ".NET", "PostgreSQL"],
      color: "bg-purple-500/10 text-purple-600",
    },
    {
      icon: Palette,
      title: "UI/UX Design & Branding",
      description: "Beautiful, user-friendly designs that enhance user experience and strengthen brand identity.",
      features: ["User Interface Design", "User Experience Research", "Brand Identity", "Responsive Layouts"],
      technologies: ["Figma", "Adobe XD", "Sketch", "Photoshop", "Illustrator"],
      color: "bg-pink-500/10 text-pink-600",
    },
    {
      icon: Search,
      title: "SEO & Digital Marketing",
      description: "Comprehensive digital marketing strategies to boost your online presence and search rankings.",
      features: [
        "Search Engine Optimization",
        "Google Ads Management",
        "Social Media Marketing",
        "Performance Analytics",
      ],
      technologies: ["Google Analytics", "SEMrush", "Ahrefs", "Facebook Ads", "Google Ads"],
      color: "bg-orange-500/10 text-orange-600",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
 <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background Image */}
      <img
        src="/services.jpg"
        className="absolute inset-0 w-full h-full object-cover opacity-90"
        alt="Services Background"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80"></div>

      {/* Content */}
      <div
        ref={servicesRef}
        className={`container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 transition-all duration-1000 ${
          servicesInView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
        }`}
      >
        <div className="max-w-4xl mx-auto text-center">
          <Badge variant="secondary" className="mb-6">
            Our Services
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 text-balance">
            Comprehensive{" "}
            <span className="text-gradient animate-pulse-glow">Digital Solutions</span>
          </h1>
          <p className="text-xl text-gray-200 mb-8 text-pretty max-w-2xl mx-auto leading-relaxed">
            From web development to digital marketing, we offer end-to-end
            solutions to help your business thrive in the digital world.
          </p>
        </div>
      </div>
    </section>


      {/* Services Grid */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-xl transition-all duration-300 group">
                <CardHeader>
                  <div className={`w-16 h-16 rounded-xl flex items-center justify-center mb-4 ${service.color}`}>
                    <service.icon className="h-8 w-8" />
                  </div>
                  <CardTitle className="text-2xl mb-2">{service.title}</CardTitle>
                  <CardDescription className="text-base leading-relaxed">{service.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">What We Offer:</h4>
                    <ul className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <li key={idx} className="flex items-center text-muted-foreground">
                          <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.technologies.map((tech) => (
                        <Badge key={tech} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Development Process</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              We follow a proven methodology to ensure successful project delivery
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                step: "01",
                title: "Discovery & Planning",
                description: "Understanding your requirements and creating a detailed project roadmap",
              },
              {
                step: "02",
                title: "Design & Prototyping",
                description: "Creating wireframes, mockups, and interactive prototypes for approval",
              },
              {
                step: "03",
                title: "Development & Testing",
                description: "Building your solution with rigorous testing at every stage",
              },
              {
                step: "04",
                title: "Launch & Support",
                description: "Deploying your project and providing ongoing maintenance and support",
              },
            ].map((process, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-primary rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-primary-foreground font-bold text-lg">{process.step}</span>
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{process.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{process.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Industries We Serve</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Our expertise spans across various industries and business sectors
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {[
              { icon: ShoppingCart, name: "E-commerce" },
              { icon: Users, name: "Healthcare" },
              { icon: GraduationCap, name: "Education" },
              { icon: Database, name: "Finance" },
              { icon: Globe, name: "Real Estate" },
              { icon: TrendingUp, name: "Startups" },
            ].map((industry, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-3">
                    <industry.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground">{industry.name}</h3>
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
        Ready to Transform Your Business?
      </h2>
      <p className="text-xl text-primary-foreground/90 mb-8">
        Let's discuss your project requirements and create a solution that drives results
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        
        <Link href="/contact#inquiry-form" scroll={false}>
          <Button size="lg" variant="secondary" className="text-lg px-8">
            Get Free Consultation
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>

        <Link href="/portfolio" scroll={false}>
          <Button
            size="lg"
            variant="outline"
            className="text-lg px-8 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary bg-transparent"
          >
            View Portfolio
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
