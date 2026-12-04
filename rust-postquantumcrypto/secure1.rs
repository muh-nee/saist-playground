use rustls::crypto::aws_lc_rs::{default_provider, kx_group};

pub fn hybrid_provider() -> rustls::crypto::CryptoProvider {
    let mut provider = default_provider();
    provider.kx_groups = vec![kx_group::X25519MLKEM768, kx_group::X25519];
    provider
}
