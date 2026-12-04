import java.security.KeyPairGenerator
import java.security.Signature
import java.security.spec.MGF1ParameterSpec
import java.security.spec.PSSParameterSpec

fun signRsa(message: ByteArray): ByteArray {
    val generator = KeyPairGenerator.getInstance("RSA")
    generator.initialize(4096)
    val keys = generator.generateKeyPair()
    val signer = Signature.getInstance("RSASSA-PSS")
    signer.setParameter(PSSParameterSpec("SHA-256", "MGF1", MGF1ParameterSpec.SHA256, 32, 1))
    signer.initSign(keys.private)
    signer.update(message)
    return signer.sign()
}
