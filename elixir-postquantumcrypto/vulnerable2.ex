defmodule PostQuantumCrypto.Vulnerable2 do
  def derive_secret(peer_public_key) do
    {_pub, priv} = :crypto.generate_key(:ecdh, :x25519)
    :crypto.compute_key(:ecdh, peer_public_key, priv, :x25519)
  end
end
