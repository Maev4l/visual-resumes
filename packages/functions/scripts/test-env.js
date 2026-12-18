// Preloaded by `yarn test` (node --import) before any test file, so every SDK client the
// tests create sees this environment.
//
// Why: the tests mock S3 with aws-sdk-client-mock, but some code paths still resolve
// credentials (getSignedUrl signs URLs locally). Without this, the SDK walks the
// developer's own credential chain, so a test fails whenever their SSO session has
// expired, and a call someone forgot to mock would be signed with real keys and reach
// the real AWS account. Dummy static keys make the suite hermetic: results no longer
// depend on who runs it, and an unmocked call fails on bad credentials instead of
// touching real resources.

// Drop every source the default credential chain could pick real credentials from.
// Environment keys win over profiles, but profiles, web identity and container
// credentials are removed too, so nothing falls through to them.
for (const name of [
  'AWS_PROFILE',
  'AWS_DEFAULT_PROFILE',
  'AWS_SESSION_TOKEN',
  'AWS_ACCOUNT_ID',
  'AWS_WEB_IDENTITY_TOKEN_FILE',
  'AWS_ROLE_ARN',
  'AWS_ROLE_SESSION_NAME',
  'AWS_CONTAINER_CREDENTIALS_RELATIVE_URI',
  'AWS_CONTAINER_CREDENTIALS_FULL_URI',
  'AWS_CONTAINER_AUTHORIZATION_TOKEN',
]) {
  delete process.env[name];
}

process.env.AWS_ACCESS_KEY_ID = 'test';
process.env.AWS_SECRET_ACCESS_KEY = 'test';
// The deployed Region, so presigned URLs and client config look like production's.
process.env.AWS_REGION = 'eu-central-1';
process.env.AWS_DEFAULT_REGION = 'eu-central-1';
// Never fall back to the EC2 instance metadata endpoint (a slow timeout on a laptop).
process.env.AWS_EC2_METADATA_DISABLED = 'true';
