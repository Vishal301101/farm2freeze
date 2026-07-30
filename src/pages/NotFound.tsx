import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { Display, Lead } from "@/components/ui/Typography";
import { buttonVariants } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <span className="text-6xl">🌾</span>
      <Display className="mt-6">This field is empty</Display>
      <Lead className="mt-4 max-w-md">
        The page you're looking for isn't here. Let's get you back to something fresh.
      </Lead>
      <Link to="/" className={buttonVariants({ variant: "primary", size: "lg" }) + " mt-8"}>
        Back to home
      </Link>
    </Container>
  );
}
