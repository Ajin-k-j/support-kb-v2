// app/(root)/page.tsx

/* This is a Server Component. It doesn't need any client-side
  interactivity, so we keep it simple. It will be rendered
  inside our RootLayout, which provides the NavBar and AuthContext.
*/
export default function HomePage() {
  return (
    <div className="text-center">
      <h1 className="text-4xl font-bold mb-4">
        Welcome to the Support Knowledge Base
      </h1>
      <p className="text-lg text-muted-foreground">
        Your central hub for tracking and resolving support tickets.
      </p>
      <h1 className="text-3xl font-bold underline">
      Hello world!
    </h1>
    </div>
  );
}
