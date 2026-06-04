"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardThree from '@/components/sections/feature/featureCardThree/FeatureCardThree';
import FooterBase from '@/components/sections/footer/FooterBase';
import HeroLogo from '@/components/sections/hero/HeroLogo';
import MetricCardThree from '@/components/sections/metrics/MetricCardThree';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import SocialProofOne from '@/components/sections/socialProof/SocialProofOne';
import SplitAbout from '@/components/sections/about/SplitAbout';
import TeamCardTwo from '@/components/sections/team/TeamCardTwo';
import TestimonialCardTwo from '@/components/sections/testimonial/TestimonialCardTwo';
import { Award, Sparkles, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="text-shift"
        defaultTextAnimation="background-highlight"
        borderRadius="rounded"
        contentWidth="compact"
        sizing="largeSizeMediumTitles"
        background="grid"
        cardStyle="gradient-bordered"
        primaryButtonStyle="flat"
        secondaryButtonStyle="radial-glow"
        headingFontWeight="bold"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "#home",
        },
        {
          name: "About Us",
          id: "#about",
        },
        {
          name: "Academics",
          id: "#academics",
        },
        {
          name: "Achievements",
          id: "#achievements",
        },
        {
          name: "Testimonials",
          id: "#testimonials",
        },
        {
          name: "Faculty",
          id: "#faculty",
        },
        {
          name: "FAQ",
          id: "#faq",
        },
        {
          name: "Contact",
          id: "#contact",
        },
      ]}
      brandName="Ali Public School"
    />
  </div>

  <div id="home" data-section="home">
      <HeroLogo
      logoText="Ali Public School"
      description="Nurturing young minds in Akola with holistic education and a vibrant learning environment. Empowering students for a brighter future."
      buttons={[
        {
          text: "Admissions Open",
          href: "#contact",
        },
        {
          text: "Learn More",
          href: "#about",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Eg1AiJSxjX7vVB2sEvTJvMylEA/uploaded-1780585284736-fnad385c.jpg"
      imageAlt="Ali Public School Building, Akola"
      showDimOverlay={true}
    />
  </div>

  <div id="about" data-section="about">
      <SplitAbout
      textboxLayout="default"
      useInvertedBackground={true}
      title="Welcome to Ali Public School, Akola"
      description="At Ali Public School, we believe in fostering an environment where every child can thrive academically, socially, and personally. Our mission is to provide quality education that empowers students to become responsible citizens and lifelong learners."
      bulletPoints={[
        {
          title: "Holistic Education",
          description: "We offer a comprehensive curriculum focusing on intellectual, emotional, and physical development.",
        },
        {
          title: "Experienced Faculty",
          description: "Our dedicated teachers are passionate about guiding students to achieve their full potential.",
        },
        {
          title: "Modern Facilities",
          description: "State-of-the-art classrooms, labs, and sports amenities support a dynamic learning experience.",
        },
      ]}
      imageSrc="https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Eg1AiJSxjX7vVB2sEvTJvMylEA/uploaded-1780585284737-p8wobher.jpg"
      imageAlt="Students walking in a school corridor"
      mediaAnimation="slide-up"
    />
  </div>

  <div id="academics" data-section="academics">
      <FeatureCardThree
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      features={[
        {
          title: "Innovative Curriculum",
          description: "Engaging subjects taught with modern pedagogical methods to ensure deep understanding.",
          imageSrc: "http://img.b2bpic.net/free-photo/school-workplace-classroom_23-2148204821.jpg",
          imageAlt: "Modern classroom",
        },
        {
          title: "State-of-the-Art Labs",
          description: "Hands-on learning experience in fully equipped science and computer laboratories.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-laboratory-test-tubes_23-2148891898.jpg",
          imageAlt: "Science laboratory",
        },
        {
          title: "Rich Library Resources",
          description: "A vast collection of books and digital resources to foster a love for reading and research.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-looking-girl-answering-standing-near-desk_259150-60249.jpg",
          imageAlt: "School library",
        },
      ]}
      title="Our Academic Excellence"
      description="Discover the core pillars of our educational approach designed to inspire curiosity and critical thinking."
    />
  </div>

  <div id="achievements" data-section="achievements">
      <MetricCardThree
      animationType="slide-up"
      textboxLayout="default"
      useInvertedBackground={true}
      metrics={[
        {
          id: "1",
          icon: Award,
          title: "Graduation Rate",
          value: "95%",
        },
        {
          id: "2",
          icon: Users,
          title: "Enrolled Students",
          value: "1200+",
        },
        {
          id: "3",
          icon: Sparkles,
          title: "Academic Awards",
          value: "50+",
        },
      ]}
      title="Our School in Numbers"
      description="Celebrating the milestones and achievements that define Ali Public School's commitment to excellence."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTwo
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "1",
          name: "Rohit Sharma",
          role: "Student, Grade 10",
          testimonial: "Ali Public School has been instrumental in shaping my future. The teachers are incredibly supportive, and the learning environment is truly inspiring.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-asian-girl-with-graphic-pencil-tablet-sits-park-bench-draws-scatches-does-her_1258-196175.jpg",
          imageAlt: "Rohit Sharma",
        },
        {
          id: "2",
          name: "Priya Patel",
          role: "Parent",
          testimonial: "We are so grateful for the dedication of the staff at Ali Public School. Our child has flourished both academically and personally since joining.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-smiling_93675-133804.jpg",
          imageAlt: "Priya Patel",
        },
        {
          id: "3",
          name: "Neha Singh",
          role: "Student, Grade 8",
          testimonial: "I love coming to school every day! The extracurricular activities are amazing, and I've made so many great friends here.",
          imageSrc: "http://img.b2bpic.net/free-photo/cheerful-girl-blackboard_23-2147659233.jpg",
          imageAlt: "Neha Singh",
        },
        {
          id: "4",
          name: "Amit Kumar",
          role: "Parent",
          testimonial: "The school's focus on holistic development is commendable. They truly care about each student's well-being and growth.",
          imageSrc: "http://img.b2bpic.net/free-photo/mother-spending-time-with-her-child_23-2149032184.jpg",
          imageAlt: "Amit Kumar",
        },
        {
          id: "5",
          name: "Arjun Rao",
          role: "Student, Grade 12",
          testimonial: "The challenging academics and strong support system prepared me well for higher education. I'm proud to be an alumnus.",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-indian-businessman-student-sitting-with-pen_1262-17490.jpg",
          imageAlt: "Arjun Rao",
        },
      ]}
      title="Hear From Our Community"
      description="Authentic feedback from our students and parents, reflecting their positive experiences at Ali Public School."
    />
  </div>

  <div id="faculty" data-section="faculty">
      <TeamCardTwo
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="four-items-2x2-equal-grid"
      useInvertedBackground={true}
      members={[
        {
          id: "1",
          name: "Mr. Ali Khan",
          role: "Principal",
          description: "With over 20 years of experience in education, Mr. Khan leads our school with vision and dedication.",
          imageSrc: "https://webuild-dev.s3.eu-north-1.amazonaws.com/users/user_3Eg1AiJSxjX7vVB2sEvTJvMylEA/uploaded-1780585284737-5sdg6eaw.jpg",
          imageAlt: "Mr. Ali Khan",
        },
        {
          id: "2",
          name: "Mrs. Kavita Sharma",
          role: "Head of Academics",
          description: "Mrs. Sharma ensures our curriculum is innovative and aligned with the highest educational standards.",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-indian-man-posing-studio_23-2150692793.jpg",
          imageAlt: "Mrs. Kavita Sharma",
        },
        {
          id: "3",
          name: "Mr. Rajesh Gupta",
          role: "Senior Science Teacher",
          description: "Mr. Gupta inspires students with his engaging science lessons and hands-on experiments.",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-teaching-classroom_23-2151696411.jpg",
          imageAlt: "Mr. Rajesh Gupta",
        },
        {
          id: "4",
          name: "Ms. Pooja Singh",
          role: "Sports Coordinator",
          description: "Ms. Singh promotes physical fitness and teamwork through various sports programs.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-stretching-hands-as-inviting-come-blue-gingham-pajama-shirt-looking-amiable-front-view_176474-44433.jpg",
          imageAlt: "Ms. Pooja Singh",
        },
      ]}
      title="Meet Our Dedicated Faculty"
      description="Our team of passionate and experienced educators is committed to providing the best learning experience for every student."
    />
  </div>

  <div id="social-proof" data-section="social-proof">
      <SocialProofOne
      textboxLayout="default"
      useInvertedBackground={false}
      names={[
        "Education Board",
        "Community Group",
        "Sports Academy",
        "Tech Partner",
        "Arts Program",
        "Alumni Network",
        "Local Foundation",
      ]}
      title="Our Valued Partnerships & Affiliations"
      description="Collaborating with leading organizations to enhance our educational offerings and student development."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "1",
          title: "What is the admission process?",
          content: "Our admission process involves an application form, an entrance test, and an interview with the school administration. Please visit our 'Admissions' page for detailed steps.",
        },
        {
          id: "2",
          title: "What extracurricular activities are offered?",
          content: "We offer a wide range of activities including sports (cricket, football, badminton), arts (music, drama, painting), and clubs (science, debate, literary).",
        },
        {
          id: "3",
          title: "What are the school timings?",
          content: "School typically runs from 8:00 AM to 2:30 PM, Monday to Friday. Specific timings for different grades and activities may vary.",
        },
        {
          id: "4",
          title: "Do you provide transportation?",
          content: "Yes, we offer bus transportation services covering various routes in Akola. Details on routes and fees are available at the school office.",
        },
        {
          id: "5",
          title: "What is the teacher-student ratio?",
          content: "We maintain a healthy teacher-student ratio to ensure personalized attention and effective learning for every child.",
        },
      ]}
      sideTitle="Frequently Asked Questions"
      sideDescription="Find quick answers to common questions about admissions, curriculum, and school policies."
      faqsAnimation="slide-up"
      textPosition="left"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "rotated-rays-static-grid",
      }}
      tag="Get in Touch"
      title="Contact Ali Public School"
      description="Have questions or want to learn more? Reach out to us through the form below or find our contact details."
      inputPlaceholder="Your Email Address"
      buttonText="Send Message"
      termsText="By submitting this form, you agree to receive communications from Ali Public School."
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBase
      columns={[
        {
          title: "Academics",
          items: [
            {
              label: "Curriculum",
              href: "#academics",
            },
            {
              label: "Admissions",
              href: "#contact",
            },
            {
              label: "Departments",
              href: "#academics",
            },
          ],
        },
        {
          title: "About Us",
          items: [
            {
              label: "Our Story",
              href: "#about",
            },
            {
              label: "Faculty",
              href: "#faculty",
            },
            {
              label: "Achievements",
              href: "#achievements",
            },
          ],
        },
        {
          title: "Connect",
          items: [
            {
              label: "Contact Us",
              href: "#contact",
            },
            {
              label: "FAQs",
              href: "#faq",
            },
            {
              label: "Location",
              href: "#contact",
            },
          ],
        },
      ]}
      logoText="Ali Public School"
      copyrightText="© 2024 Ali Public School. All rights reserved."
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
