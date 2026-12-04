// The rectangles are measured in final video pixels, after the SVG/CSS transforms.
window.captureLayout = function(root = document.getElementById('stage')) {
  const roles = new Set([
    'text', 'label', 'table-header', 'main-graphic', 'main-plot', 'thumbnail-title',
    'shape', 'line', 'decoration', 'border', 'background', 'cell'
  ]);
  const nodes = [...root.querySelectorAll('text, [data-layout-role], [data-review-role]')];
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
  const elements = [];
  for (const node of nodes) {
    const {layoutRole, reviewRole, layoutTarget, layoutConnector} = node.dataset;
    const role = layoutRole || reviewRole || 'text';
    if (!roles.has(role) || !visible(node)) continue;
    if (role === 'text' && !node.textContent.trim()) continue;
    const r = node.getBoundingClientRect();
    const pad = role === 'line' ? (parseFloat(getComputedStyle(node).strokeWidth) || 2) / 2 : 0;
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
    if (layoutTarget) row.target = layoutTarget;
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
        if (endpoints) row.connector = endpoints;
      }
    }
    elements.push(row);
  }
  return {width: innerWidth, height: innerHeight, elements};
};
