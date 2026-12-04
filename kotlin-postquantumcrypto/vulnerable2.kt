import javax.net.ssl.SSLParameters

fun configureClassicalTls(params: SSLParameters) {
    params.namedGroups = arrayOf("secp256r1", "x25519")
}
