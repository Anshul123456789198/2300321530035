# Stage 1

## Notification System Design

The Priority Inbox displays the top 10 unread notifications.

Priority is determined using:

- Placement = Highest Priority
- Result = Medium Prior 

Notifications are first sorted according to their weight and then by recency using timestamp.

To ef maintain the top 10 notifications as new notifications arrive, a priority queue or heap data structure can be used. This avoids sorting the entire list repeatedly and improves performance.