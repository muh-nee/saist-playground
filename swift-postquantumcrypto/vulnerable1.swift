import CryptoKit
import Foundation

func signMessage(message: Data) throws -> Data {
    let key = P256.Signing.PrivateKey()
    let signature = try key.signature(for: message)
    return signature.derRepresentation
}
