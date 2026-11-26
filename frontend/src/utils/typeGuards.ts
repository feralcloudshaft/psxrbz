// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export const isRecord = (value: unknown): value is Record<string, unknown> => (
  typeof value === 'object' && value !== null
)
