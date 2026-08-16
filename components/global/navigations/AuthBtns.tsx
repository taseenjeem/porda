import { Button } from "@/components/ui/button";
import { LogIn } from "lucide-react";

export default function AuthBtns() {
  return (
    <div className="hidden lg:block">
      <Button size={"lg"} className={"flex flex-row items-center"}>
        <LogIn /> Sign In
      </Button>
    </div>
  );
}
