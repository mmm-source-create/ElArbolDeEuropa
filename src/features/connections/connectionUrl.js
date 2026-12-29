// The address of a connection between people. It lives apart from connectionTree.js, which computes the connection
// and needs the whole genealogy: a page that only links to one must not download it.
export const CONNECTION_LIMIT = 5;
export function connectionUrl(ids,criterion='matrimonio',locale='es') {
 const params=new URLSearchParams({atlas:'1',vista:'arbol',vinculos:criterion==='sangre'?'sangre':'matrimonio'});
 [...new Set(ids)].slice(0,CONNECTION_LIMIT).forEach(id=>params.append('conectar',id));
 return `/${locale==='en'?'en':'es'}?${params}`;
}
export function connectionFromSearch(search,byId) {
 const params=new URLSearchParams(search);
 const ids=[...new Set(params.getAll('conectar'))].filter(id=>Object.hasOwn(byId,id)).slice(0,CONNECTION_LIMIT);
 return {ids,criterion:params.get('vinculos')==='sangre'?'sangre':'matrimonio'};
}
