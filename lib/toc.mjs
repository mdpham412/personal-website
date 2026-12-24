function getText(node) {
  if (node.type === 'text') return node.value;
  return (node.children || []).map(getText).join('');
}

function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\p{L}\p{N}\s-]/gu, '')
    .trim()
    .replace(/[\s-]+/g, '-');
}

function element(tagName, properties, children) {
  return { type: 'element', tagName, properties, children };
}

function buildList(entries) {
  return element('ul', {}, entries.map(({ id, text, children }) =>
    element('li', {}, [
      element('a', { href: `#${id}` }, [{ type: 'text', value: text }]),
      ...(children.length > 0 ? [buildList(children)] : []),
    ])
  ));
}

// Gives every h2 and h3 an id and puts a list of links to them first.
export default function rehypeToc() {
  return (tree) => {
    const used = new Set();
    const sections = [];
    let parent = null;

    for (const node of tree.children) {
      if (node.tagName !== 'h2' && node.tagName !== 'h3') continue;

      const text = getText(node).trim();
      const base = slugify(text) || 'section';
      let id = base;
      for (let n = 2; used.has(id); n += 1) id = `${base}-${n}`;
      used.add(id);
      node.properties = { ...node.properties, id };

      const entry = { id, text, children: [] };
      if (node.tagName === 'h3' && parent) {
        parent.children.push(entry);
      } else {
        sections.push(entry);
        if (node.tagName === 'h2') parent = entry;
      }
    }

    if (sections.length === 0) return;
    tree.children.unshift(
      element('nav', { className: ['toc'], ariaLabel: 'Table of contents' }, [
        element('p', {}, [{ type: 'text', value: 'table of contents' }]),
        buildList(sections),
      ])
    );
  };
}
