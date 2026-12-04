using System.Security.Cryptography;

public static class RsaSigner
{
    public static byte[] SignMessage(byte[] message)
    {
        using var rsa = RSA.Create(4096);
        return rsa.SignData(message, HashAlgorithmName.SHA256, RSASignaturePadding.Pss);
    }
}
