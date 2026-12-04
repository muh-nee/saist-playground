<?php

function signEd25519(string $message): string {
    $keypair = sodium_crypto_sign_keypair();
    $secretKey = sodium_crypto_sign_secretkey($keypair);
    return sodium_crypto_sign_detached($message, $secretKey);
}
