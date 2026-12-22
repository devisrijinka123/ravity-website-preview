import { esc, icon } from './common.mjs'

// Every product preview resolves to an app module and its initial workspace.
const demos = {
  'interfaces/products/bom-fault-analytics.webp': ['engineering', 'bom-faults'],
  'interfaces/products/mission-profile.webp': ['engineering', 'mission-profile'],
  'interfaces/products/battery-prognosis.webp': ['battery', 'battery-prognosis'],
  'interfaces/products/homologation-compliance.webp': ['engineering', 'homologation'],
  'interfaces/solutions/bill-of-materials-analytics.webp': ['engineering', 'component-impact'],
  'interfaces/solutions/battery-passport.webp': ['battery', 'pack-history'],
  'interfaces/products/battery-passport.webp': ['battery', 'battery-passport'],
  'walkthrough.webp': ['engineering', 'battery-charging'],
  'interfaces/products/vehicle-failure-prediction.webp': ['analysis', 'vehicle-failure'],
  'interfaces/products/dtc-analytics.webp': ['analysis', 'fault-codes'],
  'interfaces/products/driver-analytics.webp': ['analysis', 'driver-analytics'],
  'interfaces/solutions/defect-correlation.webp': ['analysis', 'defect-correlation'],
  'interfaces/solutions/driver-coaching.webp': ['analysis', 'driver-coaching'],
  'interfaces/products/road-condition.webp': ['maps', 'road-condition'],
  'interfaces/products/fleet-platform.webp': ['maps', 'fleet-overview'],
  'interfaces/products/traffic-pattern-analytics.webp': ['maps', 'traffic-patterns'],
  'interfaces/products/emission-analytics.webp': ['maps', 'emissions'],
  'interfaces/solutions/road-condition.webp': ['maps', 'road-analysis'],
  'interfaces/products/b2c-connected-app.webp': ['phones', 'connected-app'],
  'interfaces/products/customer-mobile-app.webp': ['phones', 'driver-app'],
  'interfaces/sage/quality-sage.webp': ['sage', 'quality-sage'],
  'interfaces/sage/fleet-sage.webp': ['sage', 'fleet-sage'],
  'interfaces/products/warranty-and-recall.webp': ['service', 'warranty'],
  'interfaces/products/digital-twin.webp': ['engineering', 'digital-twin'],
  'interfaces/concepts/component-performance.webp': ['assembly', 'component-performance'],
  'interfaces/solutions/digital-twin.webp': ['engineering', 'vehicle-systems'],
  'interfaces/products/bom-optimization.webp': ['engineering', 'bom-optimization'],
  'interfaces/products/predictive-maintenance.webp': ['service', 'maintenance'],
  'interfaces/products/mobile-application.webp': ['insights', 'fleet-app'],
  'interfaces/products/usage-based-insurance.webp': ['insights', 'insurance'],
  'interfaces/products/predictive-intelligence.webp': ['analysis', 'predictive-intelligence'],
  'interfaces/products/real-time-compliance.webp': ['maps', 'real-time-compliance'],
  'interfaces/sage/engineering-sage.webp': ['sage', 'engineering-sage'],
  'interfaces/sage/customer-sage.webp': ['sage', 'customer-sage'],
  'interfaces/sage/compliance-sage.webp': ['sage', 'compliance-sage'],
  'interfaces/solutions/usage-based-insurance.webp': ['insights', 'insurance-trips'],
  'interfaces/solutions/self-managed-fleet.webp': ['maps', 'self-managed-fleet'],
  'interfaces/solutions/business-insights.webp': ['insights', 'fuel-insights'],
  'interfaces/solutions/predictive-maintenance.webp': ['service', 'alerts'],
  'interfaces/solutions/failure-prediction.webp': ['service', 'failure-alert'],
  'interfaces/solutions/dtc-prediction.webp': ['analysis', 'dtc-prediction'],
  'interfaces/products/post-delivery-inspection.webp': ['inspection', 'inspection'],
  'interfaces/solutions/post-delivery-inspection.webp': ['inspection', 'bumper-review'],
}

const resetIcon =
  '<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4v6h6M3.5 10a8.6 8.6 0 1 1 1.6 7"/></svg>'
const resetButton = `<button type="button" class="walk-reset" aria-label="Reset demo" title="Reset demo">${resetIcon}</button>`

export function walkthrough(title, asset, alt, section = 'detail') {
  if (!demos[asset]) return ''
  const [family, key] = demos[asset]
  const caption =
    family === 'assembly' ? 'Drag to rotate' : section === 'detail' ? 'Interactive demo' : esc(title)
  return `<div class="walkthrough walk-${section}" data-walkthrough="${family}" data-scene="${key}" data-title="${esc(title)}" role="group" aria-label="${esc(title)} interactive demo">
    <div class="walk-frame">
     <div class="walk-preview">
      <img src="/assets/${asset}" width="1440" height="960" loading="lazy" decoding="async" alt="${esc(alt)}">
     </div>
    </div>
    <div class="walk-caption">
      <span class="walk-name">${caption}</span>
      <div class="walk-tools">
      ${resetButton}
      <button type="button" class="walk-open" aria-label="Open ${esc(title)} in full screen" aria-haspopup="dialog" title="Full screen">${icon('expand', 17)}<span>Full screen</span></button>
      </div>
    </div>
  </div>`
}
export function theatre() {
  return `<div id="walk-viewer" role="dialog" aria-modal="true" aria-labelledby="walk-title" hidden>
    <div class="walk-bar">
      <h2 id="walk-title"></h2>
      <div class="walk-tools">
       ${resetButton}
       <button type="button" data-magnify aria-label="Zoom in" title="Zoom in">${icon('plus', 21)}</button>
       <button type="button" data-dismiss aria-label="Close full screen" title="Close full screen (Esc)">${icon('close', 22)}</button>
      </div>
    </div>
    <div class="walk-stage"><div class="walk-holder"></div></div>
    <div class="walk-steps" role="group" aria-label="Explore the demo"></div>
  </div>`
}
