const crypto = require("node:crypto");

function encryptAesGcm(key, iv, plaintext) {
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  return Buffer.concat([cipher.update(plaintext), cipher.final()]);
}

module.exports = { encryptAesGcm };
