// Mock base44 client to remove dependency on @base44/sdk
export const base44 = {
  auth: {
    me: async () => ({ id: '1', name: 'Admin User', email: 'admin@example.com' }),
    loginViaEmailPassword: async (email, password) => ({ access_token: 'dummy_token' }),
    register: async ({ email, password }) => ({ access_token: 'dummy_token' }),
    verifyOtp: async ({ email, otpCode }) => ({ access_token: 'dummy_token' }),
    setToken: (token) => {},
    resendOtp: async (email) => {},
    loginWithProvider: (provider, redirect) => {},
    resetPasswordRequest: async (email) => {},
    resetPassword: async ({ resetToken, newPassword }) => {},
    logout: (redirect) => { if (redirect) window.location.href = '/login'; else window.location.href = '/'; },
    redirectToLogin: (redirect) => { window.location.href = '/login'; }
  }
};
