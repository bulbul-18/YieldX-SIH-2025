"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import AgriWorkflowTimeline from "@/components/AgriWorkflowTimeline";
import AgriWorkflowTimeline1 from "@/components/AgriWorkflowTimeline1";
import {
  TrendingUp,
  CloudSun,
  Bug,
  ShieldCheck,
  Tractor,
  Droplets,
  Wheat,
  Wind,
  Leaf,
  Bot,
  DollarSign,
  Sprout,
  Quote,
  Twitter,
  Linkedin,
  Facebook,
  RefreshCw,
} from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { LampContainer } from "@/components/ui/lamp";
import { motion } from "motion/react";

export default function LandingPage() {
  const { t } = useLanguage();

  const howItWorksSteps = [
    {
      step: "01",
      title: t.landing.howItWorks.step1Title,
      description: t.landing.howItWorks.step1Description,
      icon: <Tractor className="h-10 w-10 text-primary" />,
    },
    {
      step: "02",
      title: t.landing.howItWorks.step2Title,
      description: t.landing.howItWorks.step2Description,
      icon: <Bot className="h-10 w-10 text-primary" />,
    },
    {
      step: "03",
      title: t.landing.howItWorks.step3Title,
      description: t.landing.howItWorks.step3Description,
      icon: <DollarSign className="h-10 w-10 text-primary" />,
    },
  ];

  const whyPoints = [
    {
      icon: <Wind className="h-8 w-8 text-white" />,
      title: t.landing.why.challenge1Title,
      description: t.landing.why.challenge1Description,
    },
    {
      icon: <DollarSign className="h-8 w-8 text-white" />,
      title: t.landing.why.challenge2Title,
      description: t.landing.why.challenge2Description,
    },
    {
      icon: <Bug className="h-8 w-8 text-white" />,
      title: t.landing.why.challenge3Title,
      description: t.landing.why.challenge3Description,
    },
    {
      icon: <Sprout className="h-8 w-8 text-white" />,
      title: t.landing.why.challenge4Title,
      description: t.landing.why.challenge4Description,
    },
  ];

  const benefits = [
    {
      icon: <TrendingUp className="h-10 w-10 text-white" />,
      title: t.landing.benefits.benefit1Title,
      description: t.landing.benefits.benefit1Description,
    },
    {
      icon: <Droplets className="h-10 w-10 text-white" />,
      title: t.landing.benefits.benefit2Title,
      description: t.landing.benefits.benefit2Description,
    },
    {
      icon: <DollarSign className="h-10 w-10 text-white" />,
      title: t.landing.benefits.benefit3Title,
      description: t.landing.benefits.benefit3Description,
    },
    {
      icon: <Leaf className="h-10 w-10 text-white" />,
      title: t.landing.benefits.benefit4Title,
      description: t.landing.benefits.benefit4Description,
    },
  ];

  const mockNews = [
    { headline: t.landing.news.headline1, source: "Krishi Jagran", link: "#" },
    { headline: t.landing.news.headline2, source: "Times of India", link: "#" },
    { headline: t.landing.news.headline3, source: "AgriTech Today", link: "#" },
    { headline: t.landing.news.headline4, source: "Reuters", link: "#" },
  ];

  const testimonials = [
    {
      quote: t.landing.testimonials.quote1,
      name: "Rajesh Kumar",
      location: "Punjab, India",
    },
    {
      quote: t.landing.testimonials.quote2,
      name: "Sunita Devi",
      location: "Haryana, India",
    },
  ];

  return (
    <div className="flex min-h-screen w-full flex-col">
      <main className="flex flex-1 flex-col">
        <section className="relative flex h-screen flex-col items-center justify-center overflow-hidden text-center">
          <div className="absolute inset-0 bg-gradient-to-t from-green-900/50 via-yellow-900/20 to-transparent opacity-70" />
          <div className="absolute inset-0 bg-black/40" />
          <section className="relative flex h-screen flex-col items-center justify-start pt-0 text-center">
            <div className="relative z-10 flex flex-col items-center justify-center p-0 w-screen left-1/2 right-1/2 -translate-x-1/2">
              <LampContainer className="mt-14">
                <motion.h1
                  initial={{ opacity: 0.5, y: 100 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8, ease: "easeInOut" }}
                  className="whitespace-pre-line mt-0 bg-gradient-to-br from-white to-black-500 py-9 bg-clip-text text-4xl font-bold tracking-tight text-transparent md:text-6xl lg:text-7xl"
                >
                  {t.landing.title}
                </motion.h1>

                <motion.p
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8, ease: "easeInOut" }}
                  className="mt-4 text-lg text-gray-200 md:text-xl text-center "
                >
                  {t.landing.tagline}
                </motion.p>

                <div className="flex flex-col items-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.7, duration: 0.6, ease: "easeInOut" }}
                    className="mt-8 space-y-1"
                  >
                    <Link href="/input" passHref>
                      <Button
                        size="lg"
                        className="backdrop-blur-lg bg-white/20 border border-white/30 shadow-lg hover:scale-105 transition-transform duration-300 text-white"
                      >
                        <span className="mr-2">🌱</span> {t.landing.cta}
                      </Button>
                     
                    </Link>
                  </motion.div>
                </div>
                
              </LampContainer>
            </div>
          </section>
        </section>
 


        <section
          id="features"
          className="w-full py-12 md:py-24 lg:py-32 bg-background text-foreground"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <div className="inline-block rounded-lg bg-muted px-3 py-1 text-sm">
                  {t.landing.features.title}
                </div>
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  {t.landing.features.headline}
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  {t.landing.features.subheadline}
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-center gap-6 py-12 lg:grid-cols-4 lg:gap-12">
              <div className="group relative overflow-hidden rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10 shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-primary/20 hover:border-primary/50 p-6 flex flex-col items-center text-center">
                <Sprout className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-bold">
                  {t.landing.features.feature1Title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {t.landing.features.feature1Description}
                </p>
              </div>
              <div className="group relative overflow-hidden rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10 shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-primary/20 hover:border-primary/50 p-6 flex flex-col items-center text-center">
                <CloudSun className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-bold">
                  {t.landing.features.feature2Title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {t.landing.features.feature2Description}
                </p>
              </div>
              <div className="group relative overflow-hidden rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10 shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-primary/20 hover:border-primary/50 p-6 flex flex-col items-center text-center">
                <Bug className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-bold">
                  {t.landing.features.feature3Title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {t.landing.features.feature3Description}
                </p>
              </div>
              <div className="group relative overflow-hidden rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10 shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-primary/20 hover:border-primary/50 p-6 flex flex-col items-center text-center">
                <ShieldCheck className="h-10 w-10 text-primary mb-4" />
                <h3 className="text-xl font-bold">
                  {t.landing.features.feature4Title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {t.landing.features.feature4Description}
                </p>
              </div>
            </div>
          </div>
        </section>
      


        <section
          id="how-it-works"
          className="w-full py-12 md:py-24 lg:py-32 bg-secondary/10 text-foreground"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  {t.landing.howItWorks.title}
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  {t.landing.howItWorks.description}
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl items-start gap-10 py-12 lg:grid-cols-3 lg:gap-12">
              {howItWorksSteps.map((step) => (
                <div
                  key={step.step}
                  className="relative flex flex-col items-center justify-start text-center"
                >
                  <div
                    className="absolute -top-8 left-1/2 -translate-x-1/2 text-8xl font-bold text-primary/10"
                    style={{ zIndex: -1 }}
                  >
                    {step.step}
                  </div>
                  <div className="mb-4 rounded-full bg-primary/10 p-4 border-2 border-primary/30">
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Agri Workflow Timeline */}
      <AgriWorkflowTimeline />
         

        <section
          id="why-farmers-need-this"
          className="w-full py-12 md:py-24 lg:py-32 bg-background text-foreground"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <div className="space-y-2">
                <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                  {t.landing.why.title}
                </h2>
                <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                  {t.landing.why.description}
                </p>
              </div>
            </div>
            <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-4">
              {whyPoints.map((point, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center p-4"
                >
                  <div className="mb-4">{point.icon}</div>
                  <h3 className="text-xl font-bold text-white">
                    {point.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-2">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="benefits"
          className="w-full py-12 md:py-24 lg:py-32 bg-secondary/10 text-foreground"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                {t.landing.benefits.title}
              </h2>
            </div>
            <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit, index) => (
                <div
                  key={index}
                  className="group relative overflow-hidden rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10 shadow-xl transition-all duration-300 hover:scale-105 hover:shadow-primary/20 hover:border-primary/50"
                >
                  <div className="flex flex-col items-center text-center p-8">
                    {benefit.icon}
                    <h3 className="text-xl font-bold text-white mt-4">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-muted-foreground mt-2">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="news"
          className="w-full py-12 md:py-24 lg:py-32 bg-background text-foreground"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl flex items-center gap-3">
                {t.landing.news.title}
              </h2>
              <Button variant="outline" size="icon">
                <RefreshCw className="h-4 w-4" />
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {mockNews.map((item, index) => (
                <a
                  key={index}
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block group p-4 rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10 shadow-lg transition-all duration-300 hover:scale-105 hover:bg-white/10"
                >
                  <h4 className="font-semibold text-white group-hover:text-primary transition-colors">
                    {item.headline}
                  </h4>
                  <p className="text-xs text-muted-foreground mt-2">
                    {item.source}
                  </p>
                </a>
              ))}
            </div>
            <p className="text-xs text-center mt-4 text-muted-foreground">
              {t.landing.news.mockDisclaimer}
            </p>
          </div>
        </section>

        <section
          id="testimonials"
          className="w-full py-12 md:py-24 lg:py-32 bg-secondary/10 text-foreground"
        >
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center justify-center space-y-4 text-center">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">
                {t.landing.testimonials.title}
              </h2>
            </div>
            <div className="mx-auto grid max-w-4xl grid-cols-1 gap-12 py-12 md:grid-cols-2">
              {testimonials.map((testimonial, index) => (
                <div
                  key={index}
                  className="flex flex-col items-center text-center"
                >
                  <div className="relative rounded-2xl p-6 backdrop-blur-lg bg-white/10 border border-white/10 shadow-xl">
                    <Quote className="absolute -top-4 -left-4 h-12 w-12 text-primary/30" />
                    <p className="text-white relative z-10">
                      "{testimonial.quote}"
                    </p>
                  </div>
                  <div className="mt-4">
                    <p className="font-bold">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {testimonial.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          id="cta"
          className="w-full py-16 md:py-28 text-center bg-gradient-to-r from-primary/20 via-background to-background"
        >
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl font-bold tracking-tighter text-white sm:text-4xl">
              {t.landing.finalCta.title}
            </h2>
            <div className="mt-8">
              <Link href="/input" passHref>
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground shadow-lg hover:scale-105 transition-transform duration-300"
                >
                  <span className="mr-2">🌱</span> {t.landing.finalCta.button}
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </main>




      <footer className="w-full bg-gradient-to-t from-black via-secondary/70 to-secondary/50 text-white py-12">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 px-4 md:px-6 text-center md:text-left">
          <div>
            <h3 className="text-2xl font-bold">{t.footer.title}</h3>
            <p className="text-sm text-muted-foreground mt-2">
              {t.footer.tagline}
            </p>
          </div>
          <div>
            <h4 className="font-semibold">{t.footer.linksTitle}</h4>
            <ul className="mt-2 space-y-1">
              <li>
                <Link
                  href="/"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  {t.footer.linkHome}
                </Link>
              </li>
              <li>
                <Link
                  href="/dashboard"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  {t.footer.linkDashboard}
                </Link>
              </li>
              <li>
                <Link
                  href="/input"
                  className="text-sm text-muted-foreground hover:text-primary"
                >
                  {t.footer.linkInput}
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold">{t.footer.connectTitle}</h4>
            <p className="text-sm text-muted-foreground mt-2">
              {t.footer.email}
            </p>
            <div className="flex justify-center md:justify-start gap-4 mt-4">
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary">
                <Facebook className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
        <div className="container mx-auto mt-8 pt-4 border-t border-white/10 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {t.footer.copyright}
        </div>
      </footer>
    </div>
  );
}