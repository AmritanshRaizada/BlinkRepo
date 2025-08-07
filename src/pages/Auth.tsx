import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ArrowLeft } from 'lucide-react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { LoginForm } from '@/components/auth/LoginForm';
import { RegisterForm } from '@/components/auth/RegisterForm';
import { ForgotPasswordForm } from '@/components/auth/ForgotPasswordForm';
import { AuthLoadingIndicator } from '@/components/auth/AuthLoadingIndicator';
import { useAuth } from '@/hooks/useAuth';

export default function Auth() {
  const { user, loading, isInitialized } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [activeTab, setActiveTab] = useState('login');

  useEffect(() => {
    if (user && isInitialized && !loading) {
      navigate('/dashboard');
    }
  }, [user, loading, isInitialized, navigate]);

  // Check if we're in reset password mode
  useEffect(() => {
    if (searchParams.get('type') === 'recovery') {
      setActiveTab('reset-password');
    }
  }, [searchParams]);

  const handleRegisterSuccess = () => {
    setActiveTab('login');
  };

  const handleForgotPasswordSuccess = () => {
    setActiveTab('login');
  };

  if (!isInitialized || loading) {
    return <AuthLoadingIndicator />;
  }

  return (
    <div className="min-h-screen bg-gradient-subtle flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="mb-6">
          <Link to="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-foreground">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Link>
        </div>

        <Card className="shadow-elegant">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl font-bold">BookAnyArtist</CardTitle>
            <CardDescription>
              Welcome to the ultimate artist booking platform
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="login">Login</TabsTrigger>
                <TabsTrigger value="signup">Sign Up</TabsTrigger>
                <TabsTrigger value="reset">Reset</TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="space-y-4">
                <LoginForm />
              </TabsContent>

              <TabsContent value="signup" className="space-y-4">
                <RegisterForm onSuccess={handleRegisterSuccess} />
              </TabsContent>

              <TabsContent value="reset" className="space-y-4">
                <ForgotPasswordForm onSuccess={handleForgotPasswordSuccess} />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}