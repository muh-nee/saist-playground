<?php

function loadPublicKey(string $pem) {
    return openssl_pkey_get_public($pem);
}
