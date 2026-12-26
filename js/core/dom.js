export function qs(selector, root = document) {
  return root.querySelector(selector);
}

export function qsa(selector, root = document) {
  return Array.from(root.querySelectorAll(selector));
}

export function el(tag, className = '', attrs = {}, children = []) {
  const node = document.createElement(tag);
  if (className) node.className = className;

  Object.entries(attrs).forEach(([key, val]) => {
    if (val === null || val === undefined) return;
    if (key === 'text') {
      node.textContent = val;
    } else if (key === 'html') {
      node.innerHTML = val;
    } else if (key === 'dataset') {
      Object.entries(val).forEach(([dKey, dVal]) => {
        node.dataset[dKey] = dVal;
      });
    } else {
      node.setAttribute(key, String(val));
    }
  });

  children.forEach((child) => {
    if (!child) return;
    node.appendChild(typeof child === 'string' ? document.createTextNode(child) : child);
  });

  return node;
}

export function clearNode(node) {
  while (node.firstChild) {
    node.removeChild(node.firstChild);
  }
}
