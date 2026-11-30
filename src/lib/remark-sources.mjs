// Appels éditoriaux [S15], [S03, S17–S18] : liens HTML natifs.
// Ne transforme ni les liens existants ni le code.
const pattern = /\[((?:S\d{2,4})(?:(?:\s*[,;–—-]\s*)S\d{2,4})*)\]/g;
function expand(group) {
  const ids = [];
  for (const part of group.split(/\s*[,;]\s*/)) {
    const ends = part.split(/\s*[–—-]\s*/);
    if (ends.length === 1) { ids.push(ends[0]); continue; }
    const [a,b] = ends, start = Number(a.slice(1)), end = Number(b.slice(1));
    if (ends.length !== 2 || end < start || end-start > 100 || a.length !== b.length) throw Error(`Plage de références invalide : ${part}`);
    for (let n=start;n<=end;n++) ids.push('S'+String(n).padStart(a.length-1,'0'));
  }
  return [...new Set(ids)];
}
export function citationIds(text='') {
  return [...new Set([...text.matchAll(pattern)].flatMap(m=>expand(m[1])))];
}
export default function remarkSources() {
  return (tree, file) => {
    function walk(node) {
      if (!node.children || ['link','linkReference','code','inlineCode','image','imageReference'].includes(node.type)) return;
      node.children = node.children.flatMap(child => {
        if (child.type !== 'text') { walk(child); return [child]; }
        const out=[]; let cursor=0;
        for (const m of child.value.matchAll(pattern)) {
          if (m.index>cursor) out.push({type:'text',value:child.value.slice(cursor,m.index)});
          const ids=expand(m[1]);
          for (const [i,id] of ids.entries()) {
            if(i) out.push({type:'text',value:' '});
            out.push({type:'link',url:'#'+id,children:[{type:'text',value:'['+id+']'}],data:{hProperties:{className:['appel'],'aria-label':'Consulter la référence '+id}}});
          }
          cursor=m.index+m[0].length;
        }
        if (!out.length) return [child];
        if (cursor<child.value.length) out.push({type:'text',value:child.value.slice(cursor)});
        return out;
      });
    }
    walk(tree);
  };
}
