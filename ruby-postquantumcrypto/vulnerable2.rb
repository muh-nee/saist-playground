require "openssl"

def configure_classical_tls
  ctx = OpenSSL::SSL::SSLContext.new
  ctx.ecdh_curves = "P-256:X25519"
  ctx
end
