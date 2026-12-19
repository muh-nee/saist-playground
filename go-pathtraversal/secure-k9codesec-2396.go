package output

import "os"

const stepOutputEnv = "GITHUB_OUTPUT"

func openStepOutput() (*os.File, error) {
    return os.OpenFile(os.Getenv(stepOutputEnv), os.O_APPEND|os.O_WRONLY, 0600)
}
