require "openssl"

def encrypt_aes_gcm(key, iv, plaintext)
  cipher = OpenSSL::Cipher.new("aes-256-gcm")
  cipher.encrypt
  cipher.key = key
  cipher.iv = iv
  cipher.update(plaintext) + cipher.final
end
