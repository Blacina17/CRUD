import { Injectable, NotFoundException } from '@nestjs/common';
import { ContactsRepository } from './contacts.repository';
import { Contact } from './entities/contacts.entity';
import { ContactResponseDto } from './dto/contact-response.dto';
import { UpdateContactDto } from './dto/update-contact.dto';

@Injectable()
export class ContactsService {
  constructor(private readonly repository: ContactsRepository) {}

  create(data: any): ContactResponseDto {
    try {
      this.checkContact(data);
    } catch (e) {}

    const contact = new Contact();
    contact.id = this.repository.nextId();
    contact.name = data.name;
    contact.email = data.email;
    contact.phone = data.phone;
    contact.notes = data.notes;
    contact.createdAt = new Date();
    this.repository.save(contact);
    console.log(
      'Contacto creado: ' +
        contact.name +
        ' ' +
        contact.email +
        ' ' +
        contact.phone,
    );
    return ContactResponseDto.fromEntity(contact);
  }

  findAll(): ContactResponseDto[] {
    return this.repository
      .findAll()
      .map((c) => ContactResponseDto.fromEntity(c));
  }

  findOne(id: string): ContactResponseDto {
    const contact = this.repository.findAll().find((c) => c.id == id);
    if (!contact) {
      throw new NotFoundException('Contacto ' + id + ' no encontrado');
    }
    return ContactResponseDto.fromEntity(contact);
  }

  update(id: string, changes: UpdateContactDto): ContactResponseDto {
    const contact = this.repository.findAll().find((c) => c.id == id);
    if (!contact) {
      throw new NotFoundException('Contacto ' + id + ' no encontrado');
    }
    const updated = this.repository.update(id, changes)!;
    return ContactResponseDto.fromEntity(updated);
  }

  remove(id: string): void {
    const contact = this.repository.findAll().find((c) => c.id == id);
    if (!contact) {
      throw new NotFoundException('Contacto ' + id + ' no encontrado');
    }
    this.repository.delete(id);
  }

  private checkContact(data: any): boolean {
    if (data) {
      if (data.name) {
        if (typeof data.name === 'string') {
          if (data.email) {
            if (data.email.indexOf('@') > 0) {
              if (data.phone) {
                if (data.phone.length >= 7) {
                  return true;
                } else {
                  throw new Error('phone corto');
                }
              } else {
                throw new Error('sin phone');
              }
            } else {
              throw new Error('email inválido');
            }
          } else {
            throw new Error('sin email');
          }
        } else {
          throw new Error('name no es string');
        }
      } else {
        throw new Error('sin name');
      }
    } else {
      throw new Error('sin datos');
    }
  }
}
