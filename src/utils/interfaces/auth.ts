interface AuthenticateResponse {
  error: boolean;
  message: string;
  data: {
    id: string;
    user_email: string;
    department: string;
    loopita_initials: string;
  };
  token: string;
}

interface AuthorizeResponse {
  error: boolean;
  message: string;
  data: {
    permits: {
      [app: string]: Array<{
        id: string;
        permit_id: string;
        name: string;
        type: string | null;
        coverage: string | null;
        app: string;
      }>;
    };
    user: {
      id: string;
      user_email: string;
      user_firstname: string;
      user_lastname: string;
      user_password: string;
      department: string;
      loopita_initials: string;
    };
  };
}

interface InternalAuthorizeResponse {
  authorized: boolean;
  original: AuthorizeResponse;
  error?: boolean;
  message?: string;
}
