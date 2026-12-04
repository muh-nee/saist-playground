import Foundation
import Security

func loadPublicKey(data: CFData) -> SecKey? {
    let attrs: [CFString: Any] = [
        kSecAttrKeyType: kSecAttrKeyTypeRSA,
        kSecAttrKeyClass: kSecAttrKeyClassPublic,
    ]
    var error: Unmanaged<CFError>?
    return SecKeyCreateWithData(data, attrs as CFDictionary, &error)
}
