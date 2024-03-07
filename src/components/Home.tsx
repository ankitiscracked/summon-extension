import * as Tabs from "@radix-ui/react-tabs";

import { useStorage } from "@plasmohq/storage/hook";
import { useState } from "react";
import Header from "./Header";
import LinkForm from "./LinkForm";
import SessionForm from "./SessionForm";
import TextSelection from "./TextSelection";

export default function Home() {
  const [currentSelection, setCurrentSelection] =
    useStorage("currentSelection");
  const [saveSelection, setSaveSelection] = useState<boolean>();

  return (
    <div className="flex w-96 flex-col p-4">
      {saveSelection && currentSelection ? (
        <TextSelection selection={currentSelection} />
      ) : (
        <>
          {currentSelection ? (
            <div className="mx-8 flex h-[500px] flex-col items-center justify-center">
              <span className="text-2xl font-semibold text-amber-900">
                Do you want to save the selected text?
              </span>
              <div className="mt-8 flex space-x-4">
                <button
                  onClick={() => setSaveSelection(true)}
                  className="w-32 rounded-full border border-amber-900 bg-orange-50 px-2 py-1 text-sm text-amber-900 hover:bg-amber-900 hover:text-white">
                  Yes
                </button>
                <button
                  onClick={() => setCurrentSelection(null)}
                  className="w-32 rounded-full border border-amber-900 bg-orange-50 px-2 py-1 text-sm text-amber-900 hover:bg-amber-900 hover:text-white">
                  No
                </button>
              </div>
            </div>
          ) : (
            <div>
              <Header />
              <Tabs.Root defaultValue="LinkForm">
                <Tabs.List className="mt-4 flex">
                  <Tabs.Trigger
                    value="LinkForm"
                    className="flex flex-1 justify-center p-1 text-sm font-semibold text-gray-700 data-[state=active]:rounded-md data-[state=active]:bg-gray-100 data-[state=inactive]:text-gray-300">
                    Link
                  </Tabs.Trigger>
                  <Tabs.Trigger
                    value="SessionForm"
                    className="flex flex-1 justify-center p-1 text-sm font-semibold text-gray-700 data-[state=active]:rounded-md data-[state=active]:bg-gray-100 data-[state=inactive]:text-gray-300">
                    Session
                  </Tabs.Trigger>
                </Tabs.List>
                <Tabs.Content value="LinkForm">
                  <LinkForm />
                </Tabs.Content>
                <Tabs.Content value="SessionForm">
                  <SessionForm />
                </Tabs.Content>
              </Tabs.Root>
            </div>
          )}
        </>
      )}
    </div>
  );
}
