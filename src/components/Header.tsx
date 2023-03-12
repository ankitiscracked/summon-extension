import * as Avatar from "@radix-ui/react-avatar";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useFirebase } from "~utils/hooks";

export default function Header() {
  const { user, onLogout } = useFirebase();
  return (
    <div className="flex justify-between">
      <p className="text-xl font-extrabold italic text-gray-700">Summon</p>

      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          <Avatar.Root className="">
            {user && (
              <Avatar.Image
                className="h-9 w-9 rounded-full"
                src={user.photoURL}
              />
            )}
            <Avatar.Fallback />
          </Avatar.Root>
        </DropdownMenu.Trigger>

        <DropdownMenu.Portal>
          <DropdownMenu.Content
            side="left"
            className="mt-12 w-56 space-y-2 divide-y-2 rounded-md bg-white p-2 shadow-md shadow-gray-400">
            {user && (
              <div>
                <p className="text-sm font-semibold text-gray-700">
                  {user.displayName}
                </p>
                <p className="text-xs text-gray-400">{user.email}</p>
              </div>
            )}
            <div className="my-2 flex flex-col space-y-2">
              <DropdownMenu.Item className="rounded-md py-1 text-sm hover:bg-gray-200">
                <button onClick={() => onLogout()}>Logout</button>
              </DropdownMenu.Item>
            </div>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </div>
  );
}
