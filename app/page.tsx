'use client';

import React, { useEffect, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Bolt, RotateCcw } from 'lucide-react';
import { Panel } from '@/components/ui/Panel';
import { Button } from '@/components/ui/Button';
import { Header, SOLID_BAR, SOLID_RAIL } from '@/components/ui/Header';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { MatrixInput } from '@/components/MatrixInput';
import { RrefSection } from '@/components/RrefSection';
import { SpaceSection } from '@/components/SpaceSection';
import { SummaryPanel } from '@/components/SummaryPanel';
import { GeometricSection, GeometricSpaceChoice } from '@/components/GeometricSection';
import { RowSpaceDerivation } from '@/components/RowSpaceDerivation';
import { NullSpaceDerivation } from '@/components/NullSpaceDerivation';
import { LeftNullSpaceDerivation } from '@/components/LeftNullSpaceDerivation';
import { computeSpaces, MAX_SIZE, SpacesResult } from '@/lib/spaces';
import { APP_NAME, APP_TAGLINE } from '@/lib/config';
import { cn } from '@/lib/utils';

const INITIAL_ROWS = 1;
const INITIAL_COLS = 1;
const STORAGE_KEY = 'four-spaces:state:v2';

const EMPTY_INPUTS = () => Array<string>(MAX_SIZE * MAX_SIZE).fill('');

const EXAMPLES: { label: string; data: string[][] }[] = [
  { label: 'Full rank', data: [['2', '1', '0'], ['1', '3', '1'], ['0', '1', '2']] },
  { label: 'Rank deficient', data: [['1', '2', '3'], ['2', '4', '6'], ['1', '0', '1']] },
  { label: 'Wide 2x4', data: [['1', '2', '0', '1'], ['0', '0', '1', '3']] },
  { label: 'Tall 4x2', data: [['1', '0'], ['0', '1'], ['1', '1'], ['2', '3']] },
];

function SizePicker({ label, value, onPick }: { label: string; value: number; onPick: (n: number) => void }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-[11px] font-medium uppercase tracking-widest text-neutral-500">{label}</span>
      <div className="flex border border-neutral-400 dark:border-neutral-600">
        {Array.from({ length: MAX_SIZE }, (_, i) => i + 1).map(n => (
          <button
            key={n}
            onClick={() => onPick(n)}
            className={cn(
              'w-9 h-8 text-xs font-mono transition-colors',
              value === n
                ? 'bg-black text-white dark:bg-white dark:text-black dark:shadow-[0_0_12px_rgba(255,255,255,0.5)]'
                : 'text-neutral-500 hover:text-black dark:hover:text-white'
            )}
          >
            {n}
          </button>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const router = useRouter();
  const [rows, setRows] = useState(INITIAL_ROWS);
  const [cols, setCols] = useState(INITIAL_COLS);
  const [inputs, setInputs] = useState<string[]>(EMPTY_INPUTS);
  const [result, setResult] = useState<SpacesResult | null>(null);
  const [geoSelection, setGeoSelection] = useState<GeometricSpaceChoice>('C(A)');
  const [hasHydrated, setHasHydrated] = useState(false);

  // The 5x5 storage grid is shown as a dense rows x cols grid.
  const gridValues = useMemo(() => {
    const dense: string[] = [];
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        dense.push(inputs[r * MAX_SIZE + c] ?? '');
      }
    }
    return dense;
  }, [inputs, rows, cols]);

  // Restore the last session (same tab only).
  useEffect(() => {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (raw) {
        const saved = JSON.parse(raw) as {
          rows?: number;
          cols?: number;
          inputs?: string[];
          calculated?: boolean;
          geoSelection?: GeometricSpaceChoice;
        };
        const r = typeof saved.rows === 'number' ? saved.rows : INITIAL_ROWS;
        const c = typeof saved.cols === 'number' ? saved.cols : INITIAL_COLS;
        const inp = Array.from({ length: MAX_SIZE * MAX_SIZE }, (_, i) =>
          typeof saved.inputs?.[i] === 'string' ? (saved.inputs[i] as string) : ''
        );
        setRows(r);
        setCols(c);
        setInputs(inp);
        if (saved.geoSelection) setGeoSelection(saved.geoSelection);
        if (saved.calculated) setResult(computeSpaces(r, c, inp));
      }
    } catch {
      sessionStorage.removeItem(STORAGE_KEY);
    } finally {
      setHasHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hasHydrated) return;
    sessionStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ rows, cols, inputs, calculated: result !== null, geoSelection })
    );
  }, [rows, cols, inputs, result, geoSelection, hasHydrated]);

  const handleCalculate = () => setResult(computeSpaces(rows, cols, inputs));

  const handleReset = () => {
    setRows(INITIAL_ROWS);
    setCols(INITIAL_COLS);
    setInputs(EMPTY_INPUTS());
    setResult(null);
  };

  const handleInputChange = (denseIndex: number, val: string) => {
    // integers, decimals (0.5) and fractions (1/2)
    if (!/^-?\d*\.?\d*(\/\d*\.?\d*)?$/.test(val)) return;
    const r = Math.floor(denseIndex / cols);
    const c = denseIndex % cols;
    const next = [...inputs];
    next[r * MAX_SIZE + c] = val;
    setInputs(next);
  };

  const loadExample = (data: string[][]) => {
    const r = data.length;
    const c = data[0].length;
    const next = EMPTY_INPUTS();
    data.forEach((row, i) => row.forEach((v, j) => (next[i * MAX_SIZE + j] = v)));
    setRows(r);
    setCols(c);
    setInputs(next);
    setResult(computeSpaces(r, c, next));
  };

  return (
    <main className="min-h-screen bg-transparent text-black dark:text-white lg:grid lg:grid-cols-[400px_minmax(0,1fr)]">
      {/* Left rail: brand, matrix input, controls */}
      <aside className={cn('relative z-40 flex flex-col gap-8 p-6 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto', SOLID_RAIL)}>
        <div className={cn('sticky top-0 z-20 -mx-6 -mt-6 flex flex-col justify-center px-6 py-5 lg:-top-6 lg:h-[104px] lg:py-0', SOLID_BAR)}>
          <h1 className="text-3xl font-semibold tracking-tight dark:[text-shadow:0_0_24px_rgba(255,255,255,0.4)]">{APP_NAME}</h1>
          <p className="mt-2 text-sm text-neutral-500 dark:text-neutral-400">{APP_TAGLINE}</p>
        </div>

        <section className="space-y-4">
          <div>
            <h2 className="text-[13px] font-semibold uppercase tracking-widest">Matrix A</h2>
            <p className="mt-1 text-xs text-neutral-500">
              Integers, fractions (1/2) or decimals (0.5). Arrow keys move between cells, Enter calculates.
            </p>
          </div>
          <SizePicker label="Rows" value={rows} onPick={n => { setRows(n); setResult(null); }} />
          <SizePicker label="Cols" value={cols} onPick={n => { setCols(n); setResult(null); }} />
          <div className="pt-2 pb-1">
            <MatrixInput
              rows={rows}
              cols={cols}
              values={gridValues}
              onChange={handleInputChange}
              onSubmit={handleCalculate}
            />
          </div>
          <div className="flex gap-3">
            <Button onClick={handleCalculate} className="flex-1 justify-center">
              <Bolt className="w-4 h-4" />
              Calculate
            </Button>
            <Button onClick={handleReset} variant="secondary" className="flex-1 justify-center">
              <RotateCcw className="w-4 h-4" />
              Reset
            </Button>
          </div>
        </section>

        <section>
          <p className="text-[11px] font-medium uppercase tracking-widest text-neutral-500 mb-2">Examples</p>
          <div className="flex flex-wrap gap-2">
            {EXAMPLES.map(ex => (
              <button
                key={ex.label}
                onClick={() => loadExample(ex.data)}
                className="px-3 py-1.5 text-xs border border-neutral-300 hover:border-black hover:bg-black hover:text-white transition-all hover:shadow-[0_8px_20px_-10px_rgba(0,0,0,0.5)] dark:border-neutral-700 dark:hover:border-white dark:hover:bg-white dark:hover:text-black dark:hover:shadow-[0_0_18px_rgba(255,255,255,0.45)]"
              >
                {ex.label}
              </button>
            ))}
          </div>
        </section>

        <p className="mt-auto pt-6 border-t border-neutral-300 dark:border-neutral-700 text-xs text-neutral-500">
          {APP_NAME} is a reworked version of the Four Fundamental Spaces Finder by BSCS 2-2 Group 5.
        </p>
      </aside>

      {/* Right: results workspace */}
      <section className="min-w-0">
        <Header className="lg:h-[104px]">
          <h2 className="text-[13px] font-semibold uppercase tracking-widest">
            {result ? `Results for a ${rows} x ${cols} matrix` : 'Results'}
          </h2>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Button variant="secondary" onClick={() => router.push('/about')}>
              About
            </Button>
          </div>
        </Header>

        <div className="p-6 lg:p-10 space-y-8">
        {!result && (
          <div className="border border-dashed border-neutral-400 dark:border-neutral-600 p-10 lg:p-16">
            <p className="text-2xl font-semibold tracking-tight">Enter a matrix, then press Calculate.</p>
            <p className="mt-3 max-w-xl text-sm text-neutral-500 dark:text-neutral-400">
              You will get the row reduction step by step, a basis for each of the four fundamental subspaces,
              their dimensions, and a 3D view of each one. Try an example from the left to see it in action.
            </p>
            <div className="mt-8 grid grid-cols-2 xl:grid-cols-4 gap-4 font-mono text-sm">
              {['C(A)', 'R(A)', 'N(A)', 'N(Aᵗ)'].map(name => (
                <div key={name} className="border border-neutral-300 dark:border-neutral-700 p-4">
                  {name}
                </div>
              ))}
            </div>
          </div>
        )}

        {result && (
          <>
            <SummaryPanel
              rows={rows}
              cols={cols}
              rank={result.rank}
              colSpace={result.colSpace}
              rowSpace={result.rowSpace}
              nullSpace={result.nullSpace}
              leftNullSpace={result.leftNullSpace}
            />

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
              <div className="space-y-6">
                <SpaceSection
                  title="Column space C(A)"
                  dimension={result.rank}
                  vectors={result.colSpace}
                  explanation={result.colSpaceExpl}
                />
                <SpaceSection
                  title="Row space R(A)"
                  dimension={result.rank}
                  vectors={result.rowSpace}
                  explanation={result.rowSpaceExpl}
                >
                  {result.transposeMatrix && result.transposeRrefMatrix && result.rowSpace.length > 0 && (
                    <RowSpaceDerivation
                      transposeMatrix={result.transposeMatrix}
                      transposeRrefMatrix={result.transposeRrefMatrix}
                      basisVectors={result.rowSpace}
                    />
                  )}
                </SpaceSection>
              </div>
              <div className="space-y-6">
                <SpaceSection
                  title="Null space N(A)"
                  dimension={cols - result.rank}
                  vectors={result.nullSpace}
                  explanation={result.nullSpaceExpl}
                >
                  {result.nullSpace.length > 0 && (
                    <NullSpaceDerivation
                      rrefMatrix={result.rrefMatrix}
                      pivots={result.pivots}
                      basisVectors={result.nullSpace}
                    />
                  )}
                </SpaceSection>
                <SpaceSection
                  title="Left null space N(Aᵗ)"
                  dimension={rows - result.rank}
                  vectors={result.leftNullSpace}
                  explanation={result.leftNullSpaceExpl}
                >
                  {result.transposeRrefMatrix && result.leftNullSpace.length > 0 && (
                    <LeftNullSpaceDerivation
                      transposeRrefMatrix={result.transposeRrefMatrix}
                      transposePivots={result.transposePivots}
                      basisVectors={result.leftNullSpace}
                    />
                  )}
                </SpaceSection>
              </div>
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-start">
              <GeometricSection
                selection={geoSelection}
                setSelection={setGeoSelection}
                rows={rows}
                cols={cols}
                colSpace={result.colSpace}
                rowSpace={result.rowSpace}
                nullSpace={result.nullSpace}
                leftNullSpace={result.leftNullSpace}
              />
              {(result.steps.length > 0 || result.transposeSteps.length > 0) && (
                <div className="space-y-6 min-w-0">
                  <RrefSection title="RREF process (A)" steps={result.steps} pivots={result.pivots} isTranspose={false} />
                  <RrefSection
                    title="RREF process (Aᵗ)"
                    steps={result.transposeSteps}
                    pivots={result.transposePivots}
                    isTranspose={true}
                  />
                </div>
              )}
            </div>
          </>
        )}
        </div>
      </section>
    </main>
  );
}
