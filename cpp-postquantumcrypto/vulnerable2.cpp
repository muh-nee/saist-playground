#include <openssl/ssl.h>

void configure_classical_tls(SSL_CTX* ctx) {
    SSL_CTX_set1_groups_list(ctx, "X25519:P-256:P-384");
}
