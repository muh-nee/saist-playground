using System.Security.Cryptography;

public static class MlKemExchange
{
    public static (byte[] Ciphertext, byte[] SharedSecret) Encapsulate()
    {
        using var kem = MLKem.GenerateKey(MLKemAlgorithm.MLKem768);
        kem.Encapsulate(out byte[] ciphertext, out byte[] sharedSecret);
        return (ciphertext, sharedSecret);
    }
}
