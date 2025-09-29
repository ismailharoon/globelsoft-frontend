import Link from "next/link"
import { Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from "lucide-react"

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-lg">G</span>
              </div>
              <span className="text-xl font-bold text-foreground">GlobelSoft</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Innovating Ideas into Digital Solutions. Your trusted partner for web development, mobile apps, and custom
              software solutions.
            </p>
            <div className="flex space-x-4">
              <Link href="https://www.facebook.com/people/GlobelSoft/61581257950363/" className="text-muted-foreground hover:text-primary transition-colors">
                <Facebook className="h-5 w-5" />
              </Link>
              <Link href="https://www.instagram.com/globelsoft/" className="text-muted-foreground hover:text-primary transition-colors">
                <Instagram className="h-5 w-5" />
              </Link>
              <Link href="https://www.linkedin.com/company/globelsoft/" className="text-muted-foreground hover:text-primary transition-colors">
                <Linkedin className="h-5 w-5" />
              </Link>
            </div>
          </div>

<ul className="space-y-2">
  {["Home", "Services", "Portfolio", "About", "Contact"].map((item) => {
    const link =
      item === "Home"
        ? "/" // ✅ Home root par
        : `/${item.toLowerCase().replace(" ", "-")}`;

    return (
      <li key={item}>
        <Link
          href={link}
          className="text-muted-foreground hover:text-primary transition-colors text-sm"
        >
          {item}
        </Link>
      </li>
    );
  })}
</ul>


          {/* Services */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Services</h3>
            <ul className="space-y-2">
              {["Web Development", "Mobile Apps", "Custom Software", "UI/UX Design", "SEO & Marketing"].map(
                (service) => (
                  <li key={service}>
                    <Link
                      href="/services"
                      className="text-muted-foreground hover:text-primary transition-colors text-sm"
                    >
                      {service}
                    </Link>
                  </li>
                ),
              )}
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">Contact Info</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground text-sm">Office no. 16, Sadaf Arcade, DHA phase 1, Karachi, Pakistan</span>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground text-sm">+92 3703022821</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-primary" />
                <span className="text-muted-foreground text-sm">contact@globelsoft.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center">
          <p className="text-muted-foreground text-sm">
            © 2025 GlobelSoft. All rights reserved. | Innovating Ideas into Digital Solutions
          </p>
        </div>
      </div>
    </footer>
  )
}
