defmodule PostQuantumCrypto.Vulnerable1 do
  def sign_rsa(message) do
    private_key = :public_key.generate_key({:rsa, 4096, 65537})
    :public_key.sign(message, :sha256, private_key)
  end
end
