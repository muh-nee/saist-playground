defmodule PostQuantumCrypto.Secure2 do
  def parse_pem(pem) do
    [entry] = :public_key.pem_decode(pem)
    :public_key.pem_entry_decode(entry)
  end
end
