import type { ObjectId } from 'mongodb';

export type Contact = {
  id: string;
  name: string;
  email: string;
  phone: string;
  avatar: string;
};

export type ContactFromDb = Omit<Contact, 'id'> & {
  _id: ObjectId;
}

export type AddContactState = {
  message: string;
  errors?: {
    name?: string[];
    email?:string[];
    phone?: string[];
  };
};
