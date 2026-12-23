import { useState, useMemo, useRef } from 'react';
import { Search } from 'lucide-react';
import { useGsapScrollAnimations } from '../../hooks/useGsapScrollAnimations';
import { BATCHES } from '../../pages/batch/batchData';

export default function ContributorsSection() {
  const sectionRef = useRef(null);
  useGsapScrollAnimations(sectionRef);
  const [activeBatch, setActiveBatch] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const allContributors = useMemo(() => {
    const targetYears = ['2022', '2023', '2024', '2025'];
    const list = [];
    BATCHES.filter((b) => targetYears.includes(b.year)).forEach((b) => {
      b.students.forEach((s) => {
        list.push({
          id: s.id,
          name: s.name,
          regNo: s.regNo,
          batch: b.year,
          academicYear: b.academicYear,
        });
      });
    });
    return list;
  }, []);

  const filteredContributors = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allContributors.filter((student) => {
      const matchesBatch = activeBatch === 'ALL' || student.batch === activeBatch;
      const matchesSearch =
        !q ||
        student.name.toLowerCase().includes(q) ||
        student.regNo.toLowerCase().includes(q);
      return matchesBatch && matchesSearch;
    });
  }, [allContributors, activeBatch, searchQuery]);

  const batchCounts = useMemo(
    () => ({
      ALL: allContributors.length,
      '2022': allContributors.filter((s) => s.batch === '2022').length,
      '2023': allContributors.filter((s) => s.batch === '2023').length,
      '2024': allContributors.filter((s) => s.batch === '2024').length,
      '2025': allContributors.filter((s) => s.batch === '2025').length,
    }),
    [allContributors]
  );

  return (
    <section ref={sectionRef} className="section-pad">
      <div className="container">
        <div
          data-gsap="text"
          className="dept-panel"
          style={{
            padding: '24px',
          }}
        >
          {/* Filter Controls */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: '16px',
              marginBottom: '20px',
              paddingBottom: '16px',
              borderBottom: '1px solid #D1CBD8',
            }}
          >
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }} role="tablist" aria-label="Filter contributors by batch">
              {[
                { key: 'ALL', label: `All Batches (${batchCounts.ALL})` },
                { key: '2022', label: `2022 (${batchCounts['2022']})` },
                { key: '2023', label: `2023 (${batchCounts['2023']})` },
                { key: '2024', label: `2024 (${batchCounts['2024']})` },
                { key: '2025', label: `2025 (${batchCounts['2025']})` },
              ].map((tab) => {
                const isActive = activeBatch === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveBatch(tab.key)}
                    style={{
                      padding: '7px 14px',
                      borderRadius: '10px',
                      fontSize: '0.82rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      border: isActive ? '1px solid #9333EA' : '1px solid #D1CBD8',
                      backgroundColor: isActive ? '#9333EA' : '#F8F7FA',
                      color: isActive ? '#FFFFFF' : '#18151F',
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div style={{ position: 'relative', width: '100%', maxWidth: '290px', flexShrink: 0 }}>
              <label htmlFor="contributors-search" className="sr-only">
                Search contributors by name or register number
              </label>
              <Search
                size={16}
                color="#55515D"
                aria-hidden="true"
                style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
              />
              <input
                id="contributors-search"
                type="text"
                placeholder="Search student or register no..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '9px 14px 9px 38px',
                  borderRadius: '10px',
                  border: '1px solid #D1CBD8',
                  fontSize: '0.88rem',
                  color: '#18151F',
                  backgroundColor: '#FFFFFF',
                  lineHeight: 1.4,
                }}
              />
            </div>
          </div>

          {/* Roster Table */}
          <div style={{ overflowX: 'auto', border: '1px solid #D1CBD8', borderRadius: '10px' }}>
            <table style={{ width: '100%', minWidth: '560px', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ backgroundColor: '#F8F7FA', borderBottom: '1px solid #D1CBD8' }}>
                  <th style={{ padding: '12px 16px', color: '#18151F', width: '76px' }}>S.No</th>
                  <th style={{ padding: '12px 16px', color: '#18151F' }}>Student Name</th>
                  <th style={{ padding: '12px 16px', color: '#18151F' }}>Register Number</th>
                  <th style={{ padding: '12px 16px', color: '#18151F' }}>Batch</th>
                </tr>
              </thead>
              <tbody>
                {filteredContributors.length > 0 ? (
                  filteredContributors.map((student, index) => (
                    <tr
                      key={student.id}
                      style={{
                        backgroundColor: index % 2 === 0 ? '#FFFFFF' : '#FAF9FC',
                        borderBottom: index === filteredContributors.length - 1 ? 'none' : '1px solid #D1CBD8',
                      }}
                    >
                      <td style={{ padding: '11px 16px', fontWeight: 600, color: '#6B21A8' }}>
                        {String(index + 1).padStart(2, '0')}
                      </td>
                      <td style={{ padding: '11px 16px', fontWeight: 600, color: '#18151F' }}>{student.name}</td>
                      <td style={{ padding: '11px 16px', fontFamily: 'monospace', color: '#55515D' }}>{student.regNo}</td>
                      <td style={{ padding: '11px 16px' }}>
                        <span className="tag-pill tag-pill-purple">{student.batch} Batch</span>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={4} style={{ padding: '32px', textAlign: 'center', color: '#55515D' }}>
                      No student contributors found matching &ldquo;{searchQuery}&rdquo;.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>

          <div
            style={{
              marginTop: '14px',
              display: 'flex',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: '8px',
              fontSize: '0.84rem',
              color: '#55515D',
            }}
          >
            <span>
              Showing <strong style={{ color: '#18151F' }}>{filteredContributors.length}</strong> of{' '}
              <strong style={{ color: '#18151F' }}>{allContributors.length}</strong> contributors
            </span>
            <span style={{ color: '#6B21A8', fontWeight: 600 }}>
              EASC Cyber Security Student Contributors Roster
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
