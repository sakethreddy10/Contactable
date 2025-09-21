'use client';

import { useEffect, useState } from 'react';
import { useForm, useFormState } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { addContact } from '@/app/actions';
import type { AddContactState } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { Loader2 } from 'lucide-react';

const ContactSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  phone: z.string().regex(/^\d{10}$/, { message: 'Phone number must be 10 digits long.' }),
});

type ContactFormValues = z.infer<typeof ContactSchema>;

// This is the new component that will handle the form state and actions
function AddContactForm({ setOpen }: { setOpen: (open: boolean) => void }) {
  const { toast } = useToast();
  
  // Encapsulate the form and action state within this component.
  // The 'useFormState' hook needs to be used in a component that is a child of the <form> element in the Server-Action-world.
  // A simple way to do this is to wrap the form and the hook logic in its own component.
  const [formState, formAction] = useFormState(addContact, {
    message: '',
  });

  const [isPending, setIsPending] = useState(false);

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(ContactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
    },
  });

  useEffect(() => {
    if (formState.message) {
      if (formState.errors) {
        toast({
          title: 'Error',
          description: formState.message,
          variant: 'destructive',
        });
      } else {
        toast({
          title: 'Success',
          description: formState.message,
        });
        setOpen(false);
        form.reset();
      }
      setIsPending(false);
    }
  }, [formState, toast, form, setOpen]);
  
  const onSubmit = (data: ContactFormValues) => {
    setIsPending(true);
    const formData = new FormData();
    Object.entries(data).forEach(([key, value]) => {
      formData.append(key, value);
    });
    formAction(formData);
  };
  

  return (
    <Form {...form}>
       {/* By passing the formAction to the <form> element, we are telling React to use our server action */}
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Name</FormLabel>
              <FormControl>
                <Input placeholder="John Doe" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="john.doe@example.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="phone"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Phone</FormLabel>
              <FormControl>
                <Input placeholder="1234567890" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="outline">
              Cancel
            </Button>
          </DialogClose>
          <Button type="submit" disabled={isPending}>
            {isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            Save Contact
          </Button>
        </DialogFooter>
      </form>
    </Form>
  );
}

export function AddContactDialog({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle>Add New Contact</DialogTitle>
          <DialogDescription>
            Enter the details below to add a new contact to your book.
          </DialogDescription>
        </DialogHeader>
        {/* We render the form component here, this ensures the form state is managed correctly */}
        <AddContactForm setOpen={setOpen} />
      </DialogContent>
    </Dialog>
  );
}
