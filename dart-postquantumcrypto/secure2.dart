import 'package:basic_utils/basic_utils.dart';

RSAPublicKey parsePublicKey(String pem) {
  return CryptoUtils.rsaPublicKeyFromPem(pem);
}
