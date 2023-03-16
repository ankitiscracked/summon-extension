import { useEffect, useState } from "react";

import { getTabGroups } from "~utils/tabUtils";
import { Checkbox } from "./Checkbox";

export default function TabGroups({ control }) {
  const [tabGroups, setTabGroups] = useState([]);
  useEffect(() => {
    (async () => {
      const groups = await getTabGroups();
      setTabGroups(groups);
    })();
  });

  return (
    <div className="flex flex-1 flex-col space-y-2">
      <p className="font-semibold text-gray-600">Chooose from tab groups</p>
      <div className="space-y-2">
        {tabGroups.map((group, index) => (
          <div key={group.id} className="flex items-center space-x-2">
            <Checkbox
              control={control}
              name={`checkedTabGroups[${index}]`}
              value={group.id}
            />
            <label htmlFor={`checkedTabGroups[${index}]}`}>{group.title}</label>
          </div>
        ))}
      </div>
    </div>
  );
}
