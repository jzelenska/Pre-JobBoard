import { useEffect, useState } from "react";
export function useFetch(url, deps = []){
const [data, setData] = useState(null);
const [loading, setLoading] = useState(false);
const [error, setError] = useState(null);
useEffect(() => {
let mounted = true;
(async () => {
try { setLoading(true); setError(null); console.log("useFetch", url); const res = await fetch(url); const json = await res.json(); if (mounted) setData(json); }
catch (e) { if (mounted) setError(e); }
finally { if (mounted) setLoading(false); }
})();
return () => { mounted = false; };
}, deps);
return { data, loading, error };
}