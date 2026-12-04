import CryptoKit
import Foundation

func encryptAesGcm(data: Data, key: SymmetricKey) throws -> AES.GCM.SealedBox {
    return try AES.GCM.seal(data, using: key)
}
