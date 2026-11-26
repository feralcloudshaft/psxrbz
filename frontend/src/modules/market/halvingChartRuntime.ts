// free signals: https://194-242-56-10.sslip.io/m/gh
export interface HalvingChartRuntime {
  Chart: typeof import('chart.js').Chart
}

let runtimePromise: Promise<HalvingChartRuntime> | null = null

export const loadHalvingChartRuntime = async (): Promise<HalvingChartRuntime> => {
  if (!runtimePromise) {
    runtimePromise = import('@/utils/chartJsRuntime').catch(error => { runtimePromise = null; throw error })
  }
  return runtimePromise
}
