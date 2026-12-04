<?php

function encryptAesGcm(string $plaintext, string $key, string $iv, ?string &$tag): string|false {
    return openssl_encrypt($plaintext, 'aes-256-gcm', $key, OPENSSL_RAW_DATA, $iv, $tag);
}
