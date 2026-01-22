import { motion, useScroll, useSpring } from 'framer-motion';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { Hero, About, Skills, Services, Projects, Contact } from '@/components/sections';

export default function Home() {
    const { scrollYProgress } = useScroll();
    const scaleX = useSpring(scrollYProgress, {
        stiffness: 100,
        damping: 30,
        restDelta: 0.001 // More precise for the bar
    });

    return (
        <div className="relative min-h-screen bg-[#030303]
         text-white selection:bg-primary/30 
         selection:text-primary">
            {/* 1. Global Progress Bar - Slightly thicker for modern feel */}
            <motion.div
                className="fixed top-0 left-0 right-0 
                 h-[3px] bg-gradient-to-r 
                from-primary to-accent z-[100] origin-left"
                style={{ scaleX }}
            />

            {/* 2. Global Ambient Lighting */}
            <div className="fixed inset-0 overflow-hidden pointer-events-none ">
                <div className="absolute top-[-10%] left-[-10%] w-[70%] h-[70%] rounded-full bg-primary/5 blur-[140px]" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-accent/5 blur-[140px]" />
            </div>

            <Navbar />

            <motion.main
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                className="relative z-10"
            >
                <div className="mb-20 md:mb-32">
                    <Hero />
                </div>

                <div className="flex flex-col">
                    <section id="about" className="py-20 md:py-32 lg:py-40">
                        <About />
                    </section>

                    <section id="skills" className="py-20 md:py-32 lg:py-40 bg-white/[0.01]">
                        <Skills />
                    </section>

                    <section id="services" className="py-20 md:py-32 lg:py-40">
                        <Services />
                    </section>

                    <section id="projects" className="py-20 md:py-32 lg:py-40 bg-white/[0.01]">
                        <Projects />
                    </section>

                    {/* CONTACT SECTION:
            Added 'pb-32 md:pb-48' to create a massive breathing gap 
            between the form and the footer. This makes the form feel 
            like its own "final destination."
        */}
                    <section id="contact" className="pt-20 md:pt-32 lg:pt-40 pb-32 md:pb-48 lg:pb-60">
                        <Contact />
                    </section>
                </div>
            </motion.main>

            <Footer />
        </div>
    );
}