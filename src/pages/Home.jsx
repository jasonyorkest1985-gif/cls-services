import Navbar from "@/components/site/Navbar"
import Hero from "@/components/site/Hero"
import Services from "@/components/site/Services"
import Gallery from "@/components/site/Gallery"
import WhyCLS from "@/components/site/WhyCLS"
import Testimonials from "@/components/site/Testimonials"
import Booking from "@/components/site/Booking"
import OtherVentures from "@/components/site/OtherVentures"
import Footer from "@/components/site/Footer"
import Marquee from "@/components/site/Marquee"
import ChatWidget from "@/components/widget/ChatWidget"

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Gallery />
        <WhyCLS />
        <Testimonials />
        <Booking />
        <OtherVentures />
      </main>
      <Footer />
      <ChatWidget />
    </>
  )
}
