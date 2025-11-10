'use client';

import { useState } from 'react';
import TechExpress from '@/assets/images/techs/Express.png';
import TechJavascript from '@/assets/images/techs/Javascript.png';
import TechNextjs from '@/assets/images/techs/Next.js.png';
import TechNodejs from '@/assets/images/techs/Node.js.png';
import TechReact from '@/assets/images/techs/React.js.png';
import TechTypescript from '@/assets/images/techs/Typescript.png';
import Card from '../Card';
import CardHeader from '../CardHeader';
import ToolboxItems from '../ToolboxItems';
import SectionHeader from './SectionHeader';
import {
  GraduationCap,
  Award,
  ExternalLink,
  Calendar,
  Building2,
} from 'lucide-react';

const educations = [
  {
    title: 'Bachelor of Science in Environmental Engineering Technology',
    institution: 'University of Natural Sciences',
    type: 'degree',
    year: 2016,
    icon: GraduationCap,
  },
  {
    title: 'Bachelor of Law',
    institution: 'University of Law, Hue University',
    type: 'degree',
    icon: GraduationCap,
    year: 2022,
  },
  {
    title:
      'Certificate of completion: ReactJs - The Complete ReactJs Course For Beginners',
    institution: 'Udemy',
    year: 2025,
    type: 'certificate',
    link: 'https://www.udemy.com/certificate/UC-b16f7779-ab19-4b0b-b460-39d462fe704e/',
    icon: Award,
  },
  {
    title:
      'Certificate of completion: Node.js, Express, MongoDB & More: The Complete Bootcamp',
    institution: 'Udemy',
    year: 2025,
    type: 'certificate',
    link: 'https://www.udemy.com/certificate/UC-06a7e7aa-0e4f-4228-be3a-5220939939d9/',
    icon: Award,
  },
];

const toolboxItems = [
  {
    title: 'JavaScript',
    icon: TechJavascript.src,
  },
  {
    title: 'TypeScript',
    icon: TechTypescript.src,
  },
  {
    title: 'React',
    icon: TechReact.src,
  },
  {
    title: 'Next.js',
    icon: TechNextjs.src,
  },
  {
    title: 'Node.js',
    icon: TechNodejs.src,
  },
  {
    title: 'Express',
    icon: TechExpress.src,
  },
];

const initialHobbies = [
  {
    title: 'Photography',
    description: 'Capturing moments through the lens.',
    emoji: '📸',
    left: '5%',
    top: '5%',
  },
  {
    title: 'Traveling',
    description: 'Exploring new places and cultures.',
    emoji: '✈️',
    left: '50%',
    top: '5%',
  },
  {
    title: 'Gaming',
    description: 'Immersing in virtual worlds and adventures.',
    emoji: '🎮',
    left: '10%',
    top: '35%',
  },
  {
    title: 'Cooking',
    description: 'Experimenting with flavors and recipes.',
    emoji: '🍳',
    left: '30%',
    top: '45%',
  },
];

const AboutSection = () => {
  const [hobbies, setHobbies] = useState(initialHobbies);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [isContainerHovered, setIsContainerHovered] = useState(false);
  const [hoveredHobby, setHoveredHobby] = useState<string | null>(null);

  const handleDragStart = (e: React.DragEvent, title: string) => {
    setDraggedItem(title);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    if (!draggedItem) return;

    const container = e.currentTarget as HTMLElement;
    const rect = container.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    setHobbies((prev) =>
      prev.map((hobby) =>
        hobby.title === draggedItem
          ? {
              ...hobby,
              left: `${Math.max(0, Math.min(85, x))}%`,
              top: `${Math.max(0, Math.min(80, y))}%`,
            }
          : hobby
      )
    );
  };
  return (
    <div
      className="py-20 lg:py-28"
      id="about"
    >
      <div className="container">
        <SectionHeader
          eyebrow="About Me"
          title="Who I Am"
          description="I am a passionate developer with a love for creating beautiful and functional web applications."
        />
        <div className="mt-20 flex flex-col gap-8">
          <div className="md:grid md:grid-cols-5 md:gap-8">
            <Card className="col-span-5 p-0">
              <CardHeader
                title="Educations & Certifications"
                description="Explore my educational background and certifications."
                className="px-6 pt-6 md:px-8 md:pt-8"
              />
              <div className="space-y-2 p-6">
                {educations.map((edu, index) => (
                  <div
                    key={index}
                    className="rounded-lg border border-slate-600/30 bg-slate-700/50 p-2 transition-colors hover:border-emerald-500/30 hover:bg-slate-700"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0 flex-grow">
                        <h4 className="mb-1 line-clamp-2 text-sm font-medium text-white">
                          {edu.title}
                        </h4>
                        <p className="text-xs text-slate-400">
                          {edu.institution}
                        </p>
                        <p className="text-xs text-slate-500">{edu.year}</p>
                        {edu.link && (
                          <a
                            href={edu.link}
                            className="mt-2 inline-flex items-center gap-1 text-xs text-emerald-400 hover:text-emerald-300"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            View Certificate
                            <ExternalLink className="h-3 w-3" />
                          </a>
                        )}
                      </div>
                      <div className="flex-shrink-0">
                        {edu.type === 'degree' ? (
                          <GraduationCap className="h-4 w-4 text-blue-400" />
                        ) : (
                          <Award className="h-4 w-4 text-emerald-400" />
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
            <Card className="col-span-2 h-80 p-0">
              <CardHeader
                title="Tech Toolbox"
                description="Technologies and tools I frequently use in my projects."
                className="px-6 pt-6 md:px-8 md:pt-8"
              />
              <ToolboxItems
                toolboxItems={toolboxItems}
                className="mt-6"
              />
              <ToolboxItems
                toolboxItems={toolboxItems}
                className="mt-6"
                itemsWrapperClassName=" -translate-x-1/2"
                animationDirection="right"
              />
            </Card>
            <Card className="col-span-3 flex h-80 flex-col p-0">
              <CardHeader
                title="Beyond the Code"
                description="Explore my interests and hobbies outside of programming."
                className="px-6 pt-6 md:px-8 md:pt-8"
              />
              <section
                className={`relative flex-1 transition-all duration-300 ${
                  isContainerHovered
                    ? 'rounded-lg bg-linear-to-br from-emerald-50/30 to-sky-50/30'
                    : ''
                }`}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onMouseEnter={() => setIsContainerHovered(true)}
                onMouseLeave={() => setIsContainerHovered(false)}
                aria-label="Draggable hobbies"
              >
                {hobbies.map((hobby) => (
                  <div
                    key={hobby.title}
                    className="absolute"
                    style={{
                      left: hobby.left,
                      top: hobby.top,
                    }}
                  >
                    <button
                      className={`inline-flex cursor-move items-center gap-2 rounded-full border-0 bg-linear-to-r from-emerald-300 to-sky-400 px-6 py-1.5 transition-all duration-200 hover:scale-105 hover:shadow-lg ${
                        draggedItem === hobby.title
                          ? 'opacity-50'
                          : 'opacity-100'
                      } ${
                        isContainerHovered
                          ? 'shadow-md ring-2 ring-white/50'
                          : ''
                      }`}
                      draggable={true}
                      onDragStart={(e) => handleDragStart(e, hobby.title)}
                      onDragEnd={handleDragEnd}
                      onMouseEnter={() => setHoveredHobby(hobby.title)}
                      onMouseLeave={() => setHoveredHobby(null)}
                      aria-label={`Draggable hobby: ${hobby.title}`}
                      type="button"
                    >
                      <span className="font-medium text-gray-950">
                        {hobby.title}
                      </span>
                      <span>{hobby.emoji}</span>
                    </button>
                    {hoveredHobby === hobby.title && (
                      <div className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 transform">
                        <div className="rounded bg-gray-900 px-2 py-1 text-xs whitespace-nowrap text-white shadow-lg">
                          🖱️ Drag me around!
                          <div className="absolute top-full left-1/2 h-0 w-0 -translate-x-1/2 transform border-t-4 border-r-4 border-l-4 border-transparent border-t-gray-900"></div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </section>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutSection;
