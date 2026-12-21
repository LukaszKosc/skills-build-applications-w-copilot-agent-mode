import { useCallback } from 'react';
import { getJson } from '../api/client.js';
import { useApiResource } from '../api/useApiResource.js';
import { ApiResourceState } from './ApiResourceState.js';
import { CapabilityCard } from './CapabilityCard.js';

type Team = { name: string; mascot: string; members: unknown[] };
type TeamsResponse = { teams: Team[] };

export default function Teams() {
  const load = useCallback(() => getJson<TeamsResponse>('/api/teams'), []);
  const { data, loading, error } = useApiResource(load);

  return (
    <CapabilityCard title="Teams" description="Manage teams and members.">
      <ApiResourceState loading={loading} error={error} empty={!data?.teams.length} emptyMessage="No teams yet.">
        <ul className="list-group">
          {data?.teams.map((team) => (
            <li className="list-group-item" key={team.name}>
              <strong>{team.name}</strong> ({team.mascot}) - {team.members.length} members
            </li>
          ))}
        </ul>
      </ApiResourceState>
    </CapabilityCard>
  );
}
