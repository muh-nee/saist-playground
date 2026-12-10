import Vapor
import Fluent
func rotateSigningKey(_ request: Request) async throws -> HTTPStatus {
    let user = try request.auth.require(User.self)

    let key = try await SigningKey.find(SigningKey.productionID, on: request.db)!
    try await key.rotate(on: request.db)
    return .noContent
}
