import * as z from 'zod';

export const ContactPersonSchema = z.object({
  name: z.string().min(1, 'Navn er påkrevd'),
  email: z.email('Ugyldig e-postadresse'),
  phone: z
    .string()
    .min(1, 'Telefonnummer er påkrevd')
    .regex(
      /^(\+?\d{1,4}[\s-]?)?(\(?\d{1,4}\)?[\s-]?)?[\d\s-]{3,}$/,
      'Telefonnummer er ikke gyldig',
    ),
});

export const Schema = z.object({
  contactPersons: z.array(ContactPersonSchema),
});

export type Dto = z.infer<typeof Schema>;
