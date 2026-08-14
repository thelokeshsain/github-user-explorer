import React, { useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { GitCommit, Calendar, Flame, Sparkles } from 'lucide-react';
import { formatDate } from '../../utils/formatters';

export function ContributionGraph({ contributionsData, isLoading }) {
  const [hoveredDay, setHoveredDay] = useState(null);

  const days = useMemo(() => {
    if (!contributionsData?.contributions) return [];
    return contributionsData.contributions;
  }, [contributionsData]);

  const totalContributions = useMemo(() => {
    if (contributionsData?.total?.lastYear !== undefined) {
      return contributionsData.total.lastYear;
    }
    if (days.length > 0) {
      return days.reduce((sum, d) => sum + (d.count || 0), 0);
    }
    return 0;
  }, [contributionsData, days]);

  // Group into weeks (7 days each)
  const weeks = useMemo(() => {
    if (days.length === 0) return [];
    const result = [];
    let currentWeek = [];

    // Find day of week for the first day
    const firstDate = new Date(days[0].date);
    const firstDayOfWeek = firstDate.getDay(); // 0 = Sunday

    // Pad beginning of first week with empty slots if needed
    for (let i = 0; i < firstDayOfWeek; i++) {
      currentWeek.push(null);
    }

    for (const day of days) {
      currentWeek.push(day);
      if (currentWeek.length === 7) {
        result.push(currentWeek);
        currentWeek = [];
      }
    }

    if (currentWeek.length > 0) {
      while (currentWeek.length < 7) {
        currentWeek.push(null);
      }
      result.push(currentWeek);
    }

    return result;
  }, [days]);

  // Month labels computation
  const monthLabels = useMemo(() => {
    if (weeks.length === 0) return [];
    const months = [];
    let lastMonth = -1;

    weeks.forEach((week, weekIndex) => {
      // Check first non-null day in week
      const day = week.find((d) => d !== null);
      if (day) {
        const d = new Date(day.date);
        const month = d.getMonth();
        if (month !== lastMonth && weekIndex > 0) {
          months.push({
            name: d.toLocaleDateString('en-US', { month: 'short' }),
            weekIndex,
          });
          lastMonth = month;
        } else if (lastMonth === -1) {
          months.push({
            name: d.toLocaleDateString('en-US', { month: 'short' }),
            weekIndex: 0,
          });
          lastMonth = month;
        }
      }
    });

    return months;
  }, [weeks]);

  if (isLoading) {
    return (
      <div className="dashboard-card" style={{ marginBottom: '2rem' }}>
        <div className="skeleton" style={{ width: '220px', height: '24px', marginBottom: '16px' }} />
        <div className="skeleton" style={{ width: '100%', height: '140px' }} />
      </div>
    );
  }

  if (!contributionsData || days.length === 0) {
    return null;
  }

  return (
    <div className="dashboard-card" style={{ marginBottom: '2rem' }}>
      <div className="card-title-row">
        <div className="card-title">
          <Calendar size={18} color="var(--primary-text)" />
          <span>Contribution Activity</span>
        </div>
        <span className="card-badge" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
          <Flame size={13} color="var(--accent-star)" />
          <strong>{totalContributions.toLocaleString()}</strong> contributions in the last year
        </span>
      </div>

      {/* Heatmap Graph Container */}
      <div className="contrib-graph-outer">
        <div className="contrib-graph-scroll">
          <div className="contrib-graph-inner">
            {/* Month Labels */}
            <div className="contrib-months-row">
              <div className="contrib-day-spacer" />
              <div className="contrib-months-track">
                {monthLabels.map((m, idx) => (
                  <span
                    key={idx}
                    className="contrib-month-label"
                    style={{ left: `${m.weekIndex * 15}px` }}
                  >
                    {m.name}
                  </span>
                ))}
              </div>
            </div>

            {/* Grid & Day Labels */}
            <div className="contrib-grid-wrap">
              {/* Day of week labels */}
              <div className="contrib-days-column">
                <span></span>
                <span>Mon</span>
                <span></span>
                <span>Wed</span>
                <span></span>
                <span>Fri</span>
                <span></span>
              </div>

              {/* 52-week columns */}
              <div className="contrib-weeks-grid">
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="contrib-week-col">
                    {week.map((day, dIdx) => {
                      if (!day) {
                        return <div key={dIdx} className="contrib-cell empty" />;
                      }
                      const tooltipText = `${day.count === 0 ? 'No' : day.count} contribution${day.count === 1 ? '' : 's'} on ${formatDate(day.date)}`;
                      return (
                        <div
                          key={dIdx}
                          className={`contrib-cell level-${day.level || 0}`}
                          title={tooltipText}
                          onMouseEnter={(e) => {
                            const rect = e.currentTarget.getBoundingClientRect();
                            setHoveredDay({
                              ...day,
                              x: rect.left + rect.width / 2,
                              y: rect.top - 10,
                            });
                          }}
                          onMouseLeave={() => setHoveredDay(null)}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="contrib-legend-bar">
          <span className="contrib-legend-label">Less</span>
          <div className="contrib-cell level-0" />
          <div className="contrib-cell level-1" />
          <div className="contrib-cell level-2" />
          <div className="contrib-cell level-3" />
          <div className="contrib-cell level-4" />
          <span className="contrib-legend-label">More</span>
        </div>
      </div>

      {/* Floating Tooltip via Portal */}
      {hoveredDay &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="contrib-tooltip"
            style={{
              position: 'fixed',
              left: `${hoveredDay.x}px`,
              top: `${hoveredDay.y}px`,
              transform: 'translate(-50%, -100%)',
              pointerEvents: 'none',
              zIndex: 999999,
            }}
          >
            <strong>
              {hoveredDay.count === 0 ? 'No' : hoveredDay.count} contribution{hoveredDay.count === 1 ? '' : 's'}
            </strong>{' '}
            on {formatDate(hoveredDay.date)}
          </div>,
          document.body
        )}
    </div>
  );
}
