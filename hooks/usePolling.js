import { useEffect } from "react";

export function usePolling(fn, interval = 10000){
  useEffect(() => { 
    const id = setInterval(fn, interval); 
    return () => clearInterval(id); }, [fn, interval]);
}
