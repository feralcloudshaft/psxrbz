// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { Chart, registerables } from 'chart.js'
import annotationPlugin from 'chartjs-plugin-annotation'
import 'chartjs-adapter-date-fns'

// Cached pages keep their charts alive. Register shared plugins before any
// instance is created, so a later page cannot add an uninitialized plugin.
Chart.register(...registerables, annotationPlugin)

export { Chart }
