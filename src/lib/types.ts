export type Contact = {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
};

export type EnhancedInfo = {
  jobTitle: string;
  companyName: string;
  interests: string;
};

export type AddContactState = {
  message: string;
  errors?: {
    name?: string[];
    email?: string[];
    phone?: string[];
  };
};
