import * as Tabs from "@radix-ui/react-tabs";

import Header from "./Header";
import LinkForm from "./LinkForm";
import SessionForm from "./SessionForm";

export default function Home() {
  return (
    <div className="flex w-96 flex-col p-4">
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
      <div className="mb-8 flex flex-col"></div>
    </div>
  );
}
