"use client"

import { ThemeProvider } from "@/providers/ThemeProvider";
import NavbarStyleMinimal from '@/components/navbar/NavbarStyleMinimal';
import HeroBillboard from '@/components/sections/hero/HeroBillboard';
import TextAbout from '@/components/sections/about/TextAbout';
import FeatureCardTwo from '@/components/sections/feature/FeatureCardTwo';
import ProductCardOne from '@/components/sections/product/ProductCardOne';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import ContactSplit from '@/components/sections/contact/ContactSplit';
import FooterBase from '@/components/sections/footer/FooterBase';
import { Award, Sparkles, Flower2, ChefHat, Dumbbell, Building2, Key, Star, Phone } from "lucide-react";

export default function Home() {
  return (
    <ThemeProvider
      defaultButtonVariant="shift-hover"
      defaultTextAnimation="entrance-slide"
      borderRadius="rounded"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleMinimal
          brandName="Grand Vista Hotel"
          button={{
            text: "Book Now",
            href: "contact"
          }}
        />
      </div>
      
      <div id="hero" data-section="hero">
        <HeroBillboard
          title="Experience Luxury Redefined"
          description="Welcome to Grand Vista Hotel, where exceptional service meets unparalleled comfort in the heart of the city"
          tag="5-Star Experience"
          tagIcon={Award}
          buttons={[
            {
              text: "Reserve Your Stay",
              href: "contact"
            },
            {
              text: "Explore Amenities",
              href: "feature"
            }
          ]}
          imageSrc="https://images.pexels.com/photos/189295/pexels-photo-189295.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Luxury hotel lobby with elegant interior design"
        />
      </div>
      
      <div id="about" data-section="about">
        <TextAbout
          title="Where timeless elegance meets modern sophistication, creating unforgettable experiences for discerning travelers since 1952"
          buttons={[
            {
              text: "Our Story",
              href: "about"
            },
            {
              text: "Contact Concierge",
              href: "contact"
            }
          ]}
        />
      </div>
      
      <div id="feature" data-section="feature">
        <FeatureCardTwo
          title="World-Class Amenities"
          description="Indulge in our exceptional facilities designed for the ultimate guest experience"
          tag="Luxury Services"
          tagIcon={Sparkles}
          features={[
            {
              title: "Rejuvenating Spa",
              description: "Unwind in our full-service spa featuring therapeutic treatments and wellness experiences",
              icon: Flower2
            },
            {
              title: "Fine Dining",
              description: "Savor exquisite cuisine crafted by world-renowned chefs in our signature restaurants",
              icon: ChefHat
            },
            {
              title: "Fitness Center",
              description: "State-of-the-art fitness facility with personal training and wellness programs",
              icon: Dumbbell
            },
            {
              title: "Business Center",
              description: "Fully equipped business facilities and meeting rooms for corporate travelers",
              icon: Building2
            }
          ]}
        />
      </div>
      
      <div id="product" data-section="product">
        <ProductCardOne
          title="Luxury Accommodations"
          description="Choose from our carefully curated collection of rooms and suites"
          tag="Premium Rooms"
          tagIcon={Key}
          products={[
            {
              id: "deluxe-room",
              name: "Deluxe King Room",
              price: "From $299/night",
              imageSrc: "https://images.pexels.com/photos/189333/pexels-photo-189333.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Deluxe king room with city view"
            },
            {
              id: "executive-suite",
              name: "Executive Suite",
              price: "From $599/night",
              imageSrc: "https://images.pexels.com/photos/14917460/pexels-photo-14917460.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Executive suite with separate living area"
            },
            {
              id: "presidential-suite",
              name: "Presidential Suite",
              price: "From $1,299/night",
              imageSrc: "https://images.pexels.com/photos/271639/pexels-photo-271639.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Presidential suite with panoramic city views"
            }
          ]}
        />
      </div>
      
      <div id="testimonial" data-section="testimonial">
        <TestimonialCardTwo
          title="What Our Guests Say"
          description="Experience the exceptional service through our guests' eyes"
          tag="5-Star Reviews"
          tagIcon={Star}
          testimonials={[
            {
              id: "1",
              name: "Sarah Johnson",
              role: "CEO, TechCorp",
              testimonial: "The attention to detail and exceptional service at Grand Vista exceeded all expectations. Every moment was perfectly orchestrated.",
              imageSrc: "https://images.pexels.com/photos/789822/pexels-photo-789822.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of Sarah Johnson"
            },
            {
              id: "2",
              name: "Michael Chen",
              role: "Investment Director",
              testimonial: "From the moment we arrived, the staff anticipated our every need. The presidential suite was absolutely magnificent.",
              imageSrc: "https://images.pexels.com/photos/12885861/pexels-photo-12885861.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of Michael Chen"
            },
            {
              id: "3",
              name: "Emma & James Wilson",
              role: "Celebrating Anniversary",
              testimonial: "Our anniversary celebration was made unforgettable by the thoughtful touches and world-class amenities.",
              imageSrc: "https://images.pexels.com/photos/34415337/pexels-photo-34415337.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of Emma and James Wilson"
            },
            {
              id: "4",
              name: "Lisa Rodriguez",
              role: "International Consultant",
              testimonial: "The business center and concierge services made my stay both productive and relaxing. Truly exceptional hospitality.",
              imageSrc: "https://images.pexels.com/photos/789822/pexels-photo-789822.jpeg?auto=compress&cs=tinysrgb&h=650&w=940",
              imageAlt: "Portrait of Lisa Rodriguez"
            }
          ]}
        />
      </div>
      
      <div id="contact" data-section="contact">
        <ContactSplit
          tag="Reservations"
          tagIcon={Phone}
          title="Ready for Your Grand Vista Experience?"
          description="Contact our reservations team to plan your perfect stay. We're here to create an unforgettable experience tailored just for you."
          imageSrc="https://images.pexels.com/photos/3215519/pexels-photo-3215519.jpeg?auto=compress&cs=tinysrgb&h=650&w=940"
          imageAlt="Hotel reception desk with professional staff"
          inputPlaceholder="Enter your email for reservations"
          buttonText="Book Now"
          termsText="By submitting, you agree to our privacy policy and reservation terms."
        />
      </div>
      
      <div id="footer" data-section="footer">
        <FooterBase
          columns={[
            {
              title: "Hotel",
              items: [
                {
                  label: "Rooms & Suites",
                  href: "product"
                },
                {
                  label: "Amenities",
                  href: "feature"
                },
                {
                  label: "Dining",
                  href: "dining"
                },
                {
                  label: "Spa & Wellness",
                  href: "spa"
                }
              ]
            },
            {
              title: "Services",
              items: [
                {
                  label: "Concierge",
                  href: "concierge"
                },
                {
                  label: "Business Center",
                  href: "business"
                },
                {
                  label: "Event Planning",
                  href: "events"
                },
                {
                  label: "Transportation",
                  href: "transport"
                }
              ]
            },
            {
              title: "Contact",
              items: [
                {
                  label: "Reservations",
                  href: "contact"
                },
                {
                  label: "Guest Services",
                  href: "services"
                },
                {
                  label: "Location",
                  href: "location"
                },
                {
                  label: "Contact Us",
                  href: "contact"
                }
              ]
            }
          ]}
          copyrightText="© 2025 Grand Vista Hotel"
        />
      </div>
    </ThemeProvider>
  );
}