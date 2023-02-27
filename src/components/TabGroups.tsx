import { useEffect, useState } from "react";

import { getTabGroups } from "~utils/tabUtils";
import { Checkbox } from "./Checkbox";

export default function TabGroups({ control }) {
  const [tabGroups, setTabGroups] = useState([]);
  useEffect(() => {
    (async () => {
      const tabGroups = await getTabGroups();
      setTabGroups(tabGroups);
    })();
  });
  return (
    <div className="flex flex-1 flex-col space-y-2">
      <p className="font-semibold">Chooose from tab groups</p>
      <div className="space-y-2">
        {tabGroups.map((group, index) => (
          <div key={group.id} className="flex items-center space-x-2">
            <label htmlFor={`checkedTabGroups[${index}]}`}>
              <Checkbox
                control={control}
                name={`checkedTabGroups[${index}]`}
                value={group.id}
              />
              {group.title}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}
