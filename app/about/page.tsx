"use client"
import { useRef } from "react";
import { useInView } from "framer-motion";
import Link from "next/link";
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Heart,
  Target,
  Lightbulb,
  Users,
  Award,
  Clock,
  CheckCircle,
  ArrowRight,
  Star,
  Globe,
  Code,
  Zap,
} from "lucide-react"
import Image from "next/image"

export default function AboutPage() {
    const ref = useRef(null);
  const isInView = useInView(ref, { once: true });


  const coreValues = [
    {
      icon: Heart,
      title: "Trust",
      description:
        "Building lasting relationships through transparency, reliability, and honest communication with every client.",
    },
    {
      icon: Award,
      title: "Quality",
      description:
        "Delivering exceptional solutions that exceed expectations through rigorous testing and attention to detail.",
    },
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Staying ahead of technology trends to provide cutting-edge solutions that drive business growth.",
    },
    {
      icon: Users,
      title: "Client-First",
      description:
        "Putting our clients' success at the center of everything we do, ensuring their goals become our priority.",
    },
  ]

  const achievements = [
    { number: "50+", label: "Projects Completed" },
    { number: "30+", label: "Happy Clients" },
    { number: "5+", label: "Years Experience" },
    { number: "24/7", label: "Support Available" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
 <section className="relative py-20 lg:py-32 overflow-hidden">
      {/* Background Image */}
      <img
        src="/about.jpg" // apni background image ka naam lagao
        alt="About GlobelSoft Background"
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
            About GlobelSoft
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6 text-balance">
            Innovating the Future of{" "}
            <span className="text-gradient animate-pulse-glow">Digital Solutions</span>
          </h1>
          <p className="text-xl text-gray-200 mb-8 text-pretty max-w-2xl mx-auto leading-relaxed">
            We are a passionate team of developers, designers, and digital
            strategists committed to transforming businesses through innovative
            technology solutions.
          </p>
        </div>
      </div>
    </section>

      {/* Our Story */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Our Story</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Founded in 2022, GlobelSoft was born with a bold vision: to bridge the gap between cutting-edge technology and real business growth. 
                  What began as a small group of passionate developers has quickly grown into a trusted company, 
                  serving clients not only across Pakistan but also on the international stage.
                </p>
                <p>
                  We noticed early on that many small and medium businesses struggled to access affordable yet high-quality digital solutions. That insight became our driving force—combining technical excellence with a deep understanding of business challenges to create solutions that truly make an impact.
                </p>
                <p>
                  Today, GlobelSoft is more than just a software company it’s a partner in digital transformation. 
                  With 50+ successful projects delivered, we take pride in helping businesses innovate, streamline operations, and achieve their goals with confidence.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-primary/10 to-secondary/10 rounded-2xl p-8">
                <Image
                  src="/modern-software-development-office-in-pakistan.jpg"
                  alt="TrioSoft Office"
                  width={500}
                  height={400}
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="h-8 w-8 text-primary" />
                </div>
                <CardTitle className="text-2xl">Our Mission</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  To deliver affordable, high-quality, and innovative digital solutions that empower businesses to
                  thrive in the digital age. We are committed to building long-term partnerships with our clients by
                  understanding their unique needs and providing tailored solutions that drive measurable results.
                </CardDescription>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardHeader>
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Globe className="h-8 w-8 text-secondary" />
                </div>
                <CardTitle className="text-2xl">Our Vision</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  To become the leading software house in Pakistan, recognized for our innovation, quality, and
                  client-centric approach. We envision a future where every business, regardless of size, has access to
                  world-class digital solutions that help them compete globally and achieve sustainable growth.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Core Values</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              The principles that guide everything we do and shape our company culture
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {coreValues.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <value.icon className="h-8 w-8 text-primary" />
                  </div>
                  <CardTitle className="text-xl">{value.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">{value.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Why Choose GlobelSoft?</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              What sets us apart in the competitive software development landscape
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                icon: CheckCircle,
                title: "Affordable Pricing",
                description:
                  "Competitive rates without compromising on quality, making professional software development accessible to businesses of all sizes.",
              },
              {
                icon: Clock,
                title: "Reliable Delivery",
                description:
                  "We respect deadlines and deliver projects on time, every time. Our proven project management ensures smooth execution.",
              },
              {
                icon: Users,
                title: "Skilled Team",
                description:
                  "Our developers and designers are experts in their fields, continuously updating their skills with the latest technologies.",
              },
              {
                icon: Star,
                title: "Client Satisfaction",
                description:
                  "With a 98% client satisfaction rate, we pride ourselves on building long-term relationships and exceeding expectations.",
              },
              {
                icon: Code,
                title: "Modern Technologies",
                description:
                  "We use cutting-edge tools and frameworks to ensure your solutions are future-proof and scalable.",
              },
              {
                icon: Zap,
                title: "Fast Turnaround",
                description:
                  "Efficient development processes and agile methodologies enable us to deliver high-quality solutions quickly.",
              },
            ].map((feature, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow duration-300">
                <CardHeader>
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                      <feature.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{feature.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">{feature.description}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-16 bg-primary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">Our Achievements</h2>
            <p className="text-xl text-primary-foreground/90">Numbers that reflect our commitment to excellence</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {achievements.map((achievement, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-primary-foreground mb-2">{achievement.number}</div>
                <div className="text-primary-foreground/90 text-lg">{achievement.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}

<section className="py-16 bg-card">
  <div className="container mx-auto px-4 sm:px-6 lg:px-8">
    <div className="max-w-3xl mx-auto text-center">
      <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
        Ready to Work with Us?
      </h2>
      <p className="text-xl text-muted-foreground mb-8">
        Join the growing list of satisfied clients who have transformed their businesses with GlobelSoft
      </p>
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        
        <Link href="/contact#inquiry-form" scroll={false}>
          <Button size="lg" className="text-lg px-8">
            Start Your Project
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </Link>
        
        <Link href="/portfolio#viewProject">
          <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
            View Our Work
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
