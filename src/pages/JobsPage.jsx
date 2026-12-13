import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { applyJob } from '../store/slices/careerSlice';
import { trackListingOpportunity } from '../store/slices/placementSlice';
import { Search, MapPin, DollarSign, Briefcase, Check, ExternalLink, Sparkles, ClipboardList } from 'lucide-react';

export default function JobsPage() {
  const dispatch = useDispatch();
  const { jobs } = useSelector((state) => state.career);
  const { user } = useSelector((state) => state.auth);

  const handleApply = (item) => {
    // Record application in Redux store & sync to Placement Tracker
    dispatch(applyJob(item.id));
    if (!item.applied) {
      dispatch(
        trackListingOpportunity({
          sourceId: item.id,
          company: item.company,
          role: item.role,
          category: 'Job',
          status: 'Applied',
          compensation: item.salary,
          location: item.location,
          portalUrl: item.applyUrl,
          tags: item.tags,
          platform: item.platform || 'Unstop'
        })
      );
    }
    // Redirect directly to Unstop jobs portal
    const targetUrl = item.applyUrl || "https://unstop.com/jobs";
    window.open(targetUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div>
      <div style={{ marginBottom: 28 }}>
        <span className="card-top-label">ENTRY-LEVEL & GRADUATE ROLES</span>
        <h2 style={{ fontSize: '2.2rem', color: 'var(--text-heading)', marginBottom: 8 }}>
          Fresher Job Openings
        </h2>
        <p style={{ color: 'var(--text-secondary)', maxWidth: 650 }}>
          Direct recruitment drives and campus placement vacancies matching verified FuturePath profiles.
          Applications route directly to official listings on <strong>Unstop</strong>.
        </p>
      </div>

      {/* Unstop Direct Portal Banner */}
      <div
        className="content-card"
        style={{
          background: 'linear-gradient(135deg, rgba(124, 58, 237, 0.08) 0%, rgba(109, 40, 217, 0.15) 100%)',
          border: '1.5px solid var(--border-accent)',
          padding: 22,
          marginBottom: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div className="card-icon-bubble" style={{ width: 44, height: 44, backgroundColor: 'var(--bg-accent)', color: '#ffffff' }}>
            <Sparkles size={20} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 2 }}>
              <strong style={{ fontSize: '1.05rem', color: 'var(--text-heading)' }}>
                Apply via Unstop Job Portal
              </strong>
              <span className="badge badge-primary">Unstop Hiring</span>
            </div>
            <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              Explore full-time fresher openings, management trainee tracks, and tech recruitment drives on Unstop.
            </p>
          </div>
        </div>

        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Link
            to="/placement-tracker"
            className="btn btn-secondary"
            style={{ padding: '10px 16px', fontSize: '0.86rem' }}
          >
            <ClipboardList size={15} /> Placement Tracker
          </Link>
          <a
            href="https://unstop.com/jobs"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            style={{ padding: '10px 20px', fontSize: '0.88rem' }}
          >
            Explore All on Unstop <ExternalLink size={15} />
          </a>
        </div>
      </div>

      {/* Jobs List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
        {jobs.map((item) => (
          <div key={item.id} className="content-card" style={{ padding: 24 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 16 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <span className="badge badge-primary">{item.stream}</span>
                  <span className="badge badge-success" style={{ fontSize: '0.68rem' }}>
                    Listed on {item.platform || "Unstop"}
                  </span>
                </div>

                <h3 style={{ fontSize: '1.3rem', color: 'var(--text-heading)', marginBottom: 4 }}>
                  {item.role}
                </h3>
                <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: 12 }}>
                  {item.company}
                </p>

                <div style={{ display: 'flex', gap: 18, flexWrap: 'wrap', fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <MapPin size={14} /> {item.location}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--color-success)', fontWeight: 700 }}>
                    <DollarSign size={14} /> {item.salary}
                  </span>
                  <span style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <Briefcase size={14} /> Experience: {item.experience}
                  </span>
                </div>
              </div>

              <button
                onClick={() => handleApply(item)}
                className={`btn ${item.applied ? 'btn-secondary' : 'btn-primary'}`}
                style={{ minWidth: 165 }}
              >
                {item.applied ? (
                  <>
                    <Check size={16} color="var(--color-success)" /> Applied (Unstop <ExternalLink size={12} />)
                  </>
                ) : (
                  <>
                    Apply on Unstop <ExternalLink size={15} />
                  </>
                )}
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 16, paddingTop: 14, borderTop: '1px solid var(--border-light)' }}>
              {item.tags.map((tag, idx) => (
                <span
                  key={idx}
                  style={{
                    background: 'var(--bg-pill)',
                    color: 'var(--text-heading)',
                    fontSize: '0.75rem',
                    padding: '3px 10px',
                    borderRadius: 'var(--radius-full)',
                    fontWeight: 600
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
