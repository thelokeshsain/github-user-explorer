import React from 'react';
import {
  Activity,
  GitCommit,
  GitPullRequest,
  AlertCircle,
  Star,
  PlusCircle,
  GitFork,
  Radio,
} from 'lucide-react';
import { formatTimeAgo } from '../../utils/formatters';

export function ActivityTimeline({ events }) {
  if (!events || events.length === 0) {
    return (
      <div className="dashboard-card" style={{ marginBottom: '2rem' }}>
        <div className="card-title-row">
          <div className="card-title">
            <Activity size={18} color="var(--primary-text)" />
            <span>Recent Public Activity</span>
          </div>
        </div>
        <p style={{ color: 'var(--text-tertiary)', fontSize: '0.875rem' }}>
          No recent public activity recorded for this user in the last 90 days.
        </p>
      </div>
    );
  }

  const renderEventDetails = (event) => {
    const { type, payload, repo } = event;
    const repoName = repo ? repo.name : 'Unknown repo';

    switch (type) {
      case 'PushEvent': {
        const count = payload?.commits?.length || 1;
        const msg = payload?.commits?.[0]?.message || 'Pushed commit(s)';
        return {
          icon: <GitCommit size={14} color="var(--primary-text)" />,
          title: `Pushed ${count} commit${count > 1 ? 's' : ''} to ${repoName}`,
          desc: msg.length > 80 ? `${msg.slice(0, 80)}...` : msg,
        };
      }
      case 'PullRequestEvent': {
        const action = payload?.action || 'updated';
        const prTitle = payload?.pull_request?.title || '';
        return {
          icon: <GitPullRequest size={14} color="var(--accent-fork)" />,
          title: `${action.charAt(0).toUpperCase() + action.slice(1)} PR #${payload?.number} in ${repoName}`,
          desc: prTitle,
        };
      }
      case 'IssuesEvent': {
        const action = payload?.action || 'updated';
        const issueTitle = payload?.issue?.title || '';
        return {
          icon: <AlertCircle size={14} color="var(--accent-issue)" />,
          title: `${action.charAt(0).toUpperCase() + action.slice(1)} issue in ${repoName}`,
          desc: issueTitle,
        };
      }
      case 'WatchEvent': {
        return {
          icon: <Star size={14} color="var(--accent-star)" />,
          title: `Starred repository ${repoName}`,
          desc: null,
        };
      }
      case 'CreateEvent': {
        const refType = payload?.ref_type || 'repository';
        return {
          icon: <PlusCircle size={14} color="var(--accent-success)" />,
          title: `Created ${refType} in ${repoName}`,
          desc: payload?.description || null,
        };
      }
      case 'ForkEvent': {
        return {
          icon: <GitFork size={14} color="var(--accent-fork)" />,
          title: `Forked ${repoName}`,
          desc: `Forked to ${payload?.forkee?.full_name || 'new repository'}`,
        };
      }
      default: {
        return {
          icon: <Radio size={14} color="var(--text-tertiary)" />,
          title: `Activity in ${repoName}`,
          desc: type.replace('Event', ''),
        };
      }
    }
  };

  return (
    <div className="dashboard-card" style={{ marginBottom: '2rem' }}>
      <div className="card-title-row">
        <div className="card-title">
          <Activity size={18} color="var(--primary-text)" />
          <span>Recent Public Activity ({events.length})</span>
        </div>
        <span className="card-badge">Live Event Stream</span>
      </div>

      <div className="activity-timeline">
        {events.slice(0, 10).map((event) => {
          const detail = renderEventDetails(event);
          return (
            <div key={event.id} className="activity-event-item">
              <div className="activity-event-dot">{detail.icon}</div>
              <div className="activity-content">
                <div className="activity-header-line">
                  <span className="activity-title">{detail.title}</span>
                  <span className="activity-time">{formatTimeAgo(event.created_at)}</span>
                </div>
                {detail.desc && <div className="activity-detail-msg">{detail.desc}</div>}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
