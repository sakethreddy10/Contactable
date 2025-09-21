'use client';

import { useTransition, CSSProperties } from 'react';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, Mail, Phone, Loader2, Pencil } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Contact } from '@/lib/types';
import { deleteContact } from '@/app/actions';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useToast } from '@/hooks/use-toast';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

const getPlaceholder = (avatarId: string) => {
  return PlaceHolderImages.find((p) => p.id === avatarId);
};

export function ContactCard({
  contact,
  style,
}: {
  contact: Contact;
  style?: CSSProperties;
}) {
  const [isDeleting, startDeleting] = useTransition();
  const { toast } = useToast();

  const placeholder = getPlaceholder(contact.avatar);

  const handleDelete = () => {
    startDeleting(async () => {
      await deleteContact(contact.id);
      toast({
        title: 'Contact Deleted',
        description: `${contact.name} has been removed from your contacts.`,
      });
    });
  };

  return (
    <Card
      className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-primary/20 animate-in fade-in-0 zoom-in-95 border-border/60 hover:border-primary/40"
      style={style}
    >
      <CardHeader className="flex flex-col items-center text-center p-6 bg-card">
        <Avatar className="h-24 w-24 mb-4 ring-2 ring-offset-4 ring-offset-background ring-primary/50">
          {placeholder && (
            <AvatarImage
              src={placeholder.imageUrl}
              alt={contact.name}
              data-ai-hint={placeholder.imageHint}
            />
          )}
          <AvatarFallback className="text-2xl">
            {contact.name
              .split(' ')
              .map((n) => n[0])
              .join('')}
          </AvatarFallback>
        </Avatar>
        <CardTitle className="text-xl">{contact.name}</CardTitle>
      </CardHeader>
      <CardContent className="flex-1 p-6 pt-0 text-sm">
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <Mail className="h-4 w-4 text-muted-foreground" />
            <a
              href={`mailto:${contact.email}`}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              {contact.email}
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Phone className="h-4 w-4 text-muted-foreground" />
            <span className="text-muted-foreground">{contact.phone}</span>
          </div>
        </div>
      </CardContent>
      <CardFooter className="p-3 bg-secondary/50 border-t flex gap-2">
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="outline"
              size="sm"
              className="w-full border-destructive/50 text-destructive hover:bg-destructive hover:text-destructive-foreground"
              disabled={isDeleting}
            >
              {isDeleting ? (
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <Trash2 className="mr-2 h-4 w-4" />
              )}
              Delete
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete the
                contact for {contact.name}.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleDelete} className="bg-destructive hover:bg-destructive/90">
                Continue
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  );
}
