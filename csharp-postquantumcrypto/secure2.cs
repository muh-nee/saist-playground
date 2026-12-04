using System.Security.Cryptography;

public static class AesGcmEncryptor
{
    public static byte[] Encrypt(byte[] key, byte[] nonce, byte[] plaintext, byte[] tag)
    {
        byte[] ciphertext = new byte[plaintext.Length];
        using var aes = new AesGcm(key, AesGcm.TagByteSizes.MaxSize);
        aes.Encrypt(nonce, plaintext, ciphertext, tag);
        return ciphertext;
    }
}
