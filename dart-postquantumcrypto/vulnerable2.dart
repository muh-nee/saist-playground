import 'package:cryptography/cryptography.dart';

Future<Signature> signEd25519(List<int> message) async {
  final algorithm = Ed25519();
  final keyPair = await algorithm.newKeyPair();
  return algorithm.sign(message, keyPair: keyPair);
}
