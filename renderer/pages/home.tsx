import React from 'react'
import Head from 'next/head'
import { Button } from '@/components/ui/button'

export default function HomePage({ foo }: { foo: string }) {
  return (
    <>
      <Head>
        <title>Home - Nextron (with-tailwindcss)</title>
      </Head>
      <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-100">
        <p>Welcome to the Home Page</p>
        <p>Foo: {foo}</p>
        <Button className="mt-4" onClick={() => alert('Button clicked!')}>
          Click Me
        </Button>
        <p className="mt-4">This is a simple example of a Next.js page with Tailwind CSS.</p>
        <p className="mt-2">You can customize this page as needed.</p>
        <p className="mt-2">Check the console for server-side logs.</p>
      </div>
    </>
  )
}

export function getStaticProps() {
  console.log('getStaticProps called for HomePage', process.env)

  return {
    props: {
      foo: 'bar', // Example prop, can be removed if not needed
    }, // No props needed for this page
  }
}
