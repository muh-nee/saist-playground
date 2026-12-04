require "openssl"

def configure_hybrid_tls
  ctx = OpenSSL::SSL::SSLContext.new
  ctx.ecdh_curves = "X25519MLKEM768:X25519"
  ctx
end
