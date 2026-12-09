
import { useRef, useState } from "react";
import { saveActivity } from "../services/activity";

export default function useActivityTracking(
  navigationState = {}
) {
  const recordsRef = useRef(new Map());

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [completedActivities, setCompletedActivities] =
    useState(navigationState.activities || []);

  const completeActivity = async (
    activity,
    durationSeconds = null
  ) => {
    let record = recordsRef.current.get(activity);

    if (record?.saved) return true;

    if (record?.pending) return record.pending;

    if (!record) {
      record = {
        completionId: crypto.randomUUID(),
        saved: false,
        pending: null,
      };

      recordsRef.current.set(activity, record);
    }

    setError("");
    setSaving(true);

    record.pending = (async () => {
      try {
        await saveActivity({
          activity,
          mood: navigationState.mood || null,
          checkInId: navigationState.checkInId || null,
          durationSeconds,
          completionId: record.completionId,
        });

        record.saved = true;

        setCompletedActivities((previous) => [
          ...new Set([...previous, activity]),
        ]);

        return true;
      } catch (err) {
        setError(
          err.message ||
            "Unable to save your activity. Please try again."
        );

        return false;
      } finally {
        record.pending = null;

        setSaving(
          [...recordsRef.current.values()].some(
            (item) => Boolean(item.pending)
          )
        );
      }
    })();

    return record.pending;
  };

  const getActivityState = (extra = {}) => ({
    ...navigationState,
    activities: [
      ...new Set([
        ...completedActivities,
        ...[...recordsRef.current.entries()]
          .filter(([, record]) => record.saved)
          .map(([activity]) => activity),
      ]),
    ],
    ...extra,
  });

  return {
    completeActivity,
    completedActivities,
    getActivityState,
    saving,
    error,
  };
}
