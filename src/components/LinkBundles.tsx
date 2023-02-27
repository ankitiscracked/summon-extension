import { useEffect, useState } from "react";

import { getTabsGroupedByHostName } from "~utils/tabUtils";
import { Checkbox } from "./Checkbox";

export default function LinkBundles({ control }) {
  const [linkBundles, setLinkBundles] = useState([]);

  useEffect(() => {
    (async () => {
      const tabGroupsByHostName = await getTabsGroupedByHostName();
      const linkBundles = Object.keys(tabGroupsByHostName)
        .filter((hostname) => tabGroupsByHostName[hostname].length >= 3)
        .map((hostname) => hostname);
      setLinkBundles(linkBundles);
    })();
  }, []);

  return (
    <div className="flex flex-1 flex-col space-y-2">
      <p className="font-semibold">Choose from Link Bundles</p>
      <div className="space-y-2">
        {linkBundles.map((hostname, index) => (
          <div key={hostname} className="flex items-center space-x-2">
            <label htmlFor={`checkedLinkBundles[${index}]`}>
              <Checkbox
                control={control}
                name={`checkedLinkBundles[${index}]`}
                value={hostname}
              />
              {hostname}
            </label>
          </div>
        ))}
      </div>
    </div>
  );
}
