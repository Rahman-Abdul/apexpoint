import {z} from 'zod';
export const services=['Financial Advisory','Tax Consultancy','Accounting and Bookkeeping','Internal Audit and Risk Management','Business and Management Consulting','Other'] as const;
export const contactSchema=z.object({name:z.string().trim().min(2,'Enter your full name').max(100),email:z.string().trim().email('Enter a valid email').max(150),phone:z.string().trim().min(7,'Enter a valid phone number').max(25).regex(/^[0-9+()\s-]+$/,'Use digits only'),company:z.string().trim().max(120).optional().or(z.literal('')),service:z.enum(services,{error:'Select a service'}),message:z.string().trim().min(10,'Tell us a little more').max(3000),website:z.string().max(0).optional()});
export type ContactInput=z.infer<typeof contactSchema>;
