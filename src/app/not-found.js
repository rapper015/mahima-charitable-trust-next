// app/not-found.tsx
import Button from "@/components/Button/Button";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-center p-6 gap-2">
      <h1 className="text-6xl font-bold text-primary">404</h1>
      <p className="text-2xl">Oops! Page not found.</p>
      <p className="text-gray-600">
        The page you&apos;re looking for doesn&apos;t exist or has been moved.
      </p>
      <Link
        href="/"
      >
        <Button title={'Go Home'}/>
      </Link>
    </div>
  );
}
