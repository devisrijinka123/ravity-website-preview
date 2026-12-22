# Maruti Suzuki models

## Fronx driving scene

The homepage features an original Three.js interpretation of the Maruti Suzuki Fronx Alpha Turbo in dual-tone silver. Its body panels, lights, glazing, trim and wheels are drawn in code in [fronx.mjs](fronx.mjs). The bodywork is procedural. The scene uses [two panoramic photographs](../../CREDITS.md#motion-and-typography) for the distant shore and reflections in the paint and glass.

- The [NEXA Fronx brochure](https://www.nexaexperience.com/content/dam/msil/nexa/in/en/assets/cars/fronx/documents/NEXA-Fronx-Brochure.pdf#page=19) provides the Indian dimensions of 3,995 mm in length, 1,765 mm in width, 1,550 mm in height and a 2,520 mm wheelbase. The model uses 195/60 R16 tyres.
- The [Suzuki Australia profile drawings](https://www.suzuki.com.au/wp-content/uploads/2025/08/Fronx-Hybrid-Brochure.pdf#page=6) provided additional references for the silhouette and proportions. The Indian model informed the trim, lamps and badging.

A single travel clock drives the projected road, passing lights, wheel rotation, point-cloud sweep and road pulses. Surface samples follow the body geometry in car coordinates so each point keeps its position as the camera moves. The three views use the same car throughout. The first follows the rear quarter through a covered roadway. The second looks across the car toward the shore at sunset. The final view rises above the roof after dark. Reduced-motion and WebGL fallback images use the same scene at the start of each view.

## Swift platform view

The fourth-generation Indian Swift ZXi+ inspired this procedural model. The module generates the vehicle, badging, light profiles, wheel motion and matching point cloud mathematically in Three.js. It ships without third-party model files, photographs or decal textures.

### Manufacturer references

- [Maruti Suzuki ARENA](https://www.marutisuzuki.com/arena/swift) gives the Indian car’s dimensions and colour choices.
- [Indian Swift brochure](https://www.marutisuzuki.com/content/dam/msil/arena/in/en/assets/cars/swift/brochures/Swift%20Brochure%20-%20Vertical%20-%205th%20Oct.pdf) shows the front and rear lights, precision-cut wheels, trim details and four dimensioned views. The model uses the Splendid Silver finish, a 2.45 m wheelbase and 185/65 R15 tyres.
- [Launch announcement](https://www.marutisuzuki.com/corporate/media/press-releases/2024/may/ms-launches-epic-new-swift-with-all-new-z-series-engine) identifies the fourth-generation design and glazing, lights and grille.
- [Suzuki South Africa](https://content.suzukiauto.co.za/hubfs/Swift%202024/Swift%20Brochure_October%202024/Suzuki%20Swift%20Digital%20Brochure_2024.pdf) lists front and rear wheel tracks for the Indian-built model with the same tyre specification.
- [Suzuki dimensional drawings](https://suzuki.bg/data/files/SUZUKI_SWIFT_MY24_PRICE_LIST_20260312.pdf) provide additional detail for panel seams, windscreen angles and rear glazing. The height, axle placement and ground clearance follow the Indian specification.

### Visual checks

Additional visual checks used a [rear three-quarter press image](https://motoringmatters.ie/wp-content/uploads/2023/12/Suzuki_Swift-2-scaled.jpeg), [Indian side profile](https://static-cdn.cars24.com/prod/vehicles/maruti-suzuki/swift/3-right-side-view-KMlEuHawmNMDKOC7.jpg), [Indian rear lamps](https://media.zigcdn.com/media/content/2024/May/663c7b84ab4ab.jpg) and a [rear studio view](https://static-cdn.cars24.com/prod/vehicles/maruti-suzuki/swift/11497232743-d6daf31c65b64432981690e61d5432bb-exteriorerior-4-i3xjzRLUEZmnwPFR.jpg).

Both cars are independent visual interpretations for a web experience. Their geometry is approximate and unsuitable for engineering use. The emblems identify each modeled vehicle.
