import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="container-x flex flex-col items-start py-28">
      <p className="eyebrow">404</p>
      <h1 className="h-display mt-5">This page couldn&apos;t be verified.</h1>
      <p className="lead mt-6 max-w-xl">The page you&apos;re looking for doesn&apos;t exist or has moved.</p>
      <div className="mt-9 flex gap-3">
        <Button href="/">Back home</Button>
        <Button href="/resources" variant="secondary">Browse resources</Button>
      </div>
    </div>
  );
}
