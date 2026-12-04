import tls from "node:tls";

export function connectClassicalTls(host: string): tls.TLSSocket {
  return tls.connect({ host, port: 443, ecdhCurve: "P-256:X25519" });
}
