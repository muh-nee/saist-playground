use ml_kem::{KemCore, MlKem768};

pub fn establish_ml_kem() {
    let (_dk, ek) = MlKem768::generate(&mut rand::thread_rng());
    let _ = ek.encapsulate(&mut rand::thread_rng());
}
