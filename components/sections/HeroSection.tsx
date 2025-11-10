'use client';
import Image from 'next/image';
import { ArrowDown } from 'lucide-react';
import ImgGrain from '@/assets/images/texture/ImgGrain.jpg';
import IconRingStar from '@/assets/icons/IconRingStar.png';
import IconStar from '@/assets/icons/IconStar.png';
import HeroOrbit from '../HeroOrbit';
import { motion, type MotionProps } from 'framer-motion';
import Avatar from '@/assets/images/avatar.jpg';
import ResumeButton from '../ResumeButton';

type MotionDivProps = MotionProps & React.HTMLAttributes<HTMLDivElement>;
type MotionAProps = MotionProps & React.AnchorHTMLAttributes<HTMLAnchorElement>;

export const MotionDiv = motion.div as React.FC<MotionDivProps>;
export const MotionA = motion.a as React.FC<MotionAProps>;

// Animation Variants
const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: 'easeOut', delay: 4.8 },
  },
};

const fadeDown = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 1, ease: 'easeOut', delay: 4.8 },
  },
};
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
        <MotionDiv
          className="mx-auto max-w-4xl"
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
        >
          {/* Image and Status Badge */}
          <MotionDiv
            className="flex flex-col items-center"
            variants={fadeUp}
          >
            <div className="mb-1 h-48 w-36 overflow-hidden rounded-xl bg-linear-to-br from-slate-600 to-slate-800 shadow-2xl ring-4 ring-slate-900/50">
              <Image
                src={Avatar}
                alt="Avatar"
                width={800}
                height={800}
                className="h-full w-full object-cover"
                quality={100}
              />
            </div>

            <div className="inline-flex items-center gap-3 rounded-full border border-slate-700 bg-slate-950/80 px-5 py-2.5 backdrop-blur-sm">
              <div className="relative">
                <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 shadow-lg shadow-emerald-500/50"></div>
                <div className="absolute inset-0 animate-ping rounded-full bg-emerald-500"></div>
              </div>
              <span className="text-sm font-medium text-emerald-400">
                Available for new projects
              </span>
            </div>
          </MotionDiv>

          {/* Main Heading */}
          <MotionDiv
            className="mx-auto max-w-3xl"
            variants={fadeDown}
          >
            <h1 className="mt-4 text-center font-serif text-2xl font-bold tracking-tight text-white md:text-4xl">
              <span className="bg-linear-to-r from-white via-slate-100 to-slate-300 bg-clip-text leading-normal text-transparent">
                Hi, I&apos;m Nguyen Xuan Trong
              </span>
              <br />
              <span className="bg-linear-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                Web Developer • React Enthusiast
              </span>
            </h1>
          </MotionDiv>

          {/* Description */}
          <MotionDiv variants={fadeDown}>
            <p className="mx-auto mt-6 max-w-2xl text-center leading-relaxed text-slate-400 md:text-base">
              Full-stack web developer specializing in modern JavaScript
              frameworks (React, Next.js, Node.js). Passionate about building
              scalable, high-performance web applications with a focus on SEO
              and user experience.
            </p>
          </MotionDiv>

          {/* CTA Buttons */}
          <MotionDiv
            className="mt-10 flex flex-col items-center justify-center gap-4 md:flex-row"
            variants={fadeUp}
          >
            <MotionA
              href="#experience"
              className="group inline-flex h-12 items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-7 py-3 font-semibold text-white backdrop-blur-sm transition-all duration-200 hover:border-white/40 hover:bg-white/10"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="text-sm md:text-base">Explore My Work</span>
              <ArrowDown className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </MotionA>

            <ResumeButton
              variant="both"
              className="z-10 shrink-0"
            />

            <MotionA
              href="#footer"
              className="group z-10 inline-flex h-12 items-center gap-2 rounded-xl bg-linear-to-r from-emerald-500 to-cyan-500 px-7 py-3 font-semibold text-slate-900 shadow-lg transition-all duration-200 hover:from-emerald-400 hover:to-cyan-400 hover:shadow-xl"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="transition-transform group-hover:scale-110">
                👋
              </span>
              <span className="text-sm md:text-base">Let&apos;s Connect</span>
            </MotionA>
          </MotionDiv>
        </MotionDiv>
      </div>
    </div>
  );
}
