defmodule PostQuantumCrypto.Secure1 do
  def encrypt_aes_gcm(key, iv, plaintext, aad) do
    :crypto.crypto_one_time_aead(:aes_256_gcm, key, iv, plaintext, aad, true)
  end
end
