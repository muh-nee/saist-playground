import CryptoKit

func agreeSecret(peerPublicKey: Curve25519.KeyAgreement.PublicKey) throws -> SharedSecret {
    let privateKey = Curve25519.KeyAgreement.PrivateKey()
    return try privateKey.sharedSecretFromKeyAgreement(with: peerPublicKey)
}
