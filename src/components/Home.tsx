import * as Tabs from "@radix-ui/react-tabs";

import Header from "./Header";
import LinkForm from "./LinkForm";
import SessionForm from "./SessionForm";

export default function Home() {
  return (
    <div className="flex w-96 flex-col p-4">
      <Header />
      <Tabs.Root defaultValue="LinkForm">
        <Tabs.List className="flex mt-4">
          <Tabs.Trigger
            value="LinkForm"
            className="flex justify-center flex-1 p-1 text-sm data-[state=inactive]:text-gray-300 font-semibold data-[state=active]:bg-gray-100 data-[state=active]:rounded-md text-gray-700">
            Link
          </Tabs.Trigger>
          <Tabs.Trigger
            value="SessionForm"
            className="flex justify-center flex-1 p-1 text-sm data-[state=inactive]:text-gray-300 font-semibold data-[state=active]:bg-gray-100 data-[state=active]:rounded-md text-gray-700">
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
