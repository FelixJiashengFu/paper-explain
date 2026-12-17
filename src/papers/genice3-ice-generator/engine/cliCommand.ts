/**
 * Builds the exact CLI strings shown in Section 4.1 of the GenIce3 paper so the
 * interactive command builder can be checked against the manuscript verbatim.
 */

export type CliExporter = 'gromacs' | 'cif' | 'lammps'
export type CliUnitCell = 'one' | 'CS2' | 'CS1'

export interface CliOptions {
  unitcell: CliUnitCell
  rep: readonly [number, number, number]
  /** stacking sequence of cubic (c) / hexagonal (h) layers; only used by `one` */
  layers: string
  guests: { A12: boolean; A16: boolean }
  seed?: number
  polLoop1?: number
  polLoop2?: number
  targetPol?: readonly [number, number, number]
  exporter: CliExporter
}

/** The paper's 3456-molecule supercell = 16 waters x 6^3, so the `one` cell holds 16 waters. */
export const ONE_CELL_WATERS = 16

export function buildGeniceCommand(o: CliOptions): string {
  const parts: string[] = ['genice3', o.unitcell]
  const hasPol = o.targetPol !== undefined
  if (o.unitcell === 'one' && (o.layers !== 'hh' || hasPol)) parts.push('--layers', o.layers)
  parts.push('--rep', ...o.rep.map(String))
  if (o.seed !== undefined) parts.push('--seed', String(o.seed))
  if (o.polLoop1 !== undefined) parts.push('--pol_loop_1', String(o.polLoop1))
  if (o.polLoop2 !== undefined) parts.push('--pol_loop_2', String(o.polLoop2))
  if (o.targetPol) parts.push('--target_polarization', ...o.targetPol.map(String))
  if (o.unitcell === 'CS2') {
    if (o.guests.A12) parts.push('-g', 'A12=me')
    if (o.guests.A16) parts.push('-g', 'A16=me')
  }
  parts.push('-e', o.exporter)
  const ext = o.exporter === 'gromacs' ? 'gro' : o.exporter === 'cif' ? 'cif' : 'lmp'
  const base = o.unitcell === 'one' ? (hasPol ? 'polarized' : 'ice') : o.unitcell.toLowerCase()
  return `${parts.join(' ')} > ${base}.${ext}`
}
