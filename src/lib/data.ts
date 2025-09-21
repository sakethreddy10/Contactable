import 'server-only';
import { Contact } from './types';

// In-memory store for contacts. Resets on server restart.
let contacts: Contact[] = [
  { id: '1', name: 'Alice Johnson', email: 'alice.j@example.com', phone: '1234567890', avatar: 'avatar-1' },
  { id: '2', name: 'Bob Williams', email: 'bob.w@example.com', phone: '2345678901', avatar: 'avatar-2' },
  { id: '3', name: 'Charlie Brown', email: 'charlie.b@example.com', phone: '3456789012', avatar: 'avatar-3' },
  { id: '4', name: 'Diana Miller', email: 'diana.m@example.com', phone: '4567890123', avatar: 'avatar-4' },
  { id: '5', name: 'Ethan Davis', email: 'ethan.d@example.com', phone: '5678901234', avatar: 'avatar-5' },
  { id: '6', name: 'Fiona Garcia', email: 'fiona.g@example.com', phone: '6789012345', avatar: 'avatar-6' },
  { id: '7', name: 'George Rodriguez', email: 'george.r@example.com', phone: '7890123456', avatar: 'avatar-7' },
  { id: '8', name: 'Hannah Martinez', email: 'hannah.m@example.com', phone: '8901234567', avatar: 'avatar-8' },
  { id: '9', name: 'Ian Hernandez', email: 'ian.h@example.com', phone: '9012345678', avatar: 'avatar-9' },
  { id: '10', name: 'Jane Lopez', email: 'jane.l@example.com', phone: '0123456789', avatar: 'avatar-10' },
  { id: '11', name: 'Kevin Gonzalez', email: 'kevin.g@example.com', phone: '1122334455', avatar: 'avatar-11' },
  { id: '12', name: 'Laura Wilson', email: 'laura.w@example.com', phone: '2233445566', avatar: 'avatar-12' },
];

export async function getContacts({ page = 1, limit = 8 }: { page: number; limit: number }) {
  const start = (page - 1) * limit;
  const end = start + limit;
  const paginatedContacts = contacts.slice(start, end);
  const totalPages = Math.ceil(contacts.length / limit);

  return { contacts: paginatedContacts, totalPages };
}

export async function addContact(contact: Omit<Contact, 'id' | 'avatar'>) {
  const newId = String(contacts.length > 0 ? Math.max(...contacts.map(c => parseInt(c.id))) + 1 : 1);
  const avatarId = `avatar-${(parseInt(newId) % 12) + 1}`;
  
  const newContact: Contact = {
    id: newId,
    ...contact,
    avatar: avatarId,
  };
  contacts.unshift(newContact);
  return newContact;
}

export async function deleteContact(id: string) {
  const initialLength = contacts.length;
  contacts = contacts.filter((c) => c.id !== id);
  return contacts.length < initialLength;
}
