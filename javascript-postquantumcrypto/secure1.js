const tls = require("node:tls");

function connectHybridTls(host) {
  return tls.connect({
    host,
    port: 443,
    ecdhCurve: "X25519MLKEM768:X25519",
  });
}

module.exports = { connectHybridTls };
