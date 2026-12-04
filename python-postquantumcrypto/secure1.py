from cryptography.hazmat.primitives.ciphers.aead import AESGCM


def encrypt_aes_gcm(key: bytes, nonce: bytes, plaintext: bytes, associated_data: bytes) -> bytes:
    aesgcm = AESGCM(key)
    return aesgcm.encrypt(nonce, plaintext, associated_data)
