import Link from 'next/link';
import Resume from '@/assets/images/links/Resume.png';
import Linkedin from '@/assets/images/links/Linkedin.png';
import GitHub from '@/assets/images/links/GitHub.png';
import Email from '@/assets/images/links/Email.png';
import Image from 'next/image';
import { GITHUB, LINKEDIN, MAIL } from '@/shared/constants';

const FooterLinks = [
  {
    name: 'Resume',
    href: '/docs/NGUYEN-XUAN-TRONG-WEB_DEV-2025.pdf',
    target: '_blank',
    rel: 'noopener noreferrer',
    icon: (
      <Image
        src={Resume}
        alt="Resume"
      />
    ),
  },
  {
    name: 'Linkedin',
    href: LINKEDIN,
    target: '_blank',
    rel: 'noopener noreferrer',
    icon: (
      <Image
        src={Linkedin}
        alt="Linkedin"
      />
    ),
  },
  {
    name: 'GitHub',
    href: GITHUB,
    target: '_blank',
    rel: 'noopener noreferrer',
    icon: (
      <Image
        src={GitHub}
        alt="GitHub"
      />
    ),
  },
  {
    name: 'Email',
    href: `mailto:${MAIL}`,
    icon: (
      <Image
        src={Email}
        alt="Email"
      />
    ),
  },
];

export default function Footer() {
  return (
    <footer
      className="relative z-5 overflow-x-clip"
      id="footer"
    >
      <div className="absolute bottom-0 left-1/2 -z-10 h-100 w-400 -translate-x-1/2 overflow-x-clip bg-emerald-300/30 mask-[radial-gradient(50%_50%_at_bottom_center,black,transparent)]"></div>
      <div className="container">
        <div className="flex flex-col items-center gap-8 border-t border-white/15 py-6 lg:flex-row lg:justify-between lg:py-10">
          <p className="text-white/40">
            &copy; {new Date().getFullYear()} Xuan Trong&apos;s Portfolio. All
            rights reserved.
          </p>
          <nav className="">
            <ul className="grid grid-cols-2 gap-4 md:grid-cols-4 lg:flex lg:gap-6">
              {FooterLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    target={link.target}
                    rel={link.rel}
                    className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold transition-colors duration-200 hover:text-white md:text-base"
                  >
                    <span className="size-6">{link.icon}</span>{' '}
                    <span>{link.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </div>
    </footer>
  );
}
