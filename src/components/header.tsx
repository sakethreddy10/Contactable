import { AddContactDialog } from './add-contact-dialog';
import { Button } from './ui/button';
import { PlusCircle } from 'lucide-react';
import { ContactableLogo } from './icons';

export function Header() {
  return (
    <header className="bg-card border-b sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <ContactableLogo className="h-7 w-7 text-primary" />
            <h1 className="text-2xl font-bold text-foreground font-headline tracking-tight">
              Contactable
            </h1>
          </div>
          <AddContactDialog>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Add Contact
            </Button>
          </AddContactDialog>
        </div>
      </div>
    </header>
  );
}
