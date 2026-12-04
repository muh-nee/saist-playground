import java.security.KeyPairGenerator
import java.security.Signature
import java.security.spec.NamedParameterSpec

fun signMlDsa(message: ByteArray): ByteArray {
    val generator = KeyPairGenerator.getInstance("ML-DSA")
    generator.initialize(NamedParameterSpec.ML_DSA_87)
    val keys = generator.generateKeyPair()
    val signer = Signature.getInstance("ML-DSA")
    signer.initSign(keys.private)
    signer.update(message)
    return signer.sign()
}
