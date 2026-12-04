import { signOut } from "@/auth";

export default function LogoutButton() {
  return (
    <form
      action={async () => {
        "use server";
        await signOut({ redirectTo: "/meetings" });
      }}
    >
      <button
        type="submit"
        className="rounded-md bg-gray-700 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800"
      >
        Sign Out
      </button>
    </form>
  );
}
