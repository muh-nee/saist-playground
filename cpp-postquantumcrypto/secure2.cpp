#include <openssl/evp.h>

EVP_CIPHER_CTX* init_aes_gcm(const unsigned char* key, const unsigned char* iv) {
    EVP_CIPHER_CTX* ctx = EVP_CIPHER_CTX_new();
    EVP_EncryptInit_ex(ctx, EVP_aes_256_gcm(), nullptr, key, iv);
    return ctx;
}
