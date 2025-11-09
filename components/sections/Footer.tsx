import Link from 'next/link';

const FooterLinks = [
  { name: 'Resume', href: '#', icon: '📄' },
  { name: 'Linkedin', href: '#', icon: '🔗' },
  { name: 'GitHub', href: '#', icon: '🐙' },
  { name: 'Email', href: 'mailto:example@example.com', icon: '✉️' },
];

export default function Footer() {
  return (
    <footer className="relative -z-10 overflow-x-clip">
      <div className="absolute bottom-0 left-1/2 -z-10 h-100 w-400 -translate-x-1/2 overflow-x-clip bg-emerald-300/30 mask-[radial-gradient(50%_50%_at_bottom_center,black,transparent)]"></div>
      <div className="container">
        <div className="flex flex-col items-center gap-8 border-t border-white/15 py-6 lg:flex-row lg:justify-between lg:py-10">
          <p className="text-white/40">
            &copy; {new Date().getFullYear()} Xuan Trong&apos;s Portfolio. All
            rights reserved.
          </p>
          <nav className="">
            <ul className="flex flex-col justify-center gap-4 md:flex-row md:gap-8">
              {FooterLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="inline-flex items-center gap-1.5 font-semibold transition-colors duration-200 hover:text-white"
                  >
                    <span>{link.icon}</span> <span>{link.name}</span>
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
