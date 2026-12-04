import tls from "node:tls";

export function connectHybridTls(host: string): tls.TLSSocket {
  return tls.connect({ host, port: 443, ecdhCurve: "X25519MLKEM768:X25519" });
}
