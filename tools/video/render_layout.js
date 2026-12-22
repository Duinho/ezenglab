// The rectangles are measured in final video pixels, after the SVG/CSS transforms.
window.captureLayout = function(root = document.getElementById('stage')) {
  const roles = new Set([
    'text', 'label', 'table-header', 'main-graphic', 'main-plot', 'thumbnail-title',
    'shape', 'line', 'decoration', 'border', 'background', 'cell',
    'cell-text', 'badge-text', 'badge', 'card', 'inner-card', 'outer-card',
    'value', 'arrow', 'title', 'formula', 'plot',
    'axis-x-label', 'axis-y-label', 'axis-x-tick', 'axis-y-tick'
  ]);
  const nodes = [...root.querySelectorAll('text, .card, [data-layout-role], [data-review-role]')];
  const ids = new Map(nodes.map((node, index) => [node, node.dataset.layoutId || 'element-' + index]));
  const round = (n) => Math.round(n * 10) / 10;
  const visible = (node) => {
    if (node.closest('defs')) return false;
    let opacity = 1;
    for (let item = node; item && item !== root; item = item.parentElement) {
      const css = getComputedStyle(item);
      if (css.display === 'none' || css.visibility !== 'visible') return false;
      opacity *= Number(css.opacity);
      if (opacity < 0.65) return false;
    }
    return true;
  };
  const glyphs = document.createElement('canvas').getContext('2d');
  function verticalInk(node, rect) {
    // A single horizontal SVG line has a real baseline and ink metrics. Other
    // nodes stay unmeasured without making assumptions about their line box.
    if (!glyphs || node.localName !== 'text' || node.children.length || !node.getNumberOfChars()) return null;
    const matrix = node.getScreenCTM();
    if (!matrix || matrix.b || matrix.c || matrix.d <= 0) return null;
    const style = getComputedStyle(node);
    glyphs.font = `${style.fontStyle} ${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const baseline = node.getStartPositionOfChar(0);
    const baselineY = baseline.y * matrix.d + matrix.f;
    const ink = glyphs.measureText(node.textContent.trim());
    if (!ink.actualBoundingBoxAscent || !Number.isFinite(ink.actualBoundingBoxDescent)) return null;
    return [rect.left, baselineY - ink.actualBoundingBoxAscent * matrix.d,
      rect.right, baselineY + ink.actualBoundingBoxDescent * matrix.d].map(round);
  }
  const elements = [];
  for (const node of nodes) {
    const {layoutRole, reviewRole, layoutTarget, layoutConnector, layoutParent} = node.dataset;
    const role = layoutRole || reviewRole || (node.classList.contains('card') ? 'card' : 'text');
    if (!roles.has(role) || !visible(node)) continue;
    if (role === 'text' && !node.textContent.trim()) continue;
    const r = node.getBoundingClientRect();
    const style = getComputedStyle(node);
    const matrix = role === 'line' && node.getScreenCTM ? node.getScreenCTM() : null;
    const scale = matrix && style.vectorEffect !== 'non-scaling-stroke' ?
      Math.max(Math.hypot(matrix.a, matrix.b), Math.hypot(matrix.c, matrix.d)) : 1;
    const pad = role === 'line' ? (parseFloat(style.strokeWidth) || 2) * scale / 2 : 0;
    if (!r.width && !r.height) continue;
    const row = {
      id: ids.get(node), role,
      box: [r.left - pad, r.top - pad, r.right + pad, r.bottom + pad].map(round)
    };
    const ancestors = [];
    for (let ancestor = node.parentElement; ancestor && ancestor !== root; ancestor = ancestor.parentElement) {
      if (ids.has(ancestor)) ancestors.push(ids.get(ancestor));
    }
    if (ancestors.length) row.ancestors = ancestors;
    if (layoutTarget) {
      row.target = layoutTarget;
      const ink = verticalInk(node,r);
      if (ink) row.ink_box = ink;
    }
    const parent = node.parentElement?.closest('.card, [data-layout-role="card"], [data-layout-role="outer-card"]');
    if (layoutParent || (parent && ids.has(parent))) row.parent = layoutParent || ids.get(parent);
    const lineEndpoints = (line) => {
      const matrix = line.getScreenCTM();
      if (!matrix) return null;
      return [[line.x1.baseVal.value, line.y1.baseVal.value],
        [line.x2.baseVal.value, line.y2.baseVal.value]].map(([x, y]) => {
        const point = new DOMPoint(x, y).matrixTransform(matrix);
        return [round(point.x), round(point.y)];
      });
    };
    if (role === 'line' && node.localName === 'line') {
      const endpoints = lineEndpoints(node);
      if (endpoints) {
        row.segment = endpoints;
        row.stroke_width = round(pad * 2);
      }
    }
    if (layoutConnector) {
      const connector = nodes.find((element) => element.dataset.layoutId === layoutConnector);
      if (connector?.localName === 'line' && visible(connector)) {
        const endpoints = lineEndpoints(connector);
        if (endpoints) {
          row.connector = endpoints;
          row.connector_id = layoutConnector;
        }
      }
    }
    elements.push(row);
  }
  return {width: innerWidth, height: innerHeight, elements};
};
