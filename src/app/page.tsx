import { Header } from '@/components/header';
import { ContactList } from '@/components/contact-list';
import { Pagination } from '@/components/pagination';
import { getContacts } from '@/lib/data';
import { Suspense } from 'react';
import Loading from './loading';

export default function Home({
  searchParams,
}: {
  searchParams?: { page?: string };
}) {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 container mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <Suspense fallback={<Loading />}>
          <ContactFetcher searchParams={searchParams} />
        </Suspense>
      </main>
    </div>
  );
}

async function ContactFetcher({
  searchParams,
}: {
  searchParams?: { page?: string };
}) {
  const currentPage = Number(searchParams?.page) || 1;
  const { contacts, totalPages } = await getContacts({ page: currentPage, limit: 8 });

  return (
    <>
      <ContactList contacts={contacts} />
      <Pagination currentPage={currentPage} totalPages={totalPages} />
    </>
  );
}
