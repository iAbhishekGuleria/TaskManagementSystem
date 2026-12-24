export const statuses = ["Pending", "In Progress", "Completed"];
export const priorities = ["Low", "Medium", "High"];
export const options = (list) => list.map((v) => <option key={v}>{v}</option>);
