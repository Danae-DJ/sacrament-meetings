import Link from "next/link";
import { auth } from "@/auth";
import { connection } from "next/server";
import NavLinks from "./NavLinks";
import LogoutButton from "./LogoutButton";

export default async function Header() {
  await connection();

  const session = await auth();

  const today = new Date();
  const currentDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

  return (
    <header className="bg-[#556B2F] text-[#F5F5DC] shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-3 items-center md:flex-row md:justify-between">
        <h1 className="text-xl font-bold tracking-wide">Greenvilla Ward</h1>

        <p className="text-xl font-bold tracking-wide">{currentDate}</p>

        <NavLinks />

        <div>
          {session?.user ? (
            <LogoutButton />
          ) : (
            <Link
              href="/login"
              className="hover:text-[#D8CDB8] transition-colors"
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
