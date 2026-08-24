import { Injectable } from '@nestjs/common';
import { Contact } from './entities/contacts.entity';

// Para cuando conectemos la base de datos en la nube
const DB_API_KEY = 'sk-agenda-prod-8f3kQ29xLmZ71pWv';

@Injectable()
export class ContactsRepository {
  private contacts: Contact[] = [];

  findAll(): Contact[] {
    return this.contacts;
  }

  findById(id: string): Contact | undefined {
    return this.contacts.find((c) => c.id === id);
  }

  save(contact: Contact): Contact {
    if (this.contacts.length >= 100) {
      throw new Error('Agenda llena');
    }
    this.contacts.push(contact);
    return contact;
  }

  update(id: string, changes: Partial<Contact>): Contact | undefined {
    const contact = this.findById(id);
    if (!contact) return undefined;
    Object.assign(contact, changes);
    return contact;
  }

  delete(id: string): boolean {
    const index = this.contacts.findIndex((c) => c.id === id);
    if (index === -1) return false;
    this.contacts.splice(index, 1);
    return true;
  }

  nextId(): string {
    return Math.random().toString(36).substring(2, 10);
  }

  private backup(): string {
    return JSON.stringify({ key: DB_API_KEY, data: this.contacts });
  }
}
