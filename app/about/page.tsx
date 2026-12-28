'use client';

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';
import { Header } from '@/components/ui/Header';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { ArrowLeft } from 'lucide-react';
import { APP_NAME } from '@/lib/config';

type Person = {
  name: string;
  imageSrc?: string;
  linkedin?: string;
  github?: string;
};

const PEOPLE: Person[] = [
  {
    name: 'Adriel Magalona',
    imageSrc: '/asset/img/Adriel.png',
    linkedin: 'https://www.linkedin.com/in/adr1el/',
    github: 'https://github.com/adr1el-m',
  },
  {
    name: 'Jude Vincent Puti',
    imageSrc: '/asset/img/Vince.jpg',
    linkedin: 'https://www.linkedin.com/in/jude-puti/',
  },
  {
    name: 'Mac Edison Lozano',
    imageSrc: '/asset/img/Mac.jpg',
    linkedin: 'https://www.linkedin.com/in/mac-lozano-061b96312/',
    github: 'https://github.com/lumakk',
  },
  {
    name: 'Reine Arabelle Monterey',
    imageSrc: '/asset/img/Reine.jpg',
    linkedin: 'https://www.linkedin.com/in/ralmonterey/',
    github: 'https://github.com/reindezvvous',
  },
  {
    name: 'Zyrah Mae Dotollo',
    imageSrc: '/asset/img/Zyrah.JPG',
    linkedin: 'https://www.linkedin.com/in/zyrah-mae-m-dotollo/',
    github: 'https://github.com/toschiiiii',
  },
  {
    name: 'Paul Daniel Castillejo',
    imageSrc: '/asset/img/Paul.jpg',
    linkedin: 'https://www.linkedin.com/in/paul-daniel-castillejo/',
  },
];

function initialsFromName(name: string) {
  const parts = name.split(' ').map(s => s.trim()).filter(Boolean);
  const a = parts[0]?.[0] ?? '';
  const b = parts[parts.length - 1]?.[0] ?? '';
  return (a + b).toUpperCase();
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  );
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
    </svg>
  );
}

const LINK_CLASS =
  'inline-flex items-center gap-1.5 px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest ' +
  'border border-neutral-400 text-black transition-colors hover:bg-black hover:text-white hover:border-black ' +
  'dark:border-neutral-600 dark:text-white dark:hover:bg-white dark:hover:text-black dark:hover:border-white ' +
  'hover:shadow-[0_8px_18px_-8px_rgba(0,0,0,0.5)] dark:hover:shadow-[0_0_16px_rgba(255,255,255,0.5)] ' +
  'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black dark:focus-visible:outline-white';

export default function AboutPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-transparent text-black dark:text-white">
      <Header>
        <Button onClick={() => router.push('/')} className="w-fit pl-3 pr-4">
          <ArrowLeft className="w-4 h-4" />
          Back
        </Button>
        <ThemeToggle />
      </Header>
      <div className="p-4 md:p-10">
      <div className="w-full max-w-[1400px] mx-auto space-y-6">
        <Panel>
          <div className="flex flex-col gap-4">
            <div>
              <h1 className="text-2xl font-semibold tracking-tight dark:[text-shadow:0_0_22px_rgba(255,255,255,0.4)]">{APP_NAME}</h1>
              <div className="mt-2 text-sm text-neutral-600 dark:text-neutral-300 space-y-2">
                <p>
                  <span className="font-bold">Final Project in Linear Algebra (original team project)</span>
                </p>
                <p>
                  <span className="font-semibold">Project Goal:</span> Build a program/application that accepts an 
                  <span className="font-mono mx-1">m-by-n</span> matrix (where <span className="font-mono">m, n ≤ 5</span>) 
                  and returns bases for its four fundamental subspaces.
                </p>
                <p>
                  We implemented additional features including LaTeX equation copying, 
                  geometric visualization of subspaces in 2D/3D planes, and detailed calculation steps 
                  showing the Row Reduced Echelon Form (RREF) process.
                </p>
                <p>
                  {APP_NAME} is a reworked version of the original Four Fundamental Spaces Finder. It adds a
                  rank and dimension summary, an orthogonality check, example matrices, decimal input,
                  keyboard navigation, and a black and white interface.
                </p>
                <p className="font-medium text-neutral-900 dark:text-white pt-1">
                  Original app made by the Students of Polytechnic University of the Philippines by BSCS 2-2 students under Professor John Patrick B. Sta Maria
                </p>
              </div>
            </div>
          </div>
        </Panel>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {PEOPLE.map((p) => (
            <Panel key={p.name} className="group p-4 transition-colors hover:border-black dark:hover:border-white">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 shrink-0 overflow-hidden border border-neutral-300 dark:border-neutral-700 grayscale transition-[filter,box-shadow] duration-300 group-hover:grayscale-0 group-hover:shadow-[0_8px_24px_-8px_rgba(0,0,0,0.4)] dark:group-hover:shadow-[0_0_26px_rgba(255,255,255,0.45)] flex items-center justify-center">
                  {p.imageSrc ? (
                    <Image
                      src={p.imageSrc}
                      alt={p.name}
                      fill
                      sizes="64px"
                      className="object-cover"
                      priority={false}
                    />
                  ) : (
                    <div className="relative flex flex-col items-center justify-center leading-none w-full h-full">
                      <span className="text-sm font-bold text-neutral-900 dark:text-white">
                        {initialsFromName(p.name)}
                      </span>
                      <span className="mt-1 text-[10px] font-semibold text-neutral-500 dark:text-neutral-400">
                        Image
                      </span>
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <div className="text-sm font-bold text-neutral-900 dark:text-white truncate">{p.name}</div>
                  <div className="mt-1 text-xs font-medium text-neutral-500 dark:text-neutral-400">
                    Contributor
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {p.linkedin && (
                      <a
                        href={p.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.name} on LinkedIn`}
                        className={LINK_CLASS}
                      >
                        <LinkedinIcon className="w-3 h-3" />
                        LinkedIn
                      </a>
                    )}
                    {p.github && (
                      <a
                        href={p.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.name} on GitHub`}
                        className={LINK_CLASS}
                      >
                        <GithubIcon className="w-3 h-3" />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </Panel>
          ))}
        </div>
      </div>
      </div>
    </main>
  );
}
