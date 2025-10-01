// src/app/(auth)/reset-password/[token]/page.tsx
export default function ResetPasswordPage({ params }: { params: { token: string } }) {
  return <div>Reset Password Page for token: {params.token}</div>;
}
