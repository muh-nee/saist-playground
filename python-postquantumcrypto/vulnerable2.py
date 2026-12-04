from cryptography.hazmat.primitives.asymmetric.x25519 import X25519PrivateKey, X25519PublicKey


def derive_shared_secret(peer_public_key: X25519PublicKey) -> bytes:
    private_key = X25519PrivateKey.generate()
    return private_key.exchange(peer_public_key)
