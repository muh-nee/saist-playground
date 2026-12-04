package postquantumcrypto

import (
	"crypto/ecdh"
	"crypto/rand"
)

func AgreeECDH(peerPublicKey *ecdh.PublicKey) ([]byte, error) {
	privateKey, err := ecdh.P256().GenerateKey(rand.Reader)
	if err != nil {
		return nil, err
	}
	return privateKey.ECDH(peerPublicKey)
}
