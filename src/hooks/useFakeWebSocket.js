import { useEffect } from "react";

export default function useFakeWebSocket(onMessage) {
  useEffect(() => {
    const interval = setInterval(() => {
      onMessage({
        compute: Math.min(100, Math.floor(65 + Math.random() * 35)),
        storage: Math.min(100, Math.floor(55 + Math.random() * 40)),
        bandwidth: Math.min(100, Math.floor(50 + Math.random() * 45)),
      });
    }, 2500); // every 2.5 sec

    return () => clearInterval(interval);
  }, [onMessage]);
}
