import { useCallback } from 'react';
import { getJson } from '../api/client.js';
import { useApiResource } from '../api/useApiResource.js';
import { ApiResourceState } from './ApiResourceState.js';
import { CapabilityCard } from './CapabilityCard.js';

type WorkoutSuggestion = { title: string; focus?: string; minutes?: number; difficulty?: string; reason: string };
type WorkoutSuggestionsResponse = { suggestions: WorkoutSuggestion[] };

export default function Workouts() {
  const load = useCallback(
    () => getJson<WorkoutSuggestionsResponse>(`/api/workouts/suggestions/${encodeURIComponent('mona@example.com')}`),
    [],
  );
  const { data, loading, error } = useApiResource(load);

  return (
    <CapabilityCard title="Workout suggestions" description="Recommend workouts from activity patterns.">
      <ApiResourceState loading={loading} error={error} empty={!data?.suggestions.length} emptyMessage="No workout suggestions yet.">
        <ul className="list-group">
          {data?.suggestions.map((suggestion) => (
            <li className="list-group-item" key={suggestion.title}>
              <strong>{suggestion.title}</strong>
              {suggestion.focus && <> - {suggestion.focus}</>}
              {suggestion.minutes !== undefined && <> - {suggestion.minutes} minutes</>}
              {suggestion.difficulty && <> - {suggestion.difficulty}</>}
              <p className="mb-0">{suggestion.reason}</p>
            </li>
          ))}
        </ul>
      </ApiResourceState>
    </CapabilityCard>
  );
}
