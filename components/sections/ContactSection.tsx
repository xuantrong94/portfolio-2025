import { ArrowUpRight } from 'lucide-react';
import ImgGrain from '@/assets/images/texture/ImgGrain.jpg';
import Link from 'next/link';
import { MAIL } from '@/shared/constants';
export default function ContactSection() {
  return (
    <div
      className="relative z-10 py-16 pt-12 lg:py-24 lg:pt-20"
      id="contact"
    >
      <div className="container">
        <div className="relative z-0 overflow-hidden rounded-3xl bg-linear-to-r from-emerald-300 to-sky-400 px-10 py-8 text-center text-gray-900 md:text-left">
          <div
            className="absolute inset-0 -z-10 opacity-5"
            style={{
              backgroundImage: `url(${ImgGrain.src})`,
            }}
          ></div>
          <div className="flex flex-col items-center gap-8 md:flex-row md:gap-16">
            <div>
              <h2 className="font-serif text-2xl md:text-3xl">
                Let&apos;s create something amazing together!
              </h2>
              <p className="mt-2 text-sm md:text-base">
                If you have a project in mind or just want to chat, feel free to
                reach out!
              </p>
            </div>
            <div>
              <Link
                href={`mailto:${MAIL}`}
                className="inline-flex h-12 w-max items-center gap-2 rounded-xl border border-gray-900 bg-gray-900 px-6 text-white"
              >
                <span className="font-semibold">Contact Me</span>
                <ArrowUpRight />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
