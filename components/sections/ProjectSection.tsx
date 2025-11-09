import Link from 'next/link';
import React from 'react';
import { ArrowUpRight, CircleCheckBig } from 'lucide-react';
import ImgGrain from '@/assets/images/texture/ImgGrain.jpg';
const portfolioProjects = [
  {
    company: 'Grex Solutions',
    year: '1/2022 - 10/2022',
    title: 'Frontend Developer',
    results: [
      'Developed a full-stack web application using React, Node.js, and MongoDB to streamline project management for clients, resulting in a 30% increase in team productivity.',
    ],
    link: 'https://www.grexsolutions.com/',
    image: '',
  },
  {
    company: 'Codelight',
    year: '11/2022 - 04/2023',
    title: 'Frontend Developer',
    results: [
      'Led the development of an e-commerce platform using Next.js and Stripe API, enhancing user experience and boosting sales by 25% within the first quarter post-launch.',
    ],
    link: 'https://www.codelight.com/',
    image: '',
  },
  {
    company: 'Gofiber',
    year: '4/2023 - 10/2025',
    title: 'Web Developer',
    results: [
      'Implemented responsive web designs with Tailwind CSS and React, improving mobile traffic engagement by 40% and achieving a 15% reduction in bounce rates.',
    ],
    link: 'https://www.gofiber.vn/',
    image: '',
  },
];

const ProjectSection = () => {
  return (
    <section
      className="pb-16 lg:py-24"
      id="projects"
    >
      <div className="container">
        <div className="flex justify-center">
          <p className="bg-linear-to-r from-emerald-300 to-sky-400 bg-clip-text text-center font-semibold tracking-widest text-transparent uppercase">
            Real-world Results
          </p>
        </div>
        <h2 className="mt-6 text-center font-serif text-3xl md:text-5xl">
          Featured Projects
        </h2>
        <p className="mx-auto mt-4 max-w-md text-center text-white/60 md:text-lg lg:text-xl">
          Here are some of the projects I&apos;ve worked on:
        </p>
        <div className="mt-10 flex flex-col md:mt-20">
          {portfolioProjects.map((project, index) => (
            <div
              key={project.company}
              className="sticky z-10 mb-8 overflow-hidden rounded-3xl bg-gray-800 p-6 px-8 pt-8 after:pointer-events-none after:absolute after:inset-0 after:-z-10 after:rounded-3xl after:outline after:-outline-offset-2 after:outline-white/20 after:content-[''] md:px-10 md:pt-12 lg:px-20 lg:pt-16"
              style={{ top: `calc(64px + ${index * 40}px` }}
            >
              <div
                className="absolute inset-0 -z-10 opacity-10"
                style={{
                  backgroundImage: `url(${ImgGrain.src})`,
                }}
              />
              <div className="lg:grid lg:grid-cols-2 lg:gap-16">
                <div className="lg:pb-12">
                  <div className="inline-flex gap-2 bg-linear-to-r from-emerald-300 to-sky-400 bg-clip-text text-sm font-bold tracking-widest text-transparent uppercase">
                    <span>{project.company}</span>
                    <span className="&bull;"></span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl md:mt-5 md:text-4xl">
                    {project.title}
                  </h3>
                  <hr className="mt-4 border-t-2 border-white/5 md:mt-5" />
                  <ul className="mt-4 flex flex-col gap-4 md:mt-5">
                    {project.results.map((result, i) => (
                      <li
                        key={i}
                        className="flex gap-2 text-sm text-white/50 md:text-base"
                      >
                        <CircleCheckBig className="size-5 md:size-6" />
                        <span>{result}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-8 inline-flex h-12 w-full items-center justify-center rounded-xl bg-white px-8 font-semibold text-gray-950 md:w-auto"
                  >
                    <span>View Live Site</span>
                    <ArrowUpRight className="size-4" />
                  </Link>
                </div>
                {/* TODO: Add project image */}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
