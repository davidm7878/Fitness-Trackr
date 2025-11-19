import { useAuth } from "../auth/AuthContext";
import { removeActivity } from "../api/activities";

export default function ActivityList({ activities, syncActivities }) {
  const { token } = useAuth();

  const tryDelete = async (id) => {
    try {
      await removeActivity(token, id);
      syncActivities();
    } catch (error) {
      console.error(error);
    }
  };

  if (!token)
    return (
      <ul>
        {activities.map((activity) => (
          <li key={activity.id}>{activity.name}</li>
        ))}
      </ul>
    );
  else {
    return (
      <ul>
        {activities.map((activity) => (
          <li key={activity.id}>
            {activity.name}
            <button onClick={() => tryDelete(activity.id)}>Delete</button>
          </li>
        ))}
      </ul>
    );
  }
}
