<?php

function signRsa(string $message): string {
    $key = openssl_pkey_new([
        'private_key_bits' => 4096,
        'private_key_type' => OPENSSL_KEYTYPE_RSA,
    ]);
    $signature = '';
    openssl_sign($message, $signature, $key, OPENSSL_ALGO_SHA256);
    return $signature;
}
