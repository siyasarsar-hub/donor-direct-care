import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Heart, Droplet, Users, Phone, MapPin, Calendar } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import heroImage from '@/assets/hero-illustration.png';
import { useAuth } from '@/contexts/AuthContext';

const Home = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  const stats = [
    { icon: Droplet, label: 'Donations Made', value: '10,000+', color: 'text-primary' },
    { icon: Heart, label: 'Lives Saved', value: '50,000+', color: 'text-destructive' },
    { icon: Users, label: 'Active Donors', value: '5,000+', color: 'text-secondary' },
  ];

  const features = [
    {
      icon: Users,
      title: 'Profile',
      description: 'Manage your donor profile and information',
    },
    {
      icon: Heart,
      title: 'Request',
      description: 'Request blood based on your requirements',
    },
    {
      icon: MapPin,
      title: 'Notifications',
      description: 'Get instant alerts for blood requests',
    },
    {
      icon: Phone,
      title: 'Certificate',
      description: 'Track donation timelines and certificates',
    },
  ];

  const howItWorks = [
    {
      icon: Calendar,
      title: 'Register',
      description: 'Create your profile as a donor',
    },
    {
      icon: Droplet,
      title: 'Request / Donate',
      description: 'Choose to help or seek help',
    },
    {
      icon: MapPin,
      title: 'Get Matched',
      description: 'Find donors or requests in your locality',
    },
    {
      icon: Heart,
      title: 'Save Lives',
      description: 'Your contribution creates miracles',
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/10 via-accent/5 to-background">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                Join the Lifesavers Community.
              </h1>
              <p className="text-xl text-muted-foreground">
                Donate blood, request help, and track your impact—all in one place.
              </p>
              <div className="flex flex-wrap gap-4">
                <Button
                  size="lg"
                  className="text-lg"
                  onClick={() => navigate(user ? '/request-blood' : '/login')}
                >
                  Request Blood
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  className="text-lg"
                  onClick={() => navigate(user ? '/become-donor' : '/register')}
                >
                  Become a Donor
                </Button>
              </div>
            </div>
            <div className="flex justify-center">
              <img
                src={heroImage}
                alt="Blood Donation"
                className="w-full max-w-md rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="p-8 text-center hover:shadow-lg transition-shadow">
                <stat.icon className={`h-12 w-12 mx-auto mb-4 ${stat.color}`} />
                <h3 className="text-4xl font-bold text-foreground mb-2">{stat.value}</h3>
                <p className="text-muted-foreground">{stat.label}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">Features</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Everything you need to make a difference
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow">
                <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">How it Works</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Four simple steps to save lives
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((step, index) => (
              <Card key={index} className="p-6 text-center hover:shadow-lg transition-shadow relative">
                <div className="bg-secondary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <step.icon className="h-8 w-8 text-secondary" />
                </div>
                <div className="absolute top-6 left-6 bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center font-bold">
                  {index + 1}
                </div>
                <h3 className="text-xl font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground text-sm">{step.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary via-primary to-accent text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <Heart className="h-16 w-16 mx-auto mb-6" />
          <h2 className="text-4xl font-bold mb-4">Be a Hero. Donate Blood.</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            Every donation counts. Your single contribution can save multiple lives.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Button
              size="lg"
              variant="secondary"
              className="text-lg"
              onClick={() => navigate(user ? '/request-blood' : '/login')}
            >
              Request Blood
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg bg-white/10 border-white/30 hover:bg-white/20"
              onClick={() => navigate(user ? '/become-donor' : '/register')}
            >
              Become a Donor
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t border-border py-8">
        <div className="container mx-auto px-4 text-center text-muted-foreground">
          <p>&copy; 2025 BloodLife. Saving lives, one donation at a time.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
