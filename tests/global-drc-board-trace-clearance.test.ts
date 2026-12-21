import { expect, test } from "bun:test"
import { getTraceToTraceClearance } from "../lib/solvers/GlobalDrcForceImproveSolver/solverHelpers"

test("the trace clearance is the board's minimum trace to pad edge gap", () => {
  expect(getTraceToTraceClearance({ minTraceToPadEdgeClearance: 0.15 })).toBe(
    0.15,
  )
})

test("a board that sets no trace clearance keeps 0.1 mm", () => {
  expect(getTraceToTraceClearance({})).toBe(0.1)
})
