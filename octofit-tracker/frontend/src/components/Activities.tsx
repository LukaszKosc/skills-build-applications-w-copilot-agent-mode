import { useCallback } from 'react';
import { getJson } from '../api/client.js';
import { useApiResource } from '../api/useApiResource.js';
import { ApiResourceState } from './ApiResourceState.js';
import { CapabilityCard } from './CapabilityCard.js';

type Activity = { type: string; minutes: number; points: number; occurredAt?: string };
type ActivitiesResponse = { activities: Activity[] };

export default function Activities() {
  const load = useCallback(() => getJson<ActivitiesResponse>('/api/activities'), []);
  const { data, loading, error } = useApiResource(load);

  return (
    <CapabilityCard title="Activities" description="Track student activity minutes and points.">
      <ApiResourceState loading={loading} error={error} empty={!data?.activities.length} emptyMessage="No activities yet.">
        <ul className="list-group">
          {data?.activities.map((activity, index) => (
            <li className="list-group-item" key={`${activity.type}-${activity.occurredAt ?? index}`}>
              <strong>{activity.type}</strong>: {activity.minutes} minutes, {activity.points} points
            </li>
          ))}
        </ul>
      </ApiResourceState>
    </CapabilityCard>
  );
}
