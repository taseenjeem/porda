import { Button } from "@/components/ui/button";
import logo from "@/public/porda-logo.webp";
import { Film, Headset, Heart, Info, Theater } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import AuthBtns from "./AuthBtns";
import { MobileSheet } from "./MobileSheet";

const navLinks = [
  { id: "1", label: "Movies", href: "/movies", icon: <Film /> },
  { id: "2", label: "Theaters", href: "/theaters", icon: <Theater /> },
  { id: "3", label: "Favorites", href: "/favorites", icon: <Heart /> },
  { id: "4", label: "Contact Us", href: "/contact", icon: <Headset /> },
  { id: "5", label: "About Us", href: "/about", icon: <Info /> },
];

export default function Navbar() {
  return (
    <nav className="border-b px-4 py-3 bg-transparent backdrop-blur-lg">
      <header className="container mx-auto flex justify-between items-center gap-2">
        <Link href={"/"}>
          <Image src={logo} alt="Porda" width={100} height={100} />
        </Link>
        <div className="hidden lg:flex items-center gap-2">
          {navLinks.map((link) => (
            <Link key={link.id} href={link.href}>
              <Button
                size={"lg"}
                variant={"ghost"}
                className={"flex flex-row items-center"}
              >
                {link.icon} {link.label}
              </Button>
            </Link>
          ))}
        </div>
        <AuthBtns />
        <MobileSheet navLinks={navLinks} />
      </header>
    </nav>
  );
}
