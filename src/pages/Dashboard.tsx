import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { useAuth } from '@/contexts/AuthContext';
import { Calendar, MapPin, Droplet, Plus } from 'lucide-react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, updateDonationHistory } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleIDonated = () => {
    const newRecord = {
      id: Date.now().toString(),
      date: new Date().toISOString().split('T')[0],
      location: `${user.city}, ${user.state}`,
      bloodGroup: user.bloodGroup
    };
    
    updateDonationHistory(newRecord);
    toast.success('Donation recorded! Thank you for saving lives.');
  };

  const stats = [
    { label: 'Name', value: user.name },
    { label: 'Age', value: `${user.age} years` },
    { label: 'Blood Group', value: user.bloodGroup },
    { label: 'Location', value: `${user.city}, ${user.state}` }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation showBack />
      
      <div className="bg-gradient-to-br from-primary via-primary to-accent text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Welcome, {user.name}!</h1>
          <p className="text-xl opacity-90">Your Blood Donation Dashboard</p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {/* User Info Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <Card key={index} className="p-6 text-center">
              <p className="text-muted-foreground text-sm mb-2">{stat.label}</p>
              <p className="text-2xl font-bold">{stat.value}</p>
            </Card>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          <Card className="p-6 hover:shadow-lg transition-shadow">
            <Droplet className="h-12 w-12 text-primary mb-4" />
            <h3 className="text-xl font-semibold mb-2">Request Blood</h3>
            <p className="text-muted-foreground mb-4">Find donors in your area</p>
            <Button className="w-full" onClick={() => navigate('/request-blood')}>
              Request Now
            </Button>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <Plus className="h-12 w-12 text-secondary mb-4" />
            <h3 className="text-xl font-semibold mb-2">I Donated</h3>
            <p className="text-muted-foreground mb-4">Record your donation</p>
            <Button className="w-full" variant="secondary" onClick={handleIDonated}>
              Add Donation
            </Button>
          </Card>

          <Card className="p-6 hover:shadow-lg transition-shadow">
            <MapPin className="h-12 w-12 text-accent mb-4" />
            <h3 className="text-xl font-semibold mb-2">View Requests</h3>
            <p className="text-muted-foreground mb-4">Help people in need</p>
            <Button className="w-full" variant="outline" onClick={() => navigate('/become-donor')}>
              View Requests
            </Button>
          </Card>
        </div>

        {/* Donation History */}
        <Card className="p-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold">Your Donation History</h2>
            <span className="text-lg font-semibold text-primary">
              Total Donations: {user.donationHistory.length}
            </span>
          </div>

          {user.donationHistory.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <Droplet className="h-16 w-16 mx-auto mb-4 opacity-30" />
              <p className="text-lg">No donation history yet</p>
              <p className="text-sm">Click "I Donated" to record your contributions</p>
            </div>
          ) : (
            <div className="space-y-4">
              {user.donationHistory.map((record) => (
                <Card key={record.id} className="p-4 bg-muted/30">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="bg-primary/10 p-3 rounded-full">
                        <Droplet className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-semibold">Blood Group: {record.bloodGroup}</p>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <span className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            {new Date(record.date).toLocaleDateString()}
                          </span>
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {record.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
