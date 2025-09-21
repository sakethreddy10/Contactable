import 'server-only';
import { Collection, Db, MongoClient, ObjectId } from 'mongodb';
import { Contact, ContactFromDb } from './types';
import clientPromise from './mongodb';

let client: MongoClient;
let db: Db;
let contactsCollection: Collection<ContactFromDb>;

async function init() {
  if (db) {
    return;
  }
  try {
    client = await clientPromise;
    db = client.db();
    contactsCollection = db.collection<ContactFromDb>('contacts');
  } catch (error) {
    throw new Error('Failed to connect to the database.');
  }
}

const mapContact = (contact: ContactFromDb): Contact => {
  const { _id, ...rest } = contact;
  return { id: _id.toHexString(), ...rest };
}

(async () => {
  await init();
})();

export async function getContacts({ page = 1, limit = 8 }: { page: number; limit: number }) {
  if (!contactsCollection) await init();

  const skip = (page - 1) * limit;
  
  const contactsCursor = contactsCollection.find().sort({ name: 1 }).skip(skip).limit(limit);
  const contacts = await contactsCursor.map(mapContact).toArray();
  
  const totalContacts = await contactsCollection.countDocuments();
  const totalPages = Math.ceil(totalContacts / limit);

  return { contacts, totalPages };
}

export async function addContact(contact: Omit<Contact, 'id' | 'avatar'>) {
  if (!contactsCollection) await init();
  
  const count = await contactsCollection.countDocuments();
  const avatarId = `avatar-${(count % 12) + 1}`;
  
  const result = await contactsCollection.insertOne({ ...contact, avatar: avatarId });

  const newContact: Contact = {
    id: result.insertedId.toHexString(),
    ...contact,
    avatar: avatarId,
  };
  return newContact;
}

export async function deleteContact(id: string) {
  if (!contactsCollection) await init();

  if (!ObjectId.isValid(id)) {
    throw new Error('Invalid contact ID');
  }

  const result = await contactsCollection.deleteOne({ _id: new ObjectId(id) });
  return result.deletedCount > 0;
}
