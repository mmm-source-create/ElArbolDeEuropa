import {useCallback,useEffect,useRef,useState} from 'react';

// Filters of a catalogue kept in the address, so that a filtered list can be
// shared and is still there when the reader comes back from a record.
// `schema` maps each filter to {param, initial, valid, stored}; it must be constant.
// `stored` reads the reader's last choice, for an address that does not name one.
// The first render always uses the initial values, as the static page does.
export function readCatalogParams(schema,search) {
  const params=new URLSearchParams(search);
  return Object.fromEntries(Object.entries(schema).map(([key,{param,initial,valid,stored}])=>{
    const value=params.get(param)??stored?.()??null;
    return [key,value!==null&&(!valid||valid(value))?value:initial];
  }));
}

export function writeCatalogParams(schema,values,search) {
  const params=new URLSearchParams(search);
  for(const [key,{param,initial}] of Object.entries(schema)){
    if(values[key]===initial)params.delete(param);else params.set(param,values[key]);
  }
  const text=params.toString();
  return text?`?${text}`:'';
}

export default function useCatalogParams(schema) {
  const initial=useRef(Object.fromEntries(Object.entries(schema).map(([key,{initial:value}])=>[key,value]))).current;
  const [values,setValues]=useState(initial),[ready,setReady]=useState(false);
  useEffect(()=>{setValues(readCatalogParams(schema,window.location.search));setReady(true);},[schema]);
  // Back and Forward between two addresses of the same list, such as a collection of stories.
  useEffect(()=>{
    const reread=()=>setValues(readCatalogParams(schema,window.location.search));
    window.addEventListener('popstate',reread);
    return()=>window.removeEventListener('popstate',reread);
  },[schema]);
  useEffect(()=>{
    if(!ready)return;
    const {pathname,search,hash}=window.location,next=writeCatalogParams(schema,values,search);
    // Some browsers limit how often the address can change; the list works without it.
    if(next!==search)try{window.history.replaceState(window.history.state,'',pathname+next+hash);}catch{/* Keep the previous address. */}
  },[schema,values,ready]);
  const update=useCallback(changes=>setValues(current=>({...current,...changes})),[]);
  return [values,update,initial,ready];
}
