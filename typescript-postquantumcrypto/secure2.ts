import crypto from "node:crypto";

export function encryptAesGcm(key: Buffer, iv: Buffer, plaintext: Buffer): Buffer {
  const cipher = crypto.createCipheriv("aes-256-gcm", key, iv);
  return Buffer.concat([cipher.update(plaintext), cipher.final()]);
}
