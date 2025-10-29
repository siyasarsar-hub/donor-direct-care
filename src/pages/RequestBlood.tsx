import { useState } from 'react';
import { Navigation } from '@/components/Navigation';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAuth } from '@/contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Phone, MapPin, Droplet } from 'lucide-react';
import { toast } from 'sonner';

const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];

const RequestBlood = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    patientName: '',
    bloodGroup: '',
    unitsNeeded: '',
    hospitalLocation: user?.city || ''
  });
  const [donors, setDonors] = useState<any[]>([]);
  const [showResults, setShowResults] = useState(false);

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Get all registered users from localStorage
    const allUsers = JSON.parse(localStorage.getItem('bloodDonationUsers') || '[]');
    
    // Filter donors by blood group and same city
    const matchingDonors = allUsers.filter((u: any) => 
      u.bloodGroup === formData.bloodGroup && 
      u.city.toLowerCase() === user.city.toLowerCase() &&
      u.id !== user.id &&
      u.isDonor
    );

    setDonors(matchingDonors);
    setShowResults(true);
    
    if (matchingDonors.length === 0) {
      toast.error('No matching donors found in your locality');
    } else {
      toast.success(`Found ${matchingDonors.length} matching donor(s)!`);
    }
  };

  if (showResults) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation showBack />
        
        <div className="container mx-auto px-4 py-12">
          <Card className="p-8 mb-8">
            <h1 className="text-3xl font-bold mb-2">Available Donors in {user.city}</h1>
            <p className="text-muted-foreground mb-4">
              Blood Group: <span className="font-semibold text-primary">{formData.bloodGroup}</span>
            </p>
            <Button variant="outline" onClick={() => setShowResults(false)}>
              New Search
            </Button>
          </Card>

          {donors.length === 0 ? (
            <Card className="p-12 text-center">
              <Droplet className="h-16 w-16 mx-auto mb-4 text-muted-foreground opacity-30" />
              <h2 className="text-2xl font-bold mb-2">No Donors Found</h2>
              <p className="text-muted-foreground mb-6">
                Unfortunately, no donors with blood group {formData.bloodGroup} are available in {user.city} right now.
              </p>
              <Button onClick={() => setShowResults(false)}>
                Try Another Search
              </Button>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {donors.map((donor) => (
                <Card key={donor.id} className="p-6 hover:shadow-lg transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-bold mb-1">{donor.name}</h3>
                      <p className="text-sm text-muted-foreground">{donor.age} years old</p>
                    </div>
                    <div className="bg-primary/10 px-3 py-1 rounded-full">
                      <span className="text-primary font-bold">{donor.bloodGroup}</span>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    <div className="flex items-center gap-2 text-sm">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <a href={`tel:${donor.phone}`} className="hover:text-primary">
                        {donor.phone}
                      </a>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="h-4 w-4 text-muted-foreground" />
                      <span>{donor.city}, {donor.state}</span>
                    </div>
                  </div>

                  <Button className="w-full" onClick={() => window.location.href = `tel:${donor.phone}`}>
                    Contact Donor
                  </Button>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navigation showBack />
      
      <div className="container mx-auto px-4 py-12">
        <Card className="max-w-2xl mx-auto p-8">
          <div className="mb-8 text-center">
            <div className="flex justify-center mb-4">
              <div className="bg-primary/10 p-4 rounded-full">
                <Droplet className="h-12 w-12 text-primary" />
              </div>
            </div>
            <h1 className="text-3xl font-bold mb-2">Request Blood</h1>
            <p className="text-muted-foreground">Find donors in your locality</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="patientName">Patient Name *</Label>
              <Input
                id="patientName"
                placeholder="Enter patient name"
                value={formData.patientName}
                onChange={(e) => setFormData({ ...formData, patientName: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="bloodGroup">Blood Group Required *</Label>
              <Select
                value={formData.bloodGroup}
                onValueChange={(value) => setFormData({ ...formData, bloodGroup: value })}
                required
              >
                <SelectTrigger id="bloodGroup">
                  <SelectValue placeholder="Select Blood Group" />
                </SelectTrigger>
                <SelectContent>
                  {BLOOD_GROUPS.map((group) => (
                    <SelectItem key={group} value={group}>
                      {group}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label htmlFor="unitsNeeded">Units Needed *</Label>
              <Input
                id="unitsNeeded"
                type="number"
                placeholder="1"
                min="1"
                value={formData.unitsNeeded}
                onChange={(e) => setFormData({ ...formData, unitsNeeded: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="hospitalLocation">Hospital Location</Label>
              <Input
                id="hospitalLocation"
                placeholder="Hospital name and area"
                value={formData.hospitalLocation}
                onChange={(e) => setFormData({ ...formData, hospitalLocation: e.target.value })}
              />
              <p className="text-xs text-muted-foreground">
                Search will be limited to your city: {user.city}
              </p>
            </div>

            <Button type="submit" className="w-full" size="lg">
              Find Donors
            </Button>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default RequestBlood;
