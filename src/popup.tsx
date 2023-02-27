import { useState } from "react";

import LinkForm from "~components/LinkForm";
import SessionForm from "~components/SessionForm";

import "./style.css";

function IndexPopup() {
  const [data, setData] = useState("");

  return (
    <div className="flex w-96 flex-col p-4">
      <p className="text-xl font-extrabold italic text-gray-700">Summon</p>
      <div className="mb-16 flex flex-col space-y-8">
        <LinkForm />
        <SessionForm />
      </div>
    </div>
  );
}

export default IndexPopup;
