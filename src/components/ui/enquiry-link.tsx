import Link from "next/link";
import { booking } from "@/data/studio";
import { Arrow } from "./arrow";
import type { CategoryId } from "@/data/categories";

export function EnquiryLink({ category, children = booking.label }: {
  category?: CategoryId;
  children?: React.ReactNode;
}) {
  return (
    <Link
      className="text-link"
      href={category ? { pathname: booking.href, query: { shoot: category } } : booking.href}
    >
      {children}<Arrow diagonal />
    </Link>
  );
}
