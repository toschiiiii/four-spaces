import { Fraction } from '@/lib/math';

/** Turns basis strings like "[1]\n[2]\n" into exact Fraction vectors. Trivial bases give []. */
export function parseBasis(vectors: string[]): Fraction[][] {
  const out: Fraction[][] = [];
  for (const v of vectors) {
    if (v.includes('(trivial)')) continue;
    const comps = v
      .split('\n')
      .map(l => l.trim())
      .filter(l => l.startsWith('[') && l.endsWith(']'))
      .map(l => Fraction.parse(l.slice(1, -1)) ?? Fraction.zero);
    if (comps.length > 0) out.push(comps);
  }
  return out;
}

export function dot(a: Fraction[], b: Fraction[]): Fraction {
  let sum = Fraction.zero;
  const n = Math.min(a.length, b.length);
  for (let i = 0; i < n; i++) sum = sum.add(a[i].mul(b[i]));
  return sum;
}

export interface OrthogonalityCheck {
  label: string;
  pairs: number;
  holds: boolean;
}

/** Checks every basis vector of one space against every basis vector of the other. */
export function checkOrthogonal(label: string, a: string[], b: string[]): OrthogonalityCheck {
  const A = parseBasis(a);
  const B = parseBasis(b);
  let holds = true;
  for (const u of A) {
    for (const v of B) {
      if (dot(u, v).numerator !== 0) holds = false;
    }
  }
  return { label, pairs: A.length * B.length, holds };
}
