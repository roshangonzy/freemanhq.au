(function () {
  const root = document.getElementById("australia-traversed");

const NS = "http://www.w3.org/2000/svg";
const AUSTRALIA_PATH = "M574.8,470.6L582.2,471.7L583.1,491.2L578.9,496.9L577.6,510.3L573.3,505.7L564.8,517.5L562.2,516.6L554.7,516.1L547.1,501.7L545.4,490.7L538.3,476.4L538.7,468.9L546.7,470.4L558.6,476.0L565.2,473.7L574.8,470.6ZM310.3,339.1L297.3,346.5L286.6,349.9L284.2,357.6L279.7,363.6L269.3,363.9L261.6,365.3L250.7,362.6L241.9,364.2L233.4,364.9L226.1,372.8L222.6,372.1L216.4,376.3L210.5,381.1L201.5,380.5L193.3,380.5L180.3,371.0L173.7,368.1L173.9,359.6L180.0,357.6L182.1,354.3L181.7,349.0L183.2,338.9L181.8,330.3L175.3,315.8L173.3,307.7L173.8,299.6L168.9,290.5L168.6,286.4L163.2,280.8L161.7,269.9L154.6,259.0L152.9,253.2L158.3,259.1L154.2,246.4L160.3,250.4L163.9,255.7L163.7,248.7L157.6,238.0L156.5,233.7L153.6,229.7L154.9,221.9L157.5,218.6L159.1,211.9L157.8,204.1L162.9,194.6L163.8,204.7L169.0,195.6L179.0,191.1L185.0,185.5L194.4,180.7L200.0,179.7L203.3,181.3L213.0,176.4L220.5,174.9L222.3,172.1L225.6,170.9L232.4,171.2L245.3,167.4L251.9,161.6L255.1,154.6L262.3,148.1L262.8,142.9L263.2,135.9L271.8,125.0L276.9,136.1L282.2,133.5L277.8,127.5L281.6,121.2L287.1,124.0L288.5,114.3L295.3,108.0L298.2,103.0L304.4,100.9L304.6,97.3L310.0,98.8L310.2,95.6L315.6,93.8L321.5,92.1L330.6,97.9L337.4,105.4L345.1,105.5L352.9,106.7L350.3,99.7L356.2,89.6L361.7,86.3L359.8,83.1L365.2,75.9L372.6,71.5L378.9,73.0L389.2,70.6L389.0,64.2L380.0,60.1L386.5,58.3L394.7,61.4L401.2,66.5L411.5,69.7L415.0,68.4L422.7,72.3L429.8,68.7L434.4,69.8L437.3,67.4L443.0,73.6L439.7,80.3L435.0,85.4L430.8,85.9L432.2,90.9L428.6,97.2L424.3,103.5L425.1,107.1L434.9,114.1L444.4,118.2L450.7,122.6L459.6,130.2L463.0,130.2L469.4,133.4L471.3,137.4L483.0,141.8L491.1,137.4L493.6,130.5L496.0,124.8L497.6,117.8L501.3,107.7L499.6,101.5L500.5,97.8L499.1,90.6L500.7,81.1L503.0,78.5L501.1,74.3L504.1,67.6L506.4,60.8L506.7,57.2L511.3,52.5L514.8,58.6L515.6,66.5L518.7,68.0L519.2,73.3L523.7,79.7L524.6,86.8L524.1,91.4L528.6,101.3L536.4,96.6L540.5,101.9L546.4,106.9L545.1,112.5L547.8,123.5L549.6,129.9L552.7,131.4L556.1,142.4L554.9,149.1L558.8,157.9L572.2,164.7L580.8,170.9L589.1,176.6L587.5,179.8L594.5,188.0L599.3,202.4L604.2,199.4L609.1,205.2L612.1,203.1L614.3,217.3L623.0,225.5L628.7,230.7L638.3,241.6L641.7,252.6L642.1,260.4L641.2,268.9L647.1,280.7L646.4,293.1L644.2,299.6L640.9,312.2L641.2,320.4L638.7,330.7L633.3,343.9L624.2,351.1L619.7,362.5L615.6,369.8L612.0,382.7L607.2,390.2L604.1,401.6L602.6,412.2L603.2,417.0L596.1,422.4L582.4,423.0L571.1,429.4L565.4,435.5L558.0,442.2L547.8,435.3L540.3,432.5L542.2,424.3L535.5,427.3L524.7,438.7L514.1,434.4L507.2,431.9L500.1,430.8L488.2,426.3L480.3,416.7L478.0,405.0L475.2,397.3L469.1,391.2L457.3,389.3L461.4,382.0L458.4,370.9L452.4,381.3L441.5,384.0L447.9,375.7L449.7,367.1L454.5,359.9L453.5,349.0L443.5,361.6L435.8,366.6L431.1,378.5L421.5,372.3L421.9,364.4L414.2,353.8L407.8,348.3L410.1,344.9L394.3,336.1L385.7,335.7L373.9,328.6L351.9,330.0L336.0,335.2L322.0,340.0L310.3,339.1Z";
const projectionBounds = { minx:1.978137900613, maxx:2.680292864589, miny:-0.848063982069, maxy:-0.187280242562, ox:-1239.091715115902, oy:-79.290943972632, scale:703.709810333378 };
const countryLayer = root.querySelector("#crossingsCountryLayer");
const gridLayer = root.querySelector("#crossingsGridLayer");
const terrainLayer = root.querySelector("#crossingsTerrainLayer");
const landRouteLayer = root.querySelector("#crossingsLandRouteLayer");
const seaRouteLayer = root.querySelector("#crossingsSeaRouteLayer");
const footstepsLayer = root.querySelector("#crossingsFootstepsLayer");
const markersLayer = root.querySelector("#crossingsMarkersLayer");
const routes = [
  {
    key: "north-south",
    waterSegment: 4,
    stops: [
      { name: "Cape York", coordinates: [142.53056, -10.68917] },
      { name: "Cairns", coordinates: [145.7781, -16.9186] },
      { name: "St George", coordinates: [148.5797, -28.0363] },
      { name: "Coonabarabran", coordinates: [149.27904, -31.27734] },
      { name: "Welshpool", coordinates: [146.433, -38.667] },
      { name: "Little Musselroe Bay", coordinates: [148.05838, -40.769] },
      { name: "South East Cape", coordinates: [146.825, -43.6444] }
    ]
  },
  {
    key: "east-west",
    waterSegment: -1,
    stops: [
      { name: "Cape Byron", coordinates: [153.63722, -28.6375] },
      { name: "Coonabarabran", coordinates: [149.27904, -31.27734] },
      { name: "Ceduna", coordinates: [133.66667, -32.11667] },
      { name: "Norseman", coordinates: [121.77806, -32.19611] },
      { name: "Kalgoorlie", coordinates: [121.46583, -30.74889] },
      { name: "Steep Point", coordinates: [113.155, -26.15139] }
    ]
  }
];
const animationDuration = 14500;
let animationFrame = 0;
let animationRestartTimer = 0;
let crossingsInView = false;
let routeMarkers = [];

function svg(tag, attrs = {}) {
  const node = document.createElementNS(NS, tag);
  Object.entries(attrs).forEach(([key, value]) => node.setAttribute(key, value));
  return node;
}
function project(lon, lat) {
  const rad = Math.PI / 180;
  const y = Math.log(Math.tan(Math.PI / 4 + Math.max(-85, Math.min(85, lat)) * rad / 2));
  return {
    x: projectionBounds.ox + projectionBounds.scale * lon * rad,
    y: projectionBounds.oy - projectionBounds.scale * y
  };
}
function drawTerrain() {
  for (let i = 0; i < 13; i++) {
    const y = 120 + i * 28;
    terrainLayer.appendChild(svg("path", {
      d: `M 80 ${y} Q 270 ${y-55} 420 ${y+8} T 740 ${y-8}`,
      class: "contour"
    }));
  }
  for (let i = 0; i < 12; i++) {
    const x = 130 + i * 48;
    terrainLayer.appendChild(svg("path", {
      d: `M ${x} 45 Q ${x+55} 260 ${x-15} 525`,
      class: "contour"
    }));
  }
}
function drawGraticule() {
  const pieces = [];
  for (let lon = 110; lon <= 155; lon += 10) {
    for (let lat = -40; lat <= -10; lat += 1) {
      const point = project(lon, lat);
      pieces.push(`${lat === -40 ? "M" : "L"}${point.x.toFixed(1)},${point.y.toFixed(1)}`);
    }
  }
  for (let lat = -40; lat <= -10; lat += 10) {
    for (let lon = 110; lon <= 155; lon += 1) {
      const point = project(lon, lat);
      pieces.push(`${lon === 110 ? "M" : "L"}${point.x.toFixed(1)},${point.y.toFixed(1)}`);
    }
  }
  gridLayer.appendChild(svg("path", { d: pieces.join(""), class: "graticule" }));
}
function distance(a, b) {
  return Math.hypot(b.x - a.x, b.y - a.y);
}
function addFootprint(route, point, angle, side) {
  const lateral = side * 3.3;
  const radians = angle * Math.PI / 180;
  const x = point.x - Math.sin(radians) * lateral;
  const y = point.y + Math.cos(radians) * lateral;
  const group = svg("g", {
    class: `footprint ${route.key === "east-west" ? "route-east-west" : ""}`.trim(),
    transform: `translate(${x} ${y}) rotate(${angle + 90})`
  });
  group.appendChild(svg("ellipse", { cx: 0, cy: 1.1, rx: 2.1, ry: 4.6 }));
  group.appendChild(svg("ellipse", { cx: 0, cy: -3.1, rx: 2.35, ry: 2.1 }));
  footstepsLayer.appendChild(group);
  route.steps.push({ distance: route.cumulativeDistance + point.distance, node: group });
}
function addRouteMarkers() {
  routeMarkers = [];
  routes.forEach(route => {
    route.stops.forEach(stop => {
      const point = project(stop.coordinates[0], stop.coordinates[1]);
      const marker = svg("circle", {
        cx: point.x, cy: point.y, r: 2.6,
        class: `route-marker ${route.key}`
      });
      markersLayer.appendChild(marker);
      routeMarkers.push({ route, stop, point });
    });
  });
  const intersection = project(149.27904, -31.27734);
  markersLayer.appendChild(svg("circle", {
    cx: intersection.x, cy: intersection.y, r: 7,
    class: "intersection-ring"
  }));
  markersLayer.appendChild(svg("circle", {
    cx: intersection.x, cy: intersection.y, r: 2.5,
    class: "intersection-dot"
  }));
  routes.forEach(route => {
    route.activeLabel = svg("text", {
      class: `active-stop-label ${route.key}`,
      "text-anchor": "start"
    });
    markersLayer.appendChild(route.activeLabel);
    showStop(route, 0);
  });
}
function showStop(route, index) {
  route.activeStop = index;
  const stop = route.stops[index];
  const point = project(stop.coordinates[0], stop.coordinates[1]);
  let dx = 12, dy = -10, anchor = "start";
  if (point.x > 610) { dx = -12; anchor = "end"; }
  if (point.y < 90) dy = 20;
  if (stop.name === "Coonabarabran") dy = route.key === "north-south" ? -12 : 19;
  route.activeLabel.setAttribute("x", point.x + dx);
  route.activeLabel.setAttribute("y", point.y + dy);
  route.activeLabel.setAttribute("text-anchor", anchor);
  route.activeLabel.textContent = stop.name.toUpperCase();
}
function softenRoute(points, rounds = 2) {
  let result = points;
  for (let round = 0; round < rounds; round++) {
    const softened = [result[0]];
    for (let i = 0; i < result.length - 1; i++) {
      const a = result[i], b = result[i + 1];
      softened.push(
        { x: a.x * .72 + b.x * .28, y: a.y * .72 + b.y * .28 },
        { x: a.x * .28 + b.x * .72, y: a.y * .28 + b.y * .72 }
      );
    }
    softened.push(result[result.length - 1]);
    result = softened;
  }
  return result;
}
const routeVias = {
  "north-south": [
    [[143.3, -12.1], [144.5, -14.4], [145.4, -16]],
    [[145.2, -19.4], [145.6, -22.2], [146.2, -25], [147.5, -27]],
    [[149.1, -29.5], [149.2, -30.5]],
    [[148.5, -33], [147.5, -35], [146.6, -37], [146.5, -38]],
    [],
    [[148.28, -41.65], [148.22, -42.05], [147.92, -42.52], [147.35, -42.95], [146.96, -43.38]]
  ],
  "east-west": [
    [[152.4, -29], [151, -29.8], [150, -30.4]],
    [[146, -31.8], [143, -32.2], [140, -32], [137, -31.8]],
    [[131, -31.7], [128, -31.6], [125, -31.5], [123, -31.6]],
    [[121.7, -31.7], [121.5, -31.1]],
    [[119.2, -29.1], [117.2, -27.8], [115.2, -26.7]]
  ]
};
function prepareRoute(route) {
  const points = route.stops.map(stop => project(stop.coordinates[0], stop.coordinates[1]));
  route.steps = [];
  route.checkpoints = [0];
  route.cumulativeDistance = 0;
  route.totalLength = 0;
  const footprintSpacing = 17;
  route.nextFootDistance = footprintSpacing / 2;
  for (let i = 0; i < points.length - 1; i++) {
    const isWater = i === route.waterSegment;
    const targetLayer = isWater ? seaRouteLayer : landRouteLayer;
    const viaPoints = (routeVias[route.key][i] || [])
      .map(([lon, lat]) => project(lon, lat));
    const segmentPoints = softenRoute([points[i], ...viaPoints, points[i + 1]]);
    const segmentLength = segmentPoints.slice(1).reduce(
      (sum, point, index) => sum + distance(segmentPoints[index], point), 0
    );
    const segmentPath = segmentPoints.map((point, index) =>
      `${index === 0 ? "M" : "L"}${point.x},${point.y}`
    ).join("");
    targetLayer.appendChild(svg("path", {
      d: segmentPath,
      class: `route-${isWater ? "sea" : "land"} ${route.key}`
    }));

    if (isWater) {
      route.nextFootDistance = route.cumulativeDistance + segmentLength + footprintSpacing / 2;
    } else {
      const segmentStartDistance = route.cumulativeDistance;
      let legStartDistance = 0;
      let legIndex = 0;
      let legLength = distance(segmentPoints[0], segmentPoints[1]);
      while (route.nextFootDistance < segmentStartDistance + segmentLength) {
        const along = route.nextFootDistance - segmentStartDistance;
        while (legIndex < segmentPoints.length - 2 && along > legStartDistance + legLength) {
          legStartDistance += legLength;
          legIndex++;
          legLength = distance(segmentPoints[legIndex], segmentPoints[legIndex + 1]);
        }
        const start = segmentPoints[legIndex], end = segmentPoints[legIndex + 1];
        const t = Math.max(0, Math.min(1, (along - legStartDistance) / Math.max(legLength, 1)));
        const point = {
          x: start.x + (end.x - start.x) * t,
          y: start.y + (end.y - start.y) * t,
          distance: along
        };
        const angle = Math.atan2(end.y - start.y, end.x - start.x) * 180 / Math.PI;
        addFootprint(route, point, angle, route.steps.length % 2 === 0 ? -1 : 1);
        route.nextFootDistance += footprintSpacing;
      }
    }

    route.totalLength += segmentLength;
    route.cumulativeDistance += segmentLength;
    route.checkpoints.push(route.cumulativeDistance);
  }
  route.steps.sort((a, b) => a.distance - b.distance);
  route.cumulativeDistance = 0;
}
function renderProgress(route, progress) {
  const traveled = route.totalLength * progress;
  while (route.revealed < route.steps.length && route.steps[route.revealed].distance <= traveled) {
    route.steps[route.revealed].node.classList.add("show");
    route.revealed++;
  }
  while (route.activeStop < route.stops.length - 1 && traveled >= route.checkpoints[route.activeStop + 1]) {
    showStop(route, route.activeStop + 1);
  }
}
function playCrossings() {
  if (!crossingsInView) return;
  cancelAnimationFrame(animationFrame);
  clearTimeout(animationRestartTimer);
  routes.forEach(route => {
    route.steps.forEach(step => step.node.classList.remove("show"));
    route.revealed = 0;
    showStop(route, 0);
  });
  const startTime = performance.now();
  function frame(now) {
    if (!crossingsInView) { animationFrame = 0; return; }
    const progress = Math.min(1, (now - startTime) / animationDuration);
    routes.forEach(route => renderProgress(route, progress));
    if (progress < 1) {
      animationFrame = requestAnimationFrame(frame);
    } else {
      animationFrame = 0;
      animationRestartTimer = window.setTimeout(() => {
        animationRestartTimer = 0;
        if (crossingsInView) playCrossings();
      }, 750);
    }
  }
  animationFrame = requestAnimationFrame(frame);
}
function resetCrossings() {
  cancelAnimationFrame(animationFrame);
  clearTimeout(animationRestartTimer);
  animationFrame = 0;
  animationRestartTimer = 0;
  routes.forEach(route => {
    route.steps.forEach(step => step.node.classList.remove("show"));
    route.revealed = 0;
    showStop(route, 0);
  });
}
function loadAustralia() {
  try {
    countryLayer.appendChild(svg("path", {
      d: AUSTRALIA_PATH, class: "land-glow", "fill-rule": "evenodd"
    }));
    countryLayer.appendChild(svg("path", {
      d: AUSTRALIA_PATH, class: "land", "fill-rule": "evenodd"
    }));
    drawGraticule();
    drawTerrain();
    routes.forEach(prepareRoute);
    addRouteMarkers();
    const crossingsObserver = new IntersectionObserver(entries => {
      const entry = entries[0];
      if (entry.isIntersecting) {
        if (!crossingsInView) {
          crossingsInView = true;
          playCrossings();
        }
      } else if (crossingsInView) {
        crossingsInView = false;
        resetCrossings();
      }
    }, { threshold: 0.15 });
    crossingsObserver.observe(root);
  } catch (error) {
    console.error(error);
    const message = document.createElement("div");
    message.className = "error";
    message.textContent = "The embedded geographic boundary could not be rendered.";
    root.querySelector(".map-container").appendChild(message);
  }
}
loadAustralia();

})();
