'use client';
import { MAIL } from '@/shared/constants';
import { cn } from '@/utils/cn';
import Link from 'next/link';
import HTMLFlipBook from 'react-pageflip';

const companies = [
  {
    name: 'Grex Solutions',
    role: 'Frontend Engineer',
    duration: 'June 2022 - October 2022',
    description:
      'Developed and maintained responsive web applications using modern frontend technologies.',
    technologies: ['React', 'TypeScript', 'CSS'],
    color: '#4A90E2',
  },
  {
    name: 'Codelight',
    role: 'Frontend Engineer',
    duration: 'November 2022 - April 2023',
    description:
      'Built scalable user interfaces and collaborated with design teams to implement pixel-perfect designs.',
    technologies: ['JavaScript', 'Tailwind'],
    color: '#7B68EE',
  },
  {
    name: 'Gofiber',
    role: 'Web Developer',
    duration: 'May 2023 - Present',
    description:
      'Leading frontend development initiatives and mentoring junior developers on best practices.',
    technologies: ['React', 'Next.js', 'Node.js'],
    color: '#2ECC71',
  },
];

export default function Book() {
  return (
    <div className="flipbook-container">
      <style>{`
        .flipbook-container {
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 20px;
        }

        .stf__parent {
          margin: 0 auto;
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.4);
        }

        .page {
          background: #f5f5f5;
          border: 1px solid #e0e0e0;
          box-shadow: inset 0 0 20px rgba(0, 0, 0, 0.05);
          overflow: hidden;
        }

        .page-content {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          padding: 30px;
          box-sizing: border-box;
        }

        /* Cover Page */
        .cover {
          background: linear-gradient(135deg, oklch(84.5% 0.143 164.978, 0.5) 0%, oklch(82.8% 0.111 230.318) 100%);
          position: relative;
          color: black;
          text-align: center;
        }

        .cover-title {
          font-size: 36px;
          font-weight: semibold;
          margin: 0 0 16px 0;
          font-family: 'Calistoga', serif;
          letter-spacing: 2px;
        }

        .cover-subtitle {
          font-size: 20px;
          font-weight: 300;
          margin: 0;
          opacity: 0.9;
        }

        .cover-line {
          width: 80px;
          height: 3px;
          background: white;
          margin: 20px auto;
        }

        /* Company Card */
        .company-card {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 20px;
          background #f5f5f5;
          position: relative;
        }

        .company-header {
          text-align: center;
          padding-bottom: 20px;
          border-bottom: 3px solid;
        }

        .company-name {
          font-size: 32px;
          font-weight: bold;
          margin: 0 0 8px 0;
          font-family: 'Arial', sans-serif;
          color: #2c3e50;
        }

        .company-role {
          font-size: 20px;
          color: #555;
          margin: 0 0 8px 0;
          font-weight: 600;
        }

        .company-duration {
          font-size: 14px;
          color: #888;
          margin: 0;
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 1px;
        }

        .company-body {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .company-description {
          font-size: 15px;
          line-height: 1.7;
          color: #444;
          text-align: center;
          font-family: 'Georgia', serif;
        }

        .technologies {
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          justify-content: center;
        }

        .tech-badge {
          padding: 8px 18px;
          border-radius: 25px;
          font-size: 13px;
          font-weight: 600;
          color: white;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }

        .company-icon {
          width: 80px;
          height: 80px;
          margin: 0 auto 20px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 36px;
          font-weight: bold;
          color: white;
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .cover-title {
            font-size: 32px;
          }
          
          .company-name {
            font-size: 26px;
          }
          
          .company-role {
            font-size: 18px;
          }
          
          .company-description {
            font-size: 14px;
          }
        }
      `}</style>

      <HTMLFlipBook
        width={370}
        height={500}
        maxShadowOpacity={0.5}
        drawShadow={true}
        showCover={false}
        size="fixed"
        startPage={0}
        minWidth={315}
        maxWidth={1000}
        minHeight={400}
        maxHeight={1533}
        showPageCorners={true}
        disableFlipByClick={false}
        usePortrait={true}
        startZIndex={0}
        autoSize={true}
        clickEventForward={true}
        useMouseEvents={true}
        swipeDistance={30}
        flippingTime={600}
        mobileScrollSupport={true}
        className=""
        style={{}}
      >
        {/* Cover Page */}
        <div className="page rounded-xl">
          <div className="page-content cover relative">
            <h1 className="cover-title">Career Journey</h1>
            <p className="cover-subtitle">
              A quick, interactive flipbook of my work experiences.
            </p>
            <p className="mt-4 text-sm">
              Click on the page edge or swipe to flip.
            </p>
            <span
              className="absolute top-1/2 right-2 inline-flex size-5 -translate-y-1/2 cursor-pointer md:hidden"
              title="click to flip"
              role="button"
              tabIndex={0}
              aria-label="Flip card"
            >
              {/* Outer pulse ring */}
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>

              {/* Inner solid circle */}
              <span className="relative inline-flex size-5 rounded-full bg-green-500 shadow-lg"></span>
            </span>
          </div>
        </div>

        {/* Company Pages */}
        {companies.map((company, index) => (
          <div
            className="page rounded-xl"
            key={company.name}
          >
            <div className="page-content relative">
              <div className="company-card">
                <div
                  className="company-icon"
                  style={{ backgroundColor: company.color }}
                >
                  {company.name.charAt(0)}
                </div>

                <div
                  className="company-header"
                  style={{ borderColor: company.color }}
                >
                  <h2 className="company-name">{company.name}</h2>
                  <p className="company-role">{company.role}</p>
                  <p className="company-duration">{company.duration}</p>
                </div>

                <div className="company-body">
                  <p className="company-description">{company.description}</p>

                  <div className="technologies">
                    {company.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="tech-badge"
                        style={{ backgroundColor: company.color }}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <span
                className={cn(
                  'absolute top-1/2 left-2 inline-flex size-5 -translate-y-1/2 cursor-pointer',
                  { 'md:hidden': index % 2 === 0 }
                )}
                title="click to flip"
                role="button"
                tabIndex={0}
                aria-label="Flip card"
              >
                {/* Outer pulse ring */}
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>

                {/* Inner solid circle */}
                <span className="relative inline-flex size-5 rounded-full bg-green-500 shadow-lg"></span>
              </span>
              <span
                className={cn(
                  'absolute top-1/2 right-2 inline-flex size-5 -translate-y-1/2 cursor-pointer',
                  { 'md:hidden': index % 2 !== 0 }
                )}
                title="click to flip"
                role="button"
                tabIndex={0}
                aria-label="Flip card"
              >
                {/* Outer pulse ring */}
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>

                {/* Inner solid circle */}
                <span className="relative inline-flex size-5 rounded-full bg-green-500 shadow-lg"></span>
              </span>
            </div>
          </div>
        ))}
        <div className="page rounded-xl">
          <div className="page-content cover relative">
            <h3 className="cover-title">Looking Back</h3>
            <p className="text-left">
              Every role taught me something new — from building UI components
              at Grex, to designing systems at Codelight, to leading projects at
              Gofiber. Each step has shaped my perspective as a developer who
              values both precision and collaboration.
            </p>
            <span
              className={cn(
                'absolute top-1/2 left-2 inline-flex size-5 -translate-y-1/2 cursor-pointer',
                ''
              )}
              title="click to flip"
              role="button"
              tabIndex={0}
              aria-label="Flip card"
            >
              {/* Outer pulse ring */}
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>

              {/* Inner solid circle */}
              <span className="relative inline-flex size-5 rounded-full bg-green-500 shadow-lg"></span>
            </span>
            <span
              className={cn(
                'absolute top-1/2 right-2 inline-flex size-5 -translate-y-1/2 cursor-pointer',
                'md:hidden'
              )}
              title="click to flip"
              role="button"
              tabIndex={0}
              aria-label="Flip card"
            >
              {/* Outer pulse ring */}
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>

              {/* Inner solid circle */}
              <span className="relative inline-flex size-5 rounded-full bg-green-500 shadow-lg"></span>
            </span>
          </div>{' '}
          {/* trang trống */}
        </div>
        <div className="page rounded-xl">
          <div className="page-content cover relative">
            <h3 className="cover-title">Thanks for reading!</h3>
            <p className="cover-subtitle">
              I’m open to frontend roles and collaborations.
            </p>
            <div>
              <Link
                href={`mailto:${MAIL}`}
                className="mt-4 inline-flex rounded-xl bg-linear-to-r from-emerald-200 to-sky-400 px-4 py-2 shadow-lg transition-all hover:scale-105 hover:shadow-xl"
              >
                Get in Touch
              </Link>
            </div>
            <span
              className={cn(
                'absolute top-1/2 left-2 inline-flex size-5 -translate-y-1/2 cursor-pointer',
                'md:hidden'
              )}
              title="click to flip"
              role="button"
              tabIndex={0}
              aria-label="Flip card"
            >
              {/* Outer pulse ring */}
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>

              {/* Inner solid circle */}
              <span className="relative inline-flex size-5 rounded-full bg-green-500 shadow-lg"></span>
            </span>
            <span
              className={cn(
                'absolute top-1/2 right-2 inline-flex size-5 -translate-y-1/2 cursor-pointer',
                'md:hidden'
              )}
              title="click to flip"
              role="button"
              tabIndex={0}
              aria-label="Flip card"
            >
              {/* Outer pulse ring */}
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75"></span>

              {/* Inner solid circle */}
              <span className="relative inline-flex size-5 rounded-full bg-green-500 shadow-lg"></span>
            </span>
          </div>
        </div>
      </HTMLFlipBook>
    </div>
  );
}
