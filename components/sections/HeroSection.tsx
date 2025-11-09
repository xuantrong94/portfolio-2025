import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import ImgGrain from '@/assets/images/texture/ImgGrain.jpg';
import IconRingStar from '@/assets/icons/IconRingStar.png';
import IconStar from '@/assets/icons/IconStar.png';
import HeroOrbit from '../HeroOrbit';
export default function HeroSection() {
  return (
    <div
      className="relative z-0 overflow-x-clip py-32 md:py-48 lg:py-60"
      id="home"
    >
      <div className="absolute inset-0 mask-[linear-gradient(to_bottom,black,black_90%,transparent)]">
        <div
          className="absolute inset-0 -z-30 opacity-5"
          style={{ backgroundImage: `url(${ImgGrain.src})` }}
        />
        <div className="hero-ring size-155"></div>
        <div className="hero-ring size-205"></div>
        <div className="hero-ring size-255"></div>
        <div className="hero-ring size-305"></div>
        <HeroOrbit
          size={800}
          rotation={-72}
          duration={20}
          shouldOrbit={true}
        >
          <Image
            src={IconRingStar.src}
            alt="star"
            width={500}
            height={500}
            className="size-40"
          />
        </HeroOrbit>
        <HeroOrbit
          size={550}
          rotation={20}
          duration={15}
          shouldOrbit={true}
          shouldSpin={true}
          spinDuration={8}
        >
          <Image
            src={IconStar.src}
            alt="star"
            width={500}
            height={500}
            className="size-20"
          />
        </HeroOrbit>
        <HeroOrbit
          size={590}
          rotation={100}
          duration={25}
          shouldOrbit={true}
          shouldSpin={true}
          spinDuration={12}
        >
          <Image
            src={IconStar.src}
            alt="star"
            width={500}
            height={500}
            className="size-16"
          />
        </HeroOrbit>
        <HeroOrbit
          size={430}
          rotation={-14}
          duration={18}
          shouldOrbit={true}
        >
          <div className="size-8 rounded-full border-2 border-emerald-300/40 bg-emerald-300/20" />
        </HeroOrbit>
        <HeroOrbit
          size={710}
          rotation={144}
          duration={30}
          shouldOrbit={true}
        >
          <div className="size-4 rounded-full bg-blue-400/30" />
        </HeroOrbit>
        <HeroOrbit
          size={520}
          rotation={178}
          duration={22}
          shouldOrbit={true}
          shouldSpin={true}
          spinDuration={6}
        >
          <div className="size-6 rotate-45 bg-white/20" />
        </HeroOrbit>
        <HeroOrbit
          size={650}
          rotation={-5}
          duration={28}
          shouldOrbit={true}
        >
          <div className="flex size-12 items-center justify-center rounded-full border-2 border-purple-400/30">
            <div className="size-4 rounded-full bg-purple-400/50" />
          </div>
        </HeroOrbit>
        <HeroOrbit
          size={340}
          rotation={85}
          duration={14}
          shouldOrbit={true}
        >
          <div className="size-3 animate-pulse rounded-full bg-orange-400/40" />
        </HeroOrbit>
        <HeroOrbit
          size={780}
          rotation={-98}
          duration={35}
          shouldOrbit={true}
          shouldSpin={true}
          spinDuration={15}
        >
          <div className="size-10 rotate-12 rounded-lg border-2 border-pink-400/25 bg-pink-400/10" />
        </HeroOrbit>
      </div>
      <div className="container">
        {/* Image */}
        <div className="flex flex-col items-center">
          <div className="size-25 bg-gray-800"></div>
          <div className="inline-flex items-center gap-4 border border-gray-800 bg-gray-950 px-4 py-1.5">
            <div className="relative size-2.5 rounded-full bg-green-500">
              <div className="absolute inset-0 animate-ping rounded-full bg-green-500"></div>
            </div>
            <div className="text-sm font-medium">Available for new project</div>
          </div>
        </div>
        <div className="mx-auto max-w-lg">
          <h1 className="mt-8 text-center font-serif text-3xl tracking-wide md:text-5xl">
            Building Exceptional User Experiences
          </h1>
          <p className="mt-4 text-center text-white/60 md:text-lg">
            I specialize in creating user-friendly interfaces that enhance the
            overall user experience.
          </p>
        </div>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 md:flex-row">
          <button className="inline-flex h-12 items-center gap-2 rounded-xl border border-white/15 px-6">
            <span className="font-semi-bold">Explore My Work</span>
            <ArrowDown />
          </button>
          <button className="inline-flex h-12 items-center gap-2 rounded-xl border-white bg-white px-6 py-3 text-gray-900">
            <span>👋</span>
            <span>Let&apos;s Connect</span>
          </button>
        </div>
      </div>
    </div>
  );
}
