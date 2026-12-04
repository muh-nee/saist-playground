package postquantumcrypto

import "crypto/mlkem"

func EncapsulateMLKEM1024() ([]byte, []byte, error) {
	dk, err := mlkem.GenerateKey1024()
	if err != nil {
		return nil, nil, err
	}
	sharedSecret, ciphertext := dk.EncapsulationKey().Encapsulate()
	return sharedSecret, ciphertext, nil
}
