import Link from 'next/link';
import React from 'react';
import { ArrowUpRight, CircleCheckBig } from 'lucide-react';
import ImgGrain from '@/assets/images/texture/ImgGrain.jpg';
import Book from '../Book';
const portfolioProjects = [
  {
    company: 'Grex Solutions',
    year: '1/2022 - 10/2022',
    title: 'Frontend Developer',
    results: [
      'Developed a full-stack web application using React, Node.js, and MongoDB to streamline project management for clients, resulting in a 30% increase in team productivity.',
    ],
  },
  {
    company: 'Codelight',
    year: '11/2022 - 04/2023',
    title: 'Frontend Developer',
    results: [
      'Led the development of an e-commerce platform using Next.js and Stripe API, enhancing user experience and boosting sales by 25% within the first quarter post-launch.',
    ],
  },
  {
    company: 'Gofiber',
    year: '4/2023 - 10/2025',
    title: 'Web Developer',
    results: [
      'Implemented responsive web designs with Tailwind CSS and React, improving mobile traffic engagement by 40% and achieving a 15% reduction in bounce rates.',
    ],
  },
];

const ProjectSection = () => {
  return (
    <section
      className="pb-16 lg:py-24"
      id="experience"
    >
      <div className="container">
        <div className="flex justify-center">
          <p className="bg-linear-to-r from-emerald-300 to-sky-400 bg-clip-text text-center font-semibold tracking-widest text-transparent uppercase">
            Real-world Results
          </p>
        </div>
        <h2 className="mt-6 text-center font-serif text-3xl md:text-5xl">
          Work Experiences
        </h2>
        <p className="mx-auto mt-4 max-w-md text-center text-white/60 md:text-lg lg:text-xl">
          Here’s a look at the companies where I’ve worked and the impact I made
          along the way.
        </p>
        <Book />
      </div>
    </section>
  );
};

export default ProjectSection;
