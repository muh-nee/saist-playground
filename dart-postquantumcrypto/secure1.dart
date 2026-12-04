import 'package:cryptography/cryptography.dart';

Future<SecretBox> encryptAesGcm(List<int> message, SecretKey secretKey) async {
  final algorithm = AesGcm.with256bits();
  return algorithm.encrypt(message, secretKey: secretKey);
}
