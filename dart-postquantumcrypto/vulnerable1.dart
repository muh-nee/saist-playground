import 'package:pointycastle/export.dart';

AsymmetricKeyPair<PublicKey, PrivateKey> generateRsaKey(SecureRandom random) {
  final keyGen = RSAKeyGenerator()
    ..init(ParametersWithRandom(
      RSAKeyGeneratorParameters(BigInt.parse('65537'), 4096, 64),
      random,
    ));
  return keyGen.generateKeyPair();
}
