import * as Avatar from "@radix-ui/react-avatar";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import summonLogo from "data-base64:~assets/Summon@48px.png";

import { useFirebase } from "~utils/hooks";

export default function Header() {
  const { user, onLogout } = useFirebase();
  return (
    <div className="flex items-center justify-between">
      <img
        src={summonLogo}
        alt="Summon Logo"
        style={{ width: 28, height: 28 }}
      />
      <p className="text-lg font-bold text-amber-900">Summon</p>

      <DropdownMenu.Root>
        <DropdownMenu.Trigger>
          <Avatar.Root className="outline-none focus:outline-none">
            {user && (
              <>
                <Avatar.Image
                  className="h-[28px] w-[28px] rounded-full outline-none focus:outline-none"
                  src={user.photoURL}
                />
                <Avatar.Fallback>{user.displayName}</Avatar.Fallback>
              </>
            )}
          </Avatar.Root>
        </DropdownMenu.Trigger>

        <DropdownMenu.Portal>
          <DropdownMenu.Content
            side="left"
            className="mt-12 space-y-2 divide-y-2 rounded-md bg-white shadow-md shadow-gray-400">
            {user && (
              <div className="px-2 py-1">
                <p className="text-sm font-semibold text-gray-700">
                  {user.displayName}
                </p>
                <p className="text-xs text-gray-400">{user.email}</p>
              </div>
            )}

            <div className="my-2 flex flex-col space-y-2">
              <button>
                <DropdownMenu.Item
                  className="flex items-center space-x-2 px-2 py-1 text-sm outline-none hover:bg-gray-200 focus:outline-none"
                  onClick={onLogout}>
                  <p className="text-sm font-semibold text-gray-700">Logout</p>
                </DropdownMenu.Item>
              </button>
            </div>
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </div>
  );
}
