use ring::{rand, signature};

pub fn sign_ed25519(message: &[u8]) -> Result<signature::Signature, ring::error::Unspecified> {
    let rng = rand::SystemRandom::new();
    let pkcs8 = signature::Ed25519KeyPair::generate_pkcs8(&rng)?;
    let key_pair = signature::Ed25519KeyPair::from_pkcs8(pkcs8.as_ref())?;
    Ok(key_pair.sign(message))
}
