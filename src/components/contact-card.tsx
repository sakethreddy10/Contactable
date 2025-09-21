'use client';

import { useState, useTransition, CSSProperties } from 'react';
import Image from 'next/image';
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Trash2,
  Sparkles,
  Mail,
  Phone,
  Loader2,
  Briefcase,
  Building,
  Heart,
} from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Contact, EnhancedInfo } from '@/lib/types';
import { enhanceContact, deleteContact } from '@/app/actions';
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
import { Separator } from './ui/separator';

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
  const [enhancedInfo, setEnhancedInfo] = useState<EnhancedInfo | null>(null);
  const [isEnhancing, startEnhancing] = useTransition();
  const [isDeleting, startDeleting] = useTransition();
  const { toast } = useToast();

  const placeholder = getPlaceholder(contact.avatar);

  const handleEnhance = () => {
    startEnhancing(async () => {
      const result = await enhanceContact({
        name: contact.name,
        email: contact.email,
        phone: contact.phone,
      });
      if (result) {
        setEnhancedInfo(result);
        toast({
          title: 'Contact Enhanced!',
          description: `AI suggestions for ${contact.name} are now available.`,
        });
      } else {
        toast({
          title: 'Enhancement Failed',
          description: 'Could not fetch AI suggestions at this time.',
          variant: 'destructive',
        });
      }
    });
  };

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
      className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-lg animate-in fade-in-0 zoom-in-95"
      style={style}
    >
      <CardHeader className="flex flex-col items-center text-center p-6 bg-card">
        <Avatar className="h-24 w-24 border-4 border-background ring-2 ring-muted mb-4">
          {placeholder && (
            <AvatarImage
              src={placeholder.imageUrl}
              alt={contact.name}
              data-ai-hint={placeholder.imageHint}
            />
          )}
          <AvatarFallback>
            {contact.name
              .split(' ')
              .map((n) => n[0])
              .join('')}
          </AvatarFallback>
        </Avatar>
        <CardTitle className="font-headline text-xl">{contact.name}</CardTitle>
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
        {enhancedInfo && (
          <div className="mt-4 pt-4 border-t animate-in fade-in-0 duration-500">
            <h4 className="font-semibold mb-3 text-foreground">AI Suggestions</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <Briefcase className="h-4 w-4 text-muted-foreground mt-1" />
                <span className="text-muted-foreground">{enhancedInfo.jobTitle}</span>
              </div>
              <div className="flex items-start gap-3">
                <Building className="h-4 w-4 text-muted-foreground mt-1" />
                <span className="text-muted-foreground">{enhancedInfo.companyName}</span>
              </div>
              <div className="flex items-start gap-3">
                <Heart className="h-4 w-4 text-muted-foreground mt-1" />
                <span className="text-muted-foreground">{enhancedInfo.interests}</span>
              </div>
            </div>
          </div>
        )}
      </CardContent>
      <CardFooter className="p-3 bg-muted/50 border-t flex gap-2">
        <Button
          variant="outline"
          className="w-full"
          onClick={handleEnhance}
          disabled={isEnhancing}
        >
          {isEnhancing ? (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="mr-2 h-4 w-4" />
          )}
          Enhance
        </Button>
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="destructive"
              className="w-full"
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
              <AlertDialogAction onClick={handleDelete}>
                Continue
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </CardFooter>
    </Card>
  );
}
