import { LoginForm } from "@/components/login/LoginForm";

const LoginPage = () => {
  return (
    <div className="min-h-screen flex w-full items-center justify-center ">
      <div className="w-full max-w-md p-6">
        <LoginForm className="w-full" />
      </div>
    </div>
  );
};

export default LoginPage;
