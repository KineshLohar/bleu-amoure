export type CustomerAccountDiscovery = {
    authorization_endpoint: string;
    token_endpoint: string;
    end_session_endpoint: string;
    issuer: string;
    jwks_uri: string;
  };
  
  export type CustomerAccountApiDiscovery = {
    graphql_api: string;
    mcp_api?: string;
  };
  
  export type CustomerTokenResponse = {
   access_token: string;
    refresh_token: string;
    id_token: string;
    expires_in: number;
    token_type?: string;
  };
  
  export type CustomerSession = {
    accessToken: string;
    refreshToken: string;
    idToken: string;
    expiresAt: number;
  };
  
  export type CustomerSessionData = {
    authenticated: boolean;
    session: CustomerSession | null;
  };

  export type CustomerProfile = {
    id: string;
    displayName: string;
    firstName: string | null;
    lastName: string | null;
    emailAddress: {
      emailAddress: string;
      marketingState:
        | "INVALID"
        | "NOT_SUBSCRIBED"
        | "PENDING"
        | "REDACTED"
        | "SUBSCRIBED"
        | "UNSUBSCRIBED";
    } | null;
    phoneNumber: {
      phoneNumber: string | null;
    } | null;
  };
  
  export type UpdateCustomerProfileInput = {
    firstName: string;
    lastName: string;
    phone: string;
    acceptsMarketing: boolean;
  };