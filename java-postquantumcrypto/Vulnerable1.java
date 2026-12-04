import java.security.PrivateKey;
import java.security.PublicKey;
import javax.crypto.KeyAgreement;

class Vulnerable1 {
    static byte[] agree(PrivateKey key, PublicKey peer) throws Exception {
        KeyAgreement agreement = KeyAgreement.getInstance("ECDH");
        agreement.init(key);
        agreement.doPhase(peer, true);
        return agreement.generateSecret();
    }
}
