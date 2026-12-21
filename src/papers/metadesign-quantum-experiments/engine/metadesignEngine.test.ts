import { describe, expect, it } from 'vitest'
import {
  CIRCUIT_TARGET_CLASSES,
  GRAPH_TARGET_CLASSES,
  MAIN_TARGET_CLASSES,
  MAIN_VOCAB,
} from '../data/metadesignData'
import {
  computeAmplitudeFidelity,
  computeDirectOptScaling,
  computeLlamaMemory,
  estimateSeq2SeqParams,
  evaluateOpticalProgram,
  simulateCircuitProgram,
  simulateGraphStateProgram,
  tokenizeMainSequence,
} from './metadesignEngine'

describe('Meta-design FLOP scaling & fidelity equations (SI Sec. 1 & Methods)', () => {
  it('reproduces SI Section 1 FLOP lower bounds for k=3 exactly', () => {
    const n4 = computeDirectOptScaling(4, 3)
    expect(n4.flopsApprox).toBe(486)
    expect(n4.flopsExact).toBe(405) // Rounds directly to Fig. 1's 4 × 10^2
    expect(n4.freeParams).toBe(54)

    const n6 = computeDirectOptScaling(6, 3)
    expect(n6.flopsApprox).toBe(32_805)
    expect(n6.perfectMatchings).toBe(15)

    const n8 = computeDirectOptScaling(8, 3)
    expect(n8.flopsApprox).toBe(2_755_620)
    expect(n8.perfectMatchings).toBe(105)

    const n20 = computeDirectOptScaling(20, 3)
    expect(n20.flopsApprox).toBeCloseTo(2.283e19, -16)
    expect(n20.freeParams).toBe(1710)
  })

  it('reproduces Methods fidelity worked examples exactly', () => {
    expect(computeAmplitudeFidelity([1, 0], [1, 0])).toBeCloseTo(1, 12)
    expect(computeAmplitudeFidelity([1, 0], [0, 1])).toBeCloseTo(0, 12)
    expect(computeAmplitudeFidelity([1, 0], [Math.SQRT1_2, Math.SQRT1_2])).toBeCloseTo(0.5, 12)

    // |GHZ4> = (|0000> + |1111>)/sqrt(2), |psi> = |0000>/sqrt(2) + |1111>/2 + |1100>/2
    const fGhz4 = computeAmplitudeFidelity([Math.SQRT1_2, Math.SQRT1_2, 0], [Math.SQRT1_2, 0.5, 0.5])
    expect(fGhz4).toBeCloseTo((3 + 2 * Math.SQRT2) / 8, 12)
  })

  it('audits Seq2Seq parameter counts and Llama-3-8B QLoRA memory (SI Tables 1–2)', () => {
    const mainNoBias = estimateSeq2SeqParams({ nEmb: 512, nLayer: 18, vocabSize: 51, srcLen: 640, tgtLen: 640 })
    const mainBias = estimateSeq2SeqParams({
      nEmb: 512,
      nLayer: 18,
      vocabSize: 51,
      srcLen: 640,
      tgtLen: 640,
      bias: true,
    })
    expect(mainNoBias / 1e6).toBeCloseTo(132.9, 1)
    expect(mainBias / 1e6).toBeCloseTo(133.14, 2)

    const full = computeLlamaMemory(4, 'full')
    expect(full.staticTotalGb).toBe(90.7)
    expect(full.fitsSingle40Gb).toBe(false)

    const qlora = computeLlamaMemory(4, 'qlora')
    expect(qlora.staticTotalGb).toBe(5.5)
    expect(qlora.grandTotalGb).toBeCloseTo(11.5, 6)
    expect(qlora.fitsSingle40Gb).toBe(true)
    expect(computeLlamaMemory(24, 'qlora').fitsSingle40Gb).toBe(false)
  })
})

describe('Main-task tokenizer (data_main/tok.json)', () => {
  it('contains all 51 shared tokens and tokenizes code/state sequences greedily', () => {
    expect(Object.keys(MAIN_VOCAB)).toHaveLength(51)
    const stateRes = tokenizeMainSequence('+1[axbxcxdx]+1[aybycydy]')
    expect(stateRes.unknownChars).toHaveLength(0)
    expect(stateRes.tokens[0].id).toBe(1) // <SOS>
    expect(stateRes.tokens.at(-1)?.id).toBe(2) // <EOS>
    expect(stateRes.tokens.some((t) => t.token === 'ax')).toBe(true)
    expect(stateRes.tokens.some((t) => t.token === 'dy')).toBe(true)
    // SI Table 3 omits position letters a–h for readability; raw 'x' is not in tok.json.
    expect(tokenizeMainSequence('+1[xxxx]').unknownChars).toEqual(['x', 'x', 'x', 'x'])

    const codeRes = tokenizeMainSequence('for ii in range(N):\n    e(1+2*ii,2+2*ii,0,0,1)')
    expect(codeRes.unknownChars).toHaveLength(0)
    expect(codeRes.tokens.map((t) => t.id)).toContain(43) // for ii in range(N):
    expect(codeRes.tokens.map((t) => t.id)).toContain(45) // 4-space indent
    expect(codeRes.tokens.map((t) => t.id)).toContain(46) // e(
  })
})

describe('PyTheus quantum optics meta-solution verification (Fig. 1 & Fig. 4)', () => {
  it('verifies Spin-1/2 exact extrapolation with Fibonacci ket counts', () => {
    const fib = [5, 8, 13, 21]
    for (let N = 0; N <= 3; N += 1) {
      const res = evaluateOpticalProgram('spin-half', N)
      expect(res.fidelity).toBeCloseTo(1, 12)
      expect(Object.keys(res.simulatedState)).toHaveLength(fib[N])
      expect(res.missingKets).toHaveLength(0)
      expect(res.extraKets).toHaveLength(0)
    }
  })

  it('verifies Majumdar–Ghosh exact extrapolation matching SI Table 3', () => {
    const expectedCounts = [6, 12, 30, 60]
    for (let N = 0; N <= 3; N += 1) {
      const res = evaluateOpticalProgram('mg', N)
      expect(res.fidelity).toBeCloseTo(1, 12)
      expect(Object.keys(res.simulatedState)).toHaveLength(expectedCounts[N])
      if (N === 0) {
        expect(res.simulatedState.xyxy).toBe(2)
        expect(res.simulatedState.xxyy).toBe(-1)
      }
    }
  })

  it('documents Fig. 1 verbatim GHZ loop-color collision and its exact fix', () => {
    expect(evaluateOpticalProgram('ghz', 0, false).fidelity).toBeCloseTo(1, 12)
    const n1Verbatim = evaluateOpticalProgram('ghz', 1, false)
    expect(n1Verbatim.fidelity).toBeCloseTo(0, 12)
    expect(Object.keys(n1Verbatim.simulatedState).sort()).toEqual(['xxyyxx', 'yxxyyy'])

    for (let N = 0; N <= 3; N += 1) {
      expect(evaluateOpticalProgram('ghz', N, true).fidelity).toBeCloseTo(1, 12)
    }
  })

  it('reproduces Dyck 1 exact failure: F=1 for N<=2, 10/14 at N=3, 24/42 at N=4', () => {
    for (const [N, expectedCount] of [
      [0, 1],
      [1, 2],
      [2, 5],
    ] as const) {
      const res = evaluateOpticalProgram('dyck1', N)
      expect(res.fidelity).toBeCloseTo(1, 12)
      expect(res.matchedKets).toHaveLength(expectedCount)
    }

    const n3 = evaluateOpticalProgram('dyck1', 3)
    expect(n3.fidelity).toBeCloseTo(10 / 14, 12)
    expect(n3.extraKets).toHaveLength(0)
    expect(n3.missingKets.sort()).toEqual(['yyyyzzzzxx', 'yyyzyzzzxx', 'yyzyyzzzxx', 'yzyyyzzzxx'])

    const n4 = evaluateOpticalProgram('dyck1', 4)
    expect(n4.fidelity).toBeCloseTo(24 / 42, 12)
    expect(n4.extraKets).toHaveLength(0)
  })
})

describe('Quantum circuit & graph state verification (Fig. 5 & SI Tables 6–8)', () => {
  it('verifies GHZ, AKLT, and MG circuits for NN = 0..3', () => {
    for (let NN = 0; NN <= 3; NN += 1) {
      expect(simulateCircuitProgram('ghz', NN).fidelity).toBeCloseTo(1, 12)
      const aklt = simulateCircuitProgram('aklt', NN)
      const mg = simulateCircuitProgram('mg', NN)
      expect(aklt.fidelity).toBeCloseTo(1, 12)
      expect(mg.fidelity).toBeCloseTo(1, 12)
      // SI Table 7 anomaly check: AKLT and MG produce identical dimerized singlets.
      expect(aklt.stateTerms).toEqual(mg.stateTerms)
    }
  })

  it('verifies Linear, Ring (incl. NN=0 cancellation), and Star graph states for NN = 0..3', () => {
    const ring0 = simulateGraphStateProgram('ring', 0)
    expect(ring0.reducedEdges).toHaveLength(0)
    expect(ring0.canceledPairCount).toBe(3)
    expect(ring0.fidelityVsCanonical).toBe(1)

    for (let NN = 0; NN <= 3; NN += 1) {
      expect(simulateGraphStateProgram('linear', NN).fidelityVsCanonical).toBe(1)
      expect(simulateGraphStateProgram('ring', NN).fidelityVsCanonical).toBe(1)
      expect(simulateGraphStateProgram('star', NN).fidelityVsCanonical).toBe(1)
    }
  })

  it('accounts for all 20 main, 14 circuit, and 3 graph state benchmark classes', () => {
    expect(MAIN_TARGET_CLASSES).toHaveLength(20)
    expect(MAIN_TARGET_CLASSES.filter((c) => c.correctStates === 'inf')).toHaveLength(6)
    expect(MAIN_TARGET_CLASSES.filter((c) => c.correctStates === 3)).toHaveLength(6)
    expect(MAIN_TARGET_CLASSES.filter((c) => c.correctStates === 2)).toHaveLength(4)
    expect(MAIN_TARGET_CLASSES.filter((c) => c.correctStates === 1)).toHaveLength(4)

    expect(CIRCUIT_TARGET_CLASSES).toHaveLength(14)
    expect(CIRCUIT_TARGET_CLASSES.filter((c) => c.correctStates === 'inf')).toHaveLength(5)
    expect(CIRCUIT_TARGET_CLASSES.filter((c) => c.correctStates === 2)).toHaveLength(5)
    expect(CIRCUIT_TARGET_CLASSES.filter((c) => c.correctStates === 1)).toHaveLength(3)
    expect(CIRCUIT_TARGET_CLASSES.filter((c) => c.correctStates === 0)).toHaveLength(1)

    expect(GRAPH_TARGET_CLASSES).toHaveLength(3)
  })
})
