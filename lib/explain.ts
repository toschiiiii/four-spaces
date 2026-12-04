// Plain-language explanations shown under each subspace.

function colsList(indices: number[]) {
  return indices.map(i => i + 1).join(", ");
}

export function colSpaceExplanation(pivots: number[]) {
  if (pivots.length === 0) {
    return "The RREF has no pivot columns, so the column space C(A) only contains the zero vector.";
  }
  if (pivots.length === 1) {
    return `The RREF has a pivot in column ${pivots[0] + 1}, so column ${pivots[0] + 1} of the original matrix is a basis for the column space C(A).`;
  }
  return `The pivot columns in the RREF are columns ${colsList(pivots)}, so those same columns from the original matrix form a basis for the column space C(A).`;
}

export function rowSpaceExplanation(transposePivots: number[]) {
  if (transposePivots.length === 0) {
    return "The RREF of Aᵗ has no pivot columns, so the row space R(A) only contains the zero vector.";
  }
  if (transposePivots.length === 1) {
    return `The RREF of Aᵗ has a pivot in column ${transposePivots[0] + 1}, so row ${transposePivots[0] + 1} of the original matrix is a basis vector for the row space R(A).`;
  }
  return `The pivot columns in the RREF of Aᵗ are columns ${colsList(transposePivots)}, so the corresponding rows of the original matrix form a basis for the row space R(A).`;
}

export function nullSpaceExplanation(numCols: number, pivots: number[]) {
  const pivotSet = new Set(pivots);
  const freeCols = Array.from({ length: numCols }, (_, i) => i).filter(i => !pivotSet.has(i));

  if (freeCols.length === 0) {
    return "All columns are pivot columns, so there are no free variables and the null space N(A) is trivial (only the zero vector).";
  }
  if (freeCols.length === 1) {
    return `Column ${freeCols[0] + 1} is a free variable, so the null space N(A) has one basis vector found by setting that free variable to 1 and the others to 0.`;
  }
  return `Columns ${colsList(freeCols)} are free variables, so the null space N(A) basis vectors are found by setting one free variable to 1 (others 0) and solving for the pivot variables.`;
}

export function leftNullSpaceExplanation(numRows: number, transposePivots: number[]) {
  const pivotSet = new Set(transposePivots);
  const freeCols = Array.from({ length: numRows }, (_, i) => i).filter(i => !pivotSet.has(i));

  if (freeCols.length === 0) {
    return "All columns of Aᵗ are pivot columns, so there are no free variables and the left null space N(Aᵗ) is trivial (only the zero vector).";
  }
  if (freeCols.length === 1) {
    return `Column ${freeCols[0] + 1} of Aᵗ is a free variable, so the left null space N(Aᵗ) has one basis vector found by setting that free variable to 1 and the others to 0.`;
  }
  return `Columns ${colsList(freeCols)} of Aᵗ are free variables, so the left null space N(Aᵗ) basis vectors are found by setting one free variable to 1 (others 0) and solving for the pivot variables.`;
}
