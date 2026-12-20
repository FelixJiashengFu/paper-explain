import { describe, expect, it } from 'vitest'
import { chooseMode, previousState, scales } from './decode'

describe('Recurloop · decoding', () => {
  it('matches the reported two-pass throughput and quality at 1.3B', () => {
    const { best } = chooseMode('1.3B', 3, 350)
    expect(best.name).toBe('Full prefix (2)')
    expect(best.gain).toBeCloseTo(7.57)
    expect(best.retained).toBeCloseTo(92.85, 2)
    for (const scale of scales) {
      const rounded = Math.round(chooseMode(scale, 2, 350).rows[3].retained)
      expect(rounded).toBeGreaterThanOrEqual(87)
      expect(rounded).toBeLessThanOrEqual(93)
    }
  })
  it('keeps prompt passes separate from KV multiplicity', () => {
    expect(chooseMode('1.3B', 1, 350).best.name).toBe('Cached (3)')
    expect(chooseMode('1.3B', 2, 220.1).best.name).toBe('Full prefix (2)')
    expect(chooseMode('1.3B', 2, 220).best.name).toBe('Cached (2)')
    expect(chooseMode('1.3B', 3, 100).best).toBeUndefined()
  })
  it('allows the optimum to change with scale', () => {
    expect(chooseMode('400M', 3, 350).best.name).toBe('Full prefix (3)')
    expect(chooseMode('766M', 1, 350).best.name).toBe('Standard')
  })
  it('connects only earlier positions in the same document', () => {
    expect(previousState(4, 3)).toEqual({ token: 3, pass: 2 })
    expect(previousState(4, 1)).toBeNull()
    expect(previousState(4, 3, 4)).toBeNull()
  })
})
