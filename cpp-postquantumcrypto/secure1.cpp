#include <openssl/ssl.h>

void configure_hybrid_tls(SSL_CTX* ctx) {
    SSL_CTX_set1_groups_list(ctx, "X25519MLKEM768:X25519");
}
