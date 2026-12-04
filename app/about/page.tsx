'use client';

import React from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';
import { ArrowLeft } from 'lucide-react';
import { APP_NAME } from '@/lib/config';

type Person = {
  name: string;
  imageSrc?: string;
};

const PEOPLE: Person[] = [
  { name: 'Magalona, Adriel', imageSrc: '/asset/img/Adriel.png' },
  { name: 'Puti, Jude Vincent', imageSrc: '/asset/img/Vince.jpg' },
  { name: 'Lozano, Mac Edison', imageSrc: '/asset/img/Mac.jpg' },
  { name: 'Monterey, Reine Arabelle', imageSrc: '/asset/img/Reine.jpg' },
  { name: 'Dotollo, Zyrah Mae', imageSrc: '/asset/img/Zyrah.JPG' },
  { name: 'Castillejo, Paul Daniel', imageSrc: '/asset/img/Paul.jpg' },
];

function initialsFromName(name: string) {
  const parts = name
    .replace(',', ' ')
    .split(' ')
    .map(s => s.trim())
    .filter(Boolean);
  const a = parts[0]?.[0] ?? '';
  const b = parts[1]?.[0] ?? '';
  return (a + b).toUpperCase();
}

export default function AboutPage() {
  const router = useRouter();

  return (
    <main className="min-h-screen bg-white text-black dark:bg-black dark:text-white p-4 md:p-10">
      <div className="w-full max-w-[1400px] mx-auto space-y-6">
        <Panel>
          <div className="flex flex-col gap-4">
            <Button onClick={() => router.push('/')} className="w-fit pl-3 pr-4">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">{APP_NAME}</h1>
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
            <Panel key={p.name} className="p-4">
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 overflow-hidden border border-neutral-300 dark:border-neutral-700 grayscale flex items-center justify-center">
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
                </div>
              </div>
            </Panel>
          ))}
        </div>
      </div>
    </main>
  );
}
