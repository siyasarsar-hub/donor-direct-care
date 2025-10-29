import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  bloodGroup: string;
  state: string;
  city: string;
  age: number;
  isDonor: boolean;
  donationHistory: DonationRecord[];
}

interface DonationRecord {
  id: string;
  date: string;
  location: string;
  bloodGroup: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (userData: any) => Promise<boolean>;
  logout: () => void;
  updateDonationHistory: (record: DonationRecord) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedUser = localStorage.getItem('bloodDonationUser');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    const users = JSON.parse(localStorage.getItem('bloodDonationUsers') || '[]');
    const foundUser = users.find((u: any) => u.email === email && u.password === password);
    
    if (foundUser) {
      const { password, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      localStorage.setItem('bloodDonationUser', JSON.stringify(userWithoutPassword));
      return true;
    }
    return false;
  };

  const register = async (userData: any): Promise<boolean> => {
    const users = JSON.parse(localStorage.getItem('bloodDonationUsers') || '[]');
    
    if (users.some((u: any) => u.email === userData.email)) {
      return false;
    }

    const newUser = {
      id: Date.now().toString(),
      ...userData,
      donationHistory: []
    };

    users.push(newUser);
    localStorage.setItem('bloodDonationUsers', JSON.stringify(users));
    
    const { password, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    localStorage.setItem('bloodDonationUser', JSON.stringify(userWithoutPassword));
    
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('bloodDonationUser');
  };

  const updateDonationHistory = (record: DonationRecord) => {
    if (user) {
      const updatedUser = {
        ...user,
        donationHistory: [...user.donationHistory, record]
      };
      setUser(updatedUser);
      localStorage.setItem('bloodDonationUser', JSON.stringify(updatedUser));
      
      const users = JSON.parse(localStorage.getItem('bloodDonationUsers') || '[]');
      const updatedUsers = users.map((u: any) => 
        u.id === user.id ? { ...u, donationHistory: updatedUser.donationHistory } : u
      );
      localStorage.setItem('bloodDonationUsers', JSON.stringify(updatedUsers));
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateDonationHistory }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
