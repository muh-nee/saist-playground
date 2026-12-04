const crypto = require("node:crypto");

function signRsa4096(message) {
  const { privateKey } = crypto.generateKeyPairSync("rsa", { modulusLength: 4096 });
  const signer = crypto.createSign("SHA256");
  signer.update(message);
  return signer.sign({ key: privateKey, padding: crypto.constants.RSA_PKCS1_PSS_PADDING });
}

module.exports = { signRsa4096 };
