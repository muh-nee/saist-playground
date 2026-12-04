#include <openssl/evp.h>
#include <openssl/rsa.h>

EVP_PKEY* generate_rsa_key() {
    return EVP_RSA_gen(4096);
}
