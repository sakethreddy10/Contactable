'use client';

import { Contact } from '@/lib/types';
import { ContactCard } from './contact-card';

export function ContactList({ contacts }: { contacts: Contact[] }) {
  if (contacts.length === 0) {
    return (
      <div className="text-center py-24">
        <h2 className="text-2xl font-semibold font-headline">No contacts found</h2>
        <p className="text-muted-foreground mt-2">
          Add a new contact to get started.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-in fade-in-0 duration-500">
      {contacts.map((contact, index) => (
        <ContactCard
          key={contact.id}
          contact={contact}
          style={{ animationDelay: `${index * 50}ms` }}
        />
      ))}
    </div>
  );
}
