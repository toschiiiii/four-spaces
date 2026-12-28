import React from 'react';
import { Panel } from './ui/Panel';
import { SubspacePlot3D } from './SubspacePlot3D';
import { parseVectorDoubles } from '@/lib/math';
import { cn } from '@/lib/utils';

export type GeometricSpaceChoice = 'C(A)' | 'R(A)' | 'N(A)' | 'N(Aᵗ)';

interface GeometricSectionProps {
  selection: GeometricSpaceChoice;
  setSelection: (s: GeometricSpaceChoice) => void;
  rows: number;
  cols: number;
  colSpace: string[];
  rowSpace: string[];
  nullSpace: string[];
  leftNullSpace: string[];
}

export function GeometricSection({ 
    selection, setSelection, rows, cols, 
    colSpace, rowSpace, nullSpace, leftNullSpace 
}: GeometricSectionProps) {

    const choices: GeometricSpaceChoice[] = ['C(A)', 'R(A)', 'N(A)', 'N(Aᵗ)'];
    
    const getAmbientDimension = (s: GeometricSpaceChoice) => {
        switch (s) {
            case 'C(A)': case 'N(Aᵗ)': return rows;
            case 'R(A)': case 'N(A)': return cols;
        }
    };

    const getBasis = (s: GeometricSpaceChoice) => {
        switch (s) {
            case 'C(A)': return colSpace;
            case 'R(A)': return rowSpace;
            case 'N(A)': return nullSpace;
            case 'N(Aᵗ)': return leftNullSpace;
        }
    };

    // Black and white theme: every space is drawn in white on the black plot canvas.
    const getAccentColor = () => 'rgb(255, 255, 255)';

    const ambient = getAmbientDimension(selection);
    const rawBasis = getBasis(selection);

    return (
        <Panel>
            <div className="flex items-center justify-between mb-4">
                <h3 className="text-[13px] font-semibold uppercase tracking-widest">Geometry</h3>
            </div>

            <div className="flex border border-neutral-300 dark:border-neutral-700 mb-4">
                {choices.map(choice => (
                    <button
                        key={choice}
                        onClick={() => setSelection(choice)}
                        className={cn(
                            "flex-1 py-2 text-xs font-mono transition-colors",
                            selection === choice 
                                ? "bg-black text-white dark:bg-white dark:text-black dark:shadow-[0_0_10px_rgba(255,255,255,0.55)]" 
                                : "text-neutral-500 hover:text-black dark:text-neutral-400 dark:hover:text-white"
                        )}
                    >
                        {choice}
                    </button>
                ))}
            </div>

            <div className="flex justify-between text-xs text-neutral-500 mb-2">
                <span>Ambient space: ℝ{ambient}</span>
                {rawBasis.length > 0 && <span>Basis vectors: {rawBasis.length}</span>}
            </div>

            {rawBasis.length === 0 ? (
                <div className="flex items-center justify-center h-[300px] border border-dashed border-neutral-400 dark:border-neutral-600">
                    <span className="text-neutral-500 text-sm">Waiting...</span>
                </div>
            ) : (ambient >= 1 && ambient <= 3) ? (
                <SubspacePlot3D
                    basisVectors={rawBasis.map(v => {
                        const vec = parseVectorDoubles(v, 3);
                        return vec;
                    })}
                    accentColor={getAccentColor()}
                />
            ) : (
                <div className="flex items-center justify-center h-[300px] border border-dashed border-neutral-400 dark:border-neutral-600 p-6 text-center">
                    <span className="text-neutral-500 text-sm">
                        Graph available when the ambient space is ℝ¹, ℝ² or ℝ³. <br/>
                        Current ambient dimension is ℝ{ambient}.
                    </span>
                </div>
            )}
        </Panel>
    );
}
