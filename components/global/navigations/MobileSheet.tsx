import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { LogIn, Menu } from "lucide-react";
import Link from "next/link";

interface MobileSheetProps {
  navLinks: {
    id: string;
    label: string;
    href: string;
    icon: React.ReactNode;
  }[];
}

export function MobileSheet({ navLinks }: MobileSheetProps) {
  return (
    <div className="block lg:hidden">
      <Sheet>
        <SheetTrigger
          render={
            <Button variant="outline" size={"icon-lg"}>
              <Menu />
            </Button>
          }
        />
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Edit profile</SheetTitle>
            <SheetDescription>
              Make changes to your profile here. Click save when you&apos;re
              done.
            </SheetDescription>
          </SheetHeader>
          <div className="grid flex-1 auto-rows-min gap-2 px-4">
            {navLinks.map((link) => (
              <Link key={link.id} href={link.href}>
                <Button size={"lg"} className={"w-full"} variant={"outline"}>
                  {link.icon}
                  {link.label}
                </Button>
              </Link>
            ))}
          </div>
          <SheetFooter>
            <Button size={"lg"}>
              <LogIn /> <Link href={"/sign-in"}>Sign In</Link>
            </Button>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}
