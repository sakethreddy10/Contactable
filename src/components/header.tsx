import { AddContactDialog } from './add-contact-dialog';
import { Button } from './ui/button';
import { PlusCircle } from 'lucide-react';
import { ContactableLogo } from './icons';
import { ThemeToggle } from './theme-toggle';

export function Header() {
  return (
    <header className="bg-background/80 backdrop-blur-sm border-b sticky top-0 z-40">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2 sm:gap-3">
            <ContactableLogo className="h-6 w-6 sm:h-7 sm:w-7 text-primary" />
            <h1 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
              Contactable
            </h1>
          </div>
          <div className="flex items-center gap-2">
            <AddContactDialog>
              <Button size="sm" className="sm:size-auto">
                <PlusCircle className="mr-2 h-4 w-4" />
                <span className="hidden sm:inline">Add Contact</span>
                <span className="sm:hidden">Add</span>
              </Button>
            </AddContactDialog>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
