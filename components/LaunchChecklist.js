import { launchChecklist } from "@/data/site";
import Icon from "./Icon";

export default function LaunchChecklist() {
  return (
    <div className="checklist">
      {launchChecklist.map(([title, items]) => (
        <div key={title} className="checklist-col">
          <h3>{title}</h3>
          <ul>
            {items.map((t) => (
              <li key={t}>
                <Icon name="check" size={16} />
                {t}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
