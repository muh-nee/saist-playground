using System.Security.Cryptography;

public static class EcdhExchange
{
    public static byte[] DeriveSecret(ECDiffieHellmanPublicKey peerPublicKey)
    {
        using var ecdh = ECDiffieHellman.Create(ECCurve.NamedCurves.nistP256);
        return ecdh.DeriveKeyMaterial(peerPublicKey);
    }
}
