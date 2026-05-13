"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import AboutMetric from '@/components/sections/about/AboutMetric';
import ContactCTA from '@/components/sections/contact/ContactCTA';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardSeven from '@/components/sections/feature/FeatureCardSeven';
import FooterCard from '@/components/sections/footer/FooterCard';
import HeroLogoBillboard from '@/components/sections/hero/HeroLogoBillboard';
import MetricCardFourteen from '@/components/sections/metrics/MetricCardFourteen';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardOne from '@/components/sections/testimonial/TestimonialCardOne';
import { Award, Linkedin, ShieldCheck, TrendingUp, Twitter } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="expand-hover"
        defaultTextAnimation="reveal-blur"
        borderRadius="soft"
        contentWidth="mediumLarge"
        sizing="largeSmall"
        background="blurBottom"
        cardStyle="gradient-radial"
        primaryButtonStyle="gradient"
        secondaryButtonStyle="glass"
        headingFontWeight="extrabold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Services",
          id: "#services",
        },
        {
          name: "About",
          id: "#about",
        },
        {
          name: "Work",
          id: "#work",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="MIRANOVA"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroLogoBillboard
      background={{
        variant: "gradient-bars",
      }}
      logoText="MIRANOVA"
      description="Make Your Business Impossible To Ignore Online. Your next level starts with a powerful digital presence. Miranova helps established businesses attract premium clients, build unshakeable authority, and scale revenue through luxury web strategy and design."
      buttons={[
        {
          text: "Start Your Project",
          href: "#contact",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/man-using-tablet-work-while-his-female-colleagues-are-using-laptop_23-2149330956.jpg"
      mediaAnimation="blur-reveal"
    />
  </div>

  <div id="about" data-section="about">
      <AboutMetric
      useInvertedBackground={false}
      title="Digital Authority at Scale"
      metrics={[
        {
          icon: TrendingUp,
          label: "Client Revenue Growth",
          value: "240%",
        },
        {
          icon: Award,
          label: "Luxury Brands Elevated",
          value: "50+",
        },
        {
          icon: ShieldCheck,
          label: "Client Trust Score",
          value: "99%",
        },
      ]}
      metricsAnimation="slide-up"
    />
  </div>

  <div id="services" data-section="services">
      <FeatureCardSeven
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          title: "Luxury Web Design",
          description: "Command authority with bespoke web experiences tailored to your high-value audience.",
          imageSrc: "http://img.b2bpic.net/free-photo/develop-coding-web-design-coding-web-template_53876-132245.jpg",
        },
        {
          title: "Strategic Growth",
          description: "Leverage data-backed insights to scale revenue and build unshakeable authority.",
          imageSrc: "http://img.b2bpic.net/free-photo/female-manager-presenting-business-analytics-data_482257-124662.jpg",
        },
        {
          title: "Brand Elevation",
          description: "Transform your brand perception to attract premium clients and outpace your competitors.",
          imageSrc: "http://img.b2bpic.net/free-photo/crane-made-paper_1162-69.jpg",
        },
      ]}
      title="Our Expertise"
      description="We blend high-end design with data-driven strategy to command attention in competitive markets."
    />
  </div>

  <div id="capabilities" data-section="capabilities">
      <ProductCardOne
      animationType="scale-rotate"
      textboxLayout="default"
      gridVariant="bento-grid"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Audit Service",
          price: "Custom",
          imageSrc: "http://img.b2bpic.net/free-photo/3d-render-hand-hold-gold-credit-card-illustration_107791-16212.jpg",
        },
        {
          id: "p2",
          name: "UI/UX Design",
          price: "Custom",
          imageSrc: "http://img.b2bpic.net/free-photo/sleek-smartphone-reflective-gray-surface_9975-134387.jpg",
        },
        {
          id: "p3",
          name: "Growth Strategy",
          price: "Custom",
          imageSrc: "http://img.b2bpic.net/free-photo/chart-statistics-front-side-with-white-background_187299-39798.jpg",
        },
        {
          id: "p4",
          name: "Content Branding",
          price: "Custom",
          imageSrc: "http://img.b2bpic.net/free-photo/blank-stationery-set-corporate-identity-template_93675-130790.jpg",
        },
        {
          id: "p5",
          name: "Infrastructure",
          price: "Custom",
          imageSrc: "http://img.b2bpic.net/free-photo/file-folder-document-paper-ui-icon-sign-symbol-3d-rendering_56104-1927.jpg",
        },
        {
          id: "p6",
          name: "Brand Identity",
          price: "Custom",
          imageSrc: "http://img.b2bpic.net/free-photo/basketball-trophy_187299-46107.jpg",
        },
      ]}
      title="Core Offerings"
      description="Premium digital solutions designed for established leaders."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardFourteen
      useInvertedBackground={true}
      title="Performance at a Glance"
      tag="Measurable Impact"
      metrics={[
        {
          id: "m1",
          value: "150+",
          description: "Projects successfully delivered for enterprise clients.",
        },
        {
          id: "m2",
          value: "90%",
          description: "Client retention rate through strategic partnership.",
        },
        {
          id: "m3",
          value: "$500M+",
          description: "Generated revenue growth for partner brands.",
        },
      ]}
      metricsAnimation="blur-reveal"
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="asymmetric-60-wide-40-narrow"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          name: "Alexander Sterling",
          role: "CMO",
          company: "Sterling Group",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/charming-woman-looks-into-camera-smiles-caucasian-short-haired-lady-black-jacket-laughing-posing-isolated_197531-18517.jpg",
        },
        {
          id: "t2",
          name: "Elena Vance",
          role: "CEO",
          company: "Vance Enterprise",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/friendly-successful-business-lady-wearing-formal-suit-glasses-standing-with-arms-folded-smiling_74855-9932.jpg",
        },
        {
          id: "t3",
          name: "Julian Thorne",
          role: "Founder",
          company: "Thorne Capital",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-stylish-blond-bearded-male-dressed-suit-grey-background_613910-11862.jpg",
        },
        {
          id: "t4",
          name: "Sarah Kingsley",
          role: "Director",
          company: "Kingsley Partners",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/gorgeous-smiling-blonde-fashion-model-sits-white-suit-soft-armchair_8353-5476.jpg",
        },
        {
          id: "t5",
          name: "Marcus Reid",
          role: "CMO",
          company: "Reid Global",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/content-indian-ceo-standing-smiling-portrait-successful-pensive-bearded-businessman-glasses-posing-office-room-business-expression-management-concept_74855-11642.jpg",
        },
      ]}
      title="Client Success"
      description="Building unshakeable authority for industry leaders."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "Is Miranova for my company?",
          content: "We work exclusively with established businesses ready to command online authority.",
        },
        {
          id: "q2",
          title: "How is the partnership structured?",
          content: "We operate as a strategic partner, providing white-glove service through every design phase.",
        },
        {
          id: "q3",
          title: "What outcomes can I expect?",
          content: "Tangible revenue growth, elevated brand perception, and an unshakeable digital presence.",
        },
      ]}
      sideTitle="Questions? Let's talk."
      sideDescription="Get clear insights on how we elevate luxury brands."
      faqsAnimation="blur-reveal"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCTA
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Inquire Today"
      title="Start Your Project"
      description="Ready to command your market? Let's discuss your next level of growth."
      buttons={[
        {
          text: "Book Consultation",
          href: "#",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterCard
      logoText="MIRANOVA"
      copyrightText="© 2025 Miranova Digital Agency. All rights reserved."
      socialLinks={[
        {
          icon: Twitter,
          href: "#",
          ariaLabel: "Twitter",
        },
        {
          icon: Linkedin,
          href: "#",
          ariaLabel: "LinkedIn",
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
