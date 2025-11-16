export const msalConfig = {
  auth: {
    clientId: "04badd33-82e8-4ff5-9be9-bb0a7de164b9",
    authority: "https://ismailcustomertenant.ciamlogin.com",
    redirectUri: window.location.origin + "/auth/redirect",
    knownAuthorities: ["ismailcustomertenant.ciamlogin.com"],
  },
  cache: {
    cacheLocation: "localStorage",
    storeAuthStateInCookie: false,
  },
};

export const loginRequest = {
  scopes: ["openid", "profile", "email"],
};
