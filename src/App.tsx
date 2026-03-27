/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, AnimatePresence } from "motion/react";
import { Calendar, MapPin, Clock, Heart, Info } from "lucide-react";
import { useState, useEffect, ReactNode } from "react";

export default function App() {
  const weddingDate = new Date("2026-04-26T11:00:00");
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  function calculateTimeLeft() {
    const difference = +weddingDate - +new Date();
    let timeLeft = {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
    };

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    }

    return timeLeft;
  }

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-deep-forest selection:bg-kasavu-gold/30 overflow-x-hidden relative">
      <div className="absolute inset-0 traditional-pattern pointer-events-none" />
      
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center px-4 overflow-hidden">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="z-10 text-center"
        >
          <span className="font-display italic text-xl text-kasavu-cream/80 mb-4 block tracking-[0.3em] uppercase">
            Save the Date
          </span>
          <h1 className="font-decorative text-7xl md:text-9xl mb-6 gold-gradient-text drop-shadow-sm">
            Anand <span className="font-script text-5xl md:text-7xl text-kasavu-cream/40 lowercase">&</span> Muktha
          </h1>
          <div className="flex items-center justify-center gap-4 mb-8">
            <div className="h-px w-12 bg-kasavu-gold/50" />
            <Heart className="text-temple-red fill-temple-red w-6 h-6 animate-pulse" />
            <div className="h-px w-12 bg-kasavu-gold/50" />
          </div>
          <p className="font-serif text-2xl md:text-3xl text-kasavu-cream/90 tracking-wide">
            April 26, 2026
          </p>
        </motion.div>

        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-30">
          <div className="absolute top-10 left-10 w-64 h-64 border-l-4 border-t-4 border-kasavu-gold rounded-tl-full" />
          <div className="absolute bottom-10 right-10 w-64 h-64 border-r-4 border-b-4 border-kasavu-gold rounded-br-full" />
        </div>
        
        {/* Background Image - Traditional Kerala Temple/Vibe */}
        <motion.div 
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ 
            opacity: 0.15, 
            scale: [1.1, 1.15, 1.1] 
          }}
          transition={{ 
            opacity: { duration: 2 },
            scale: { 
              duration: 20, 
              repeat: Infinity, 
              ease: "easeInOut" 
            }
          }}
          className="absolute inset-0 z-0 flex items-center justify-center"
        >
          <img 
            src="https://picsum.photos/seed/kerala-temple/1920/1080" 
            alt="Traditional Kerala Vibe" 
            className="w-full h-full object-cover grayscale"
            referrerPolicy="no-referrer"
          />
        </motion.div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-kasavu-gold"
        >
          <div className="w-6 h-10 border-2 border-kasavu-gold rounded-full flex justify-center p-1">
            <div className="w-1 h-2 bg-kasavu-gold rounded-full" />
          </div>
        </motion.div>
      </section>

      {/* Invitation Text */}
      <section className="py-24 px-4 max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
        >
          <h2 className="font-display italic text-4xl mb-8 text-kasavu-gold tracking-wide">With the blessings of Almighty and our Elders</h2>
          <p className="text-lg md:text-xl leading-relaxed text-kasavu-cream/90 font-serif max-w-2xl mx-auto mb-12">
            We cordially invite you to grace the auspicious occasion of the wedding ceremony of Anand and Muktha. 
            Your presence and blessings are the most precious gifts we could receive.
          </p>
          
          {/* Couple Illustration - Caricature */}
          <div className="relative w-72 h-72 md:w-96 md:h-96 mx-auto mb-16 group">
            {/* Background Glow */}
            <div className="absolute inset-0 bg-kasavu-gold/30 rounded-full blur-3xl opacity-60 animate-pulse" />
            
            {/* Image Container */}
            <div className="relative w-full h-full rounded-full border-8 border-kasavu-gold/30 shadow-[0_0_50px_rgba(212,175,55,0.3)] overflow-hidden bg-kasavu-cream/5 z-10 flex items-center justify-center">
              <img 
                src="input_file_0.png" 
                alt="Anand and Muktha" 
                className="w-full h-full object-contain transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Floating Heart */}
            <motion.div 
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              className="absolute -bottom-4 -right-4 bg-kasavu-cream p-4 rounded-full shadow-xl z-20"
            >
              <Heart className="text-temple-red w-8 h-8 fill-temple-red" />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Wedding Ceremony */}
      <section className="py-24 bg-white/5 border-y border-kasavu-gold/20 relative z-10">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="font-display text-4xl text-center mb-16 gold-gradient-text uppercase tracking-[0.2em]">The Wedding Ceremony</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <DetailCard 
              icon={<Calendar className="w-8 h-8" />}
              title="Date"
              content="Sunday, April 26, 2026"
              subContent="13th Medam 1101"
            />
            <DetailCard 
              icon={<Clock className="w-8 h-8" />}
              title="Muhurtam"
              content="11:00 AM - 12:00 PM"
              subContent="Vrischika Lagnam"
            />
            <DetailCard 
              icon={<MapPin className="w-8 h-8" />}
              title="Venue"
              content="Thirvangad Sree Rama Temple"
              subContent="Thalassery, Kannur, Kerala"
              link="https://maps.google.com/?q=Thirvangad+Sree+Rama+Temple+Thalassery"
            />
          </div>
        </div>
      </section>

      {/* Wedding Reception */}
      <section className="py-24 bg-deep-forest border-b border-kasavu-gold/20 relative z-10">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="font-display text-4xl text-center mb-16 gold-gradient-text uppercase tracking-[0.2em]">The Wedding Reception</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <DetailCard 
              icon={<Calendar className="w-8 h-8" />}
              title="Date"
              content="Monday, April 27, 2026"
              subContent="14th Medam 1101"
            />
            <DetailCard 
              icon={<Clock className="w-8 h-8" />}
              title="Time"
              content="From 5:00 PM Onwards"
              subContent="Evening Celebration"
            />
            <DetailCard 
              icon={<MapPin className="w-8 h-8" />}
              title="Venue"
              content="R K Auditorium"
              subContent="Kuttichal, Thiruvanathapuram"
              link="https://maps.google.com/?q=R+K+Auditorium+Kuttichal+Thiruvanathapuram"
            />
          </div>
        </div>
      </section>

      {/* Countdown */}
      <section className="py-24 px-4 bg-kasavu-gold/10 text-kasavu-cream relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="font-display text-4xl mb-12 tracking-[0.2em] uppercase">Counting Down to the Big Day</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <CountdownUnit value={timeLeft.days} label="Days" />
            <CountdownUnit value={timeLeft.hours} label="Hours" />
            <CountdownUnit value={timeLeft.minutes} label="Minutes" />
            <CountdownUnit value={timeLeft.seconds} label="Seconds" />
          </div>
        </div>
      </section>

      {/* Footer / RSVP */}
      <footer className="py-24 px-4 text-center bg-deep-forest relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="mb-12">
            <Heart className="w-12 h-12 mx-auto text-kasavu-gold mb-4" />
            <h4 className="font-script text-4xl text-kasavu-cream">With Love,</h4>
            <p className="font-decorative text-5xl mt-4 gold-gradient-text">Anand & Muktha</p>
          </div>
          
          <div className="max-w-md mx-auto p-8 border border-kasavu-gold/30 rounded-2xl bg-white/10 shadow-sm">
            <button className="w-full py-4 bg-temple-red text-white rounded-lg font-medium tracking-widest uppercase hover:bg-red-900 transition-colors shadow-lg">
              Confirm Attendance
            </button>
            <p className="mt-4 text-kasavu-cream/50 text-sm flex items-center justify-center gap-2">
              <Info className="w-4 h-4" /> Traditional attire requested
            </p>
          </div>
        </motion.div>
        
        <div className="mt-24 pt-8 border-t border-kasavu-gold/10 text-kasavu-cream/40 text-sm font-serif italic">
          &copy; 2026 Anand & Muktha. All rights reserved.
        </div>
      </footer>

    </div>
  );
}

function DetailCard({ icon, title, content, subContent, link }: { 
  icon: ReactNode, 
  title: string, 
  content: string, 
  subContent: string,
  link?: string 
}) {
  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="flex flex-col items-center text-center p-8 rounded-2xl bg-white/10 shadow-sm border border-kasavu-gold/10"
    >
      <div className="p-4 bg-kasavu-gold/10 rounded-full text-kasavu-gold mb-6">
        {icon}
      </div>
      <h3 className="font-display italic text-2xl mb-2 text-kasavu-cream tracking-wide">{title}</h3>
      <p className="font-medium text-lg text-kasavu-cream/90 mb-1">{content}</p>
      <p className="text-kasavu-cream/60 font-serif italic">{subContent}</p>
      {link && (
        <a 
          href={link} 
          target="_blank" 
          rel="noopener noreferrer"
          className="mt-6 text-kasavu-gold font-medium hover:underline flex items-center gap-2"
        >
          View on Map <MapPin className="w-4 h-4" />
        </a>
      )}
    </motion.div>
  );
}

function CountdownUnit({ value, label }: { value: number, label: string }) {
  return (
    <div className="flex flex-col items-center">
      <div className="text-5xl md:text-7xl font-display mb-2">{String(value).padStart(2, '0')}</div>
      <div className="text-sm md:text-base uppercase tracking-[0.2em] opacity-70 font-display italic">{label}</div>
    </div>
  );
}
