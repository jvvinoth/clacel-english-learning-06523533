"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { siteContent } from "@/lib/siteContent";
import { 
  CheckCircle2, 
  Search, 
  Users, 
  Rocket, 
  Star,
  Mail,
  Phone,
  MapPin,
  Clock,
  TrendingUp,
  Award,
  Target
} from "lucide-react";

export default function Home() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-slate-50">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-600 via-blue-700 to-blue-800 text-white">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDE2YzAgMi4yMS0xLjc5IDQtNCA0cy00LTEuNzktNC00IDEuNzktNCA0LTQgNCAxLjc5IDQgNHoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-40"></div>
        
        <div className="container relative mx-auto px-4 py-16 md:py-24 lg:py-32">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
            <div className="space-y-6 text-center lg:text-left">
              <Badge className="bg-orange-500 hover:bg-orange-600 text-white border-0 text-sm px-4 py-1">
                {siteContent.businessName}
              </Badge>
              <h1 className="text-4xl font-bold tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                {siteContent.hero.headline}
              </h1>
              <p className="text-lg sm:text-xl text-blue-100 max-w-2xl mx-auto lg:mx-0">
                {siteContent.hero.subheadline}
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button 
                  size="lg" 
                  className="bg-orange-500 hover:bg-orange-600 text-white text-lg px-8 py-6"
                  onClick={() => scrollToSection("enroll")}
                >
                  {siteContent.hero.ctaText}
                </Button>
                <Button 
                  size="lg" 
                  variant="outline" 
                  className="bg-white/10 border-white/30 text-white hover:bg-white/20 text-lg px-8 py-6"
                  onClick={() => scrollToSection("courses")}
                >
                  {siteContent.hero.ctaSecondary}
                </Button>
              </div>
            </div>
            <div className="relative h-[300px] sm:h-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src={siteContent.hero.image}
                alt={siteContent.hero.imageAlt}
                fill
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900">
              {siteContent.courses.sectionTitle}
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              {siteContent.courses.sectionSubtitle}
            </p>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {siteContent.courses.items.map((course) => (
              <Card key={course.id} className="flex flex-col overflow-hidden hover:shadow-xl transition-shadow border-2 hover:border-blue-200">
                <div className="relative h-48 w-full">
                  <Image
                    src={course.image}
                    alt={course.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardHeader>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <CardTitle className="text-2xl text-slate-900">{course.title}</CardTitle>
                    <Badge className="bg-blue-100 text-blue-700 hover:bg-blue-200 border-0 shrink-0">
                      {course.level}
                    </Badge>
                  </div>
                  <CardDescription className="text-slate-600 text-base">
                    {course.description}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow space-y-4">
                  <div className="flex items-center gap-4 text-sm text-slate-600">
                    <div className="flex items-center gap-1">
                      <Clock className="h-4 w-4" />
                      <span>{course.duration}</span>
                    </div>
                  </div>
                  <ul className="space-y-2">
                    {course.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-700">
                        <CheckCircle2 className="h-5 w-5 text-green-600 shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="flex items-center justify-between border-t bg-slate-50 py-4">
                  <span className="text-2xl font-bold text-blue-700">{course.price}</span>
                  <Button className="bg-blue-600 hover:bg-blue-700" onClick={() => scrollToSection("enroll")}>
                    Enroll Now
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 md:py-24 bg-gradient-to-br from-orange-50 to-blue-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900">
              {siteContent.howItWorks.sectionTitle}
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              {siteContent.howItWorks.sectionSubtitle}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3 max-w-5xl mx-auto">
            {siteContent.howItWorks.steps.map((step, index) => {
              const icons = {
                search: Search,
                users: Users,
                rocket: Rocket
              };
              const Icon = icons[step.icon as keyof typeof icons];
              
              return (
                <div key={step.step} className="relative">
                  <Card className="text-center h-full border-2 hover:border-orange-200 hover:shadow-lg transition-all">
                    <CardHeader>
                      <div className="mx-auto mb-4 relative">
                        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center mx-auto">
                          <Icon className="h-10 w-10 text-white" />
                        </div>
                        <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold">
                          {step.step}
                        </div>
                      </div>
                      <CardTitle className="text-2xl text-slate-900">{step.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-slate-600">{step.description}</p>
                    </CardContent>
                  </Card>
                  {index < siteContent.howItWorks.steps.length - 1 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gradient-to-r from-orange-300 to-blue-300 z-10"></div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Instructors Section */}
      <section id="instructors" className="py-16 md:py-24">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900">
              {siteContent.instructors.sectionTitle}
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              {siteContent.instructors.sectionSubtitle}
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
            {siteContent.instructors.team.map((instructor) => (
              <Card key={instructor.name} className="text-center hover:shadow-xl transition-shadow border-2 hover:border-blue-200">
                <CardHeader>
                  <div className="mx-auto mb-4">
                    <Avatar className="w-32 h-32 border-4 border-blue-100">
                      <AvatarImage src={instructor.image} alt={instructor.name} />
                      <AvatarFallback>{instructor.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                  </div>
                  <CardTitle className="text-2xl text-slate-900">{instructor.name}</CardTitle>
                  <CardDescription className="text-blue-700 font-semibold text-base">
                    {instructor.role}
                  </CardDescription>
                  <p className="text-sm text-slate-500 mt-1">
                    {instructor.credentials}
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-slate-600">{instructor.bio}</p>
                  <div className="flex flex-wrap gap-2 justify-center">
                    {instructor.specialties.map((specialty) => (
                      <Badge key={specialty} variant="secondary" className="bg-orange-100 text-orange-700 hover:bg-orange-200">
                        {specialty}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Outcomes/Stats Section */}
      <section id="outcomes" className="py-16 md:py-24 bg-gradient-to-br from-blue-600 to-blue-800 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              {siteContent.outcomes.sectionTitle}
            </h2>
            <p className="text-lg text-blue-100 max-w-3xl mx-auto">
              {siteContent.outcomes.sectionSubtitle}
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 mb-16">
            {siteContent.outcomes.stats.map((stat, index) => {
              const icons = [Award, TrendingUp, Star, Target];
              const Icon = icons[index];
              
              return (
                <Card key={stat.label} className="bg-white/10 backdrop-blur border-white/20 text-center hover:bg-white/20 transition-all">
                  <CardHeader>
                    <Icon className="h-12 w-12 text-orange-400 mx-auto mb-2" />
                    <CardTitle className="text-4xl md:text-5xl font-bold text-white mb-2">
                      {stat.value}
                    </CardTitle>
                    <CardDescription className="text-blue-100 font-semibold text-lg">
                      {stat.label}
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-blue-200">{stat.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          <div className="max-w-5xl mx-auto">
            <h3 className="text-2xl md:text-3xl font-bold text-center mb-8">What Our Students Say</h3>
            <div className="grid gap-6 md:grid-cols-2">
              {siteContent.outcomes.testimonials.map((testimonial, index) => (
                <Card key={index} className="bg-white/10 backdrop-blur border-white/20">
                  <CardHeader>
                    <div className="flex gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 fill-orange-400 text-orange-400" />
                      ))}
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-blue-50 italic text-lg">&ldquo;{testimonial.quote}&rdquo;</p>
                    <div>
                      <p className="font-semibold text-white">{testimonial.author}</p>
                      <p className="text-sm text-blue-200">{testimonial.role}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Enroll CTA Section */}
      <section id="enroll" className="py-16 md:py-24 bg-gradient-to-br from-orange-500 to-orange-600 text-white">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold">
              {siteContent.enrollCTA.title}
            </h2>
            <p className="text-lg md:text-xl text-orange-100">
              {siteContent.enrollCTA.subtitle}
            </p>
            
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 my-8">
              {siteContent.enrollCTA.benefits.map((benefit) => (
                <div key={benefit} className="flex items-center gap-2 justify-center bg-white/10 rounded-lg p-3">
                  <CheckCircle2 className="h-5 w-5 text-white shrink-0" />
                  <span className="text-sm font-medium">{benefit}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button 
                size="lg" 
                className="bg-white text-orange-600 hover:bg-orange-50 text-lg px-8 py-6"
                onClick={() => scrollToSection("contact")}
              >
                {siteContent.enrollCTA.ctaText}
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                className="border-white text-white hover:bg-white/20 text-lg px-8 py-6"
                onClick={() => scrollToSection("contact")}
              >
                {siteContent.enrollCTA.ctaSecondary}
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 md:py-24 bg-slate-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 space-y-4">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900">
              {siteContent.contact.sectionTitle}
            </h2>
            <p className="text-lg text-slate-600 max-w-3xl mx-auto">
              {siteContent.contact.sectionSubtitle}
            </p>
          </div>

          <div className="max-w-5xl mx-auto grid gap-8 lg:grid-cols-2">
            <Card className="border-2">
              <CardHeader>
                <CardTitle className="text-2xl">Send Us a Message</CardTitle>
                <CardDescription>Fill out the form below and we&apos;ll get back to you within 24 hours</CardDescription>
              </CardHeader>
              <CardContent>
                <form 
                  action={`mailto:${siteContent.contact.email}`} 
                  method="POST" 
                  encType="text/plain"
                  className="space-y-4"
                >
                  <div className="space-y-2">
                    <Label htmlFor="name">{siteContent.contact.formLabels.name}</Label>
                    <Input 
                      id="name" 
                      name="name" 
                      placeholder="Your full name" 
                      required 
                      className="border-slate-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">{siteContent.contact.formLabels.email}</Label>
                    <Input 
                      id="email" 
                      name="email" 
                      type="email" 
                      placeholder="your.email@example.com" 
                      required 
                      className="border-slate-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">{siteContent.contact.formLabels.phone}</Label>
                    <Input 
                      id="phone" 
                      name="phone" 
                      type="tel" 
                      placeholder="+81 90-1234-5678" 
                      className="border-slate-300"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="message">{siteContent.contact.formLabels.message}</Label>
                    <Textarea 
                      id="message" 
                      name="message" 
                      placeholder="Tell us about your English learning goals..." 
                      rows={5} 
                      required 
                      className="border-slate-300"
                    />
                  </div>
                  <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-6">
                    {siteContent.contact.formLabels.submit}
                  </Button>
                </form>
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="border-2">
                <CardHeader>
                  <CardTitle className="text-2xl">Contact Information</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                      <Mail className="h-6 w-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">Email</p>
                      <a href={`mailto:${siteContent.contact.email}`} className="text-blue-600 hover:underline">
                        {siteContent.contact.email}
                      </a>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center shrink-0">
                      <Phone className="h-6 w-6 text-orange-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">Phone</p>
                      <a href={`tel:${siteContent.contact.phone}`} className="text-blue-600 hover:underline">
                        {siteContent.contact.phone}
                      </a>
                    </div>
                  </div>
                  <Separator />
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                      <MapPin className="h-6 w-6 text-green-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900">Location</p>
                      <p className="text-slate-600">{siteContent.contact.location}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-2 bg-gradient-to-br from-blue-50 to-orange-50">
                <CardHeader>
                  <CardTitle className="text-xl">Office Hours</CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-slate-700">
                  <div className="flex justify-between">
                    <span className="font-medium">Monday - Friday</span>
                    <span>9:00 AM - 9:00 PM JST</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Saturday</span>
                    <span>10:00 AM - 6:00 PM JST</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Sunday</span>
                    <span>Closed</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 mb-8">
            <div className="space-y-4">
              <h3 className="text-white font-bold text-xl">{siteContent.businessName}</h3>
              <p className="text-sm">{siteContent.footer.description}</p>
              <div className="flex items-start gap-2">
                <MapPin className="h-5 w-5 text-orange-400 shrink-0 mt-0.5" />
                <p className="text-sm">{siteContent.footer.location}</p>
              </div>
            </div>

            <div className="space-y-4">
              <h4 className="text-white font-semibold">Quick Links</h4>
              <ul className="space-y-2">
                {siteContent.footer.quickLinks.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href} 
                      className="text-sm hover:text-orange-400 transition-colors"
                      onClick={(e) => {
                        if (link.href.startsWith('#')) {
                          e.preventDefault();
                          scrollToSection(link.href.substring(1));
                        }
                      }}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-white font-semibold">Legal</h4>
              <ul className="space-y-2">
                {siteContent.footer.legal.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-sm hover:text-orange-400 transition-colors">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-4">
              <h4 className="text-white font-semibold">Contact</h4>
              <div className="space-y-2">
                <a 
                  href={`mailto:${siteContent.contact.email}`} 
                  className="flex items-center gap-2 text-sm hover:text-orange-400 transition-colors"
                >
                  <Mail className="h-4 w-4" />
                  {siteContent.contact.email}
                </a>
                <a 
                  href={`tel:${siteContent.contact.phone}`} 
                  className="flex items-center gap-2 text-sm hover:text-orange-400 transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  {siteContent.contact.phone}
                </a>
              </div>
            </div>
          </div>

          <Separator className="bg-slate-700 mb-8" />
          
          <div className="text-center text-sm">
            <p>{siteContent.footer.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
