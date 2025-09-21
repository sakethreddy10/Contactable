'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { addContact as dbAddContact, deleteContact as dbDeleteContact } from '@/lib/data';
import type { AddContactState } from '@/lib/types';

const ContactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z.string().regex(/^\d{10}$/, { message: 'Phone number must be 10 digits.' }),
});

export async function addContact(
  prevState: AddContactState,
  formData: FormData
): Promise<AddContactState> {
  const validatedFields = ContactSchema.safeParse({
    name: formData.get('name'),
    email: formData.get('email'),
    phone: formData.get('phone'),
  });

  if (!validatedFields.success) {
    return {
      message: 'Failed to create contact. Please check the fields.',
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    await dbAddContact(validatedFields.data);
    revalidatePath('/');
    return { message: 'Contact added successfully.' };
  } catch (error) {
    console.error(error);
    return { message: 'Failed to add contact due to a server error.' };
  }
}

export async function deleteContact(id: string) {
  try {
    await dbDeleteContact(id);
    revalidatePath('/');
  } catch (error) {
    console.error(error);
    // In a real app, you'd return an error to the client
  }
}
