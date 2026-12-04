import { Fraction, Matrix, CalculationStep } from '@/lib/math';
import {
  colSpaceExplanation,
  rowSpaceExplanation,
  nullSpaceExplanation,
  leftNullSpaceExplanation,
} from '@/lib/explain';

export const MAX_SIZE = 5;

export interface SpacesResult {
  rank: number;
  steps: CalculationStep[];
  pivots: number[];
  rrefMatrix: Matrix;

  transposeSteps: CalculationStep[];
  transposePivots: number[];
  transposeMatrix: Matrix | null;
  transposeRrefMatrix: Matrix | null;

  colSpace: string[];
  rowSpace: string[];
  nullSpace: string[];
  leftNullSpace: string[];

  colSpaceExpl: string;
  rowSpaceExpl: string;
  nullSpaceExpl: string;
  leftNullSpaceExpl: string;
}

/** Reads the (rows x cols) window of the fixed 5x5 input storage into a Matrix. */
export function matrixFromInputs(rows: number, cols: number, inputs: string[]): Matrix {
  const m = new Matrix(rows, cols);
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const f = Fraction.parse(inputs[r * MAX_SIZE + c] ?? '');
      m.set(r, c, f ?? Fraction.zero);
    }
  }
  return m;
}

/** Runs the whole computation in one place: RREF of A and A^T, and all four bases. */
export function computeSpaces(rows: number, cols: number, inputs: string[]): SpacesResult {
  const m = matrixFromInputs(rows, cols, inputs);

  const { rrefMatrix, pivots, steps } = m.rrefWithSteps();
  const colSpace = m.columnSpaceBasis(pivots);
  const nullSpace = m.nullSpaceBasis(rrefMatrix, pivots);

  const result: SpacesResult = {
    rank: pivots.length,
    steps,
    pivots,
    rrefMatrix,
    transposeSteps: [],
    transposePivots: [],
    transposeMatrix: null,
    transposeRrefMatrix: null,
    colSpace,
    rowSpace: [],
    nullSpace,
    leftNullSpace: [],
    colSpaceExpl: colSpaceExplanation(pivots),
    rowSpaceExpl: '',
    nullSpaceExpl: nullSpaceExplanation(cols, pivots),
    leftNullSpaceExpl: '',
  };

  try {
    const mT = m.transposed();
    const t = mT.rrefWithSteps();
    const fromTranspose = mT.columnSpaceBasis(t.pivots);
    result.transposeSteps = t.steps;
    result.transposePivots = t.pivots;
    result.transposeMatrix = mT;
    result.transposeRrefMatrix = t.rrefMatrix;
    result.rowSpace = fromTranspose.length > 0 ? fromTranspose : m.rowSpaceBasisFromRref(rrefMatrix);
    result.leftNullSpace = mT.nullSpaceBasis(t.rrefMatrix, t.pivots);
    result.rowSpaceExpl = rowSpaceExplanation(t.pivots);
    result.leftNullSpaceExpl = leftNullSpaceExplanation(rows, t.pivots);
  } catch {
    result.rowSpace = m.rowSpaceBasisFromRref(rrefMatrix);
    result.leftNullSpace = ['[ 0 ]\n(trivial)'];
    result.rowSpaceExpl = 'The row space R(A) is taken from the nonzero rows of RREF(A).';
    result.leftNullSpaceExpl = 'The left null space N(Aᵗ) could not be computed for this input.';
  }

  return result;
}
