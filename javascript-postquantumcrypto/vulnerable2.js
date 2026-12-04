const crypto = require("node:crypto");

function deriveEcdhSecret(peerPublicKey) {
  const ecdh = crypto.createECDH("prime256v1");
  ecdh.generateKeys();
  return ecdh.computeSecret(peerPublicKey);
}

module.exports = { deriveEcdhSecret };
