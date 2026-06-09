import { Log } from "../logging_middleware/logger.js";

const notifications = [
  {
    ID: "1",
    Type: "Placement",
    Message: "CSX Corporation hiring",
    Timestamp: "2026-04-22 17:51:18"
  },
  {
    ID: "2",
    Type: "Result",
    Message: "mid-sem",
    Timestamp: "2026-04-22 17:51:30"
  },
  {
    ID: "3",
    Type: "Event",
    Message: "farewell",
    Timestamp: "2026-04-22 17:51:06"
  }
]; 

Log("backend", "info", "utils", "Sorting notifications");

notifications.sort((a, b) => {
  if (priority[b.Type] !== priority[a.Type]) {
    return priority[b.Type] - priority[a.Type];
  }

  return new Date(b.Timestamp) - new Date(a.Timestamp);
});

const top10 = notifications.slice(0, 10);
 top10);

Log("backend", "info", "utils", "Top notifications prepared");