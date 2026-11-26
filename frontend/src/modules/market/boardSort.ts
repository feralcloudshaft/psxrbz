// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
export function nextBoardSort<Field extends string>(
  current: { field: Field; direction: 'asc' | 'desc' }, field: Field,
): { field: Field; direction: 'asc' | 'desc' } {
  return { field, direction: current.field === field && current.direction === 'desc' ? 'asc' : 'desc' }
}
