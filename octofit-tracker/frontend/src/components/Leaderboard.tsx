import { useCallback } from 'react';
import { getJson } from '../api/client.js';
import { useApiResource } from '../api/useApiResource.js';
import { ApiResourceState } from './ApiResourceState.js';
import { CapabilityCard } from './CapabilityCard.js';

type LeaderboardEntry = { teamName: string; totalPoints: number; rank: number };
type LeaderboardResponse = { leaderboard: LeaderboardEntry[] };

export default function Leaderboard() {
  const load = useCallback(() => getJson<LeaderboardResponse>('/api/leaderboard'), []);
  const { data, loading, error } = useApiResource(load);

  return (
    <CapabilityCard title="Leaderboard" description="Compare team point totals.">
      <ApiResourceState loading={loading} error={error} empty={!data?.leaderboard.length} emptyMessage="No leaderboard scores yet.">
        <ol className="list-group list-group-numbered">
          {data?.leaderboard.map((entry) => (
            <li className="list-group-item" key={entry.rank}>
              <strong>{entry.teamName}</strong>: {entry.totalPoints} points
            </li>
          ))}
        </ol>
      </ApiResourceState>
    </CapabilityCard>
  );
}
