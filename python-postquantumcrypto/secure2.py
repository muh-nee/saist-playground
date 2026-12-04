from cryptography.hazmat.primitives import serialization


def load_public_key(pem_bytes: bytes):
    return serialization.load_pem_public_key(pem_bytes)
