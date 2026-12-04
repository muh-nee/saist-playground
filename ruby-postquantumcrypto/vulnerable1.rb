require "openssl"

def sign_rsa(message)
  key = OpenSSL::PKey::RSA.generate(4096)
  key.sign_pss("SHA256", message, salt_length: :max, mgf1_hash: "SHA256")
end
