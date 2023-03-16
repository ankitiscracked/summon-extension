import Header from "./Header";
import LinkForm from "./LinkForm";
import SessionForm from "./SessionForm";

export default function Home() {
  return (
    <div className="flex w-96 flex-col p-4">
      <Header />
      <div className="mb-8 flex flex-col">
        <LinkForm />
        <SessionForm />
      </div>
    </div>
  );
}
