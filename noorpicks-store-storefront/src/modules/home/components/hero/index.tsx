import { Button, Heading } from "@medusajs/ui"
import InteractiveLink from "@modules/common/components/interactive-link"
import Image from "next/image"

const Hero = () => {
  return (
    <div className="h-[90vh] w-full relative overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/hero-bg.png"
          alt="Luxury background representing Noorpicks"
          fill
          className="object-cover object-center brightness-[0.7]"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black/60 z-0" />
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-6 small:px-12">
        <div className="max-w-[800px] space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="space-y-4">
            <span className="text-amber-200 text-sm tracking-[0.3em] uppercase font-medium drop-shadow-sm">
              The Art of Selection
            </span>
            <Heading
              level="h1"
              className="text-5xl small:text-7xl text-white font-serif tracking-tight drop-shadow-xl"
            >
              Noorpicks <span className="italic font-light opacity-80">&</span> Co.
            </Heading>
            <p className="text-lg small:text-xl text-white/80 max-w-[600px] mx-auto font-light leading-relaxed drop-shadow-md">
              Discover a curated world of exquisite products, where every choice is a statement of refinement and timeless elegance.
            </p>
          </div>

          <div className="flex flex-col small:flex-row items-center justify-center gap-4">
            <InteractiveLink href="/store">
              <Button size="large" className="bg-white text-black hover:bg-white/90 border-none px-8 py-6 text-base rounded-none transition-all duration-300 hover:tracking-widest">
                Explore Collection
              </Button>
            </InteractiveLink>
          </div>
        </div>
      </div>

      {/* Bottom accent */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 animate-bounce opacity-50">
        <div className="w-[1px] h-12 bg-white" />
      </div>
    </div>
  )
}

export default Hero
