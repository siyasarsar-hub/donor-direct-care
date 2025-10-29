import { useState, useEffect } from 'react';
import { Navigation } from '@/components/Navigation';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Phone, MapPin, Droplet, Calendar } from 'lucide-react';

interface BloodRequest {
  id: string;
  patientName: string;
  bloodGroup: string;
  unitsNeeded: string;
  requestedBy: string;
  requestedByPhone: string;
  city: string;
  state: string;
  date: string;
}

const BecomeDonor = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [requests, setRequests] = useState<BloodRequest[]>([]);

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }

    // Get mock requests - in real app, this would fetch from backend
    const mockRequests: BloodRequest[] = [
      {
        id: '1',
        patientName: 'Rahul Kumar',
        bloodGroup: user.bloodGroup,
        unitsNeeded: '2',
        requestedBy: 'Dr. Sharma',
        requestedByPhone: '+919876543210',
        city: user.city,
        state: user.state,
        date: new Date().toISOString().split('T')[0]
      },
      {
        id: '2',
        patientName: 'Priya Singh',
        bloodGroup: user.bloodGroup,
        unitsNeeded: '1',
        requestedBy: 'Apollo Hospital',
        requestedByPhone: '+919876543211',
        city: user.city,
        state: user.state,
        date: new Date(Date.now() - 86400000).toISOString().split('T')[0]
      }
    ];

    // Filter requests for same blood group and city
    const filteredRequests = mockRequests.filter(
      req => req.bloodGroup === user.bloodGroup && req.city === user.city
    );

    setRequests(filteredRequests);
  }, [user, navigate]);

  if (!user) return null;

  return (
    <div className="min-h-screen bg-background">
      <Navigation showBack />
      
      <div className="bg-gradient-to-br from-secondary via-secondary to-primary text-primary-foreground py-12">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold mb-2">Blood Requests in Your Area</h1>
          <p className="text-xl opacity-90">
            {user.city}, {user.state} • Blood Group: {user.bloodGroup}
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {requests.length === 0 ? (
          <Card className="p-12 text-center">
            <Droplet className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-30" />
            <h2 className="text-2xl font-bold mb-2">No Active Requests</h2>
            <p className="text-muted-foreground mb-6">
              There are currently no blood requests matching your blood group ({user.bloodGroup}) in {user.city}.
            </p>
            <Button onClick={() => navigate('/dashboard')}>
              Back to Dashboard
            </Button>
          </Card>
        ) : (
          <div className="space-y-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">
                {requests.length} Request(s) Found
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {requests.map((request) => (
                <Card key={request.id} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold mb-1">{request.patientName}</h3>
                      <p className="text-sm text-muted-foreground">Requested by {request.requestedBy}</p>
                    </div>
                    <div className="bg-destructive/10 px-3 py-1 rounded-full">
                      <span className="text-destructive font-bold">{request.bloodGroup}</span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2 text-sm">
                      <Droplet className="h-4 w-4 text-muted-foreground" />
                      <span>Units needed: <strong>{request.unitsNeeded}</strong></span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>{new Date(request.date).toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{request.city}, {request.state}</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <a href={`tel:${request.requestedByPhone}`} className="hover:text-primary">
                        {request.requestedByPhone}
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      className="flex-1"
                      onClick={() => window.location.href = `tel:${request.requestedByPhone}`}
                    >
                      Call Now
                    </Button>
                    <Button 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => window.location.href = `sms:${request.requestedByPhone}`}
                    >
                      Send SMS
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BecomeDonor;
