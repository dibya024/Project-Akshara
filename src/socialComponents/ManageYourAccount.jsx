import React, { useEffect, useState } from "react";
import {
  BarChart3,
  Eye,
  FileText,
  Heart,
  Repeat2,
  Share2,
  UserRound,
  Users,
} from "lucide-react";

import { fetchTotalPostViews } from "../api/SocialPosts";

import "../CSS/socialCSS/manageYourAccount.css";

const analysisCharts = [
  { id: "views", label: "Views over time", Icon: Eye },
  { id: "subscribers", label: "Subscribers over time", Icon: Users },
];

const ManageYourAccount = ({ loginUser }) => {
  const [totalViews, setTotalViews] = useState(null);
  const [viewsError, setviewsError] = useState("");

  const displayName = loginUser?.name?.trim() || "Community member";

  useEffect(() => {
    let active = true;

    fetchTotalPostViews()
      .then((result) => {
        if (active) setTotalViews(result.totalViews);
      })
      .catch((error) => {
        if (active) {
          setviewsError(
            error instanceof Error
              ? error.message
              : "Unable to load total views count",
          );
        }
      });
    return () => {
      active = false;
    };
  }, []);

  const totalMetrics = [
    { label: "Views", Icon: Eye, stats: totalViews },
    { label: "Likes", Icon: Heart, stats: "-" },
    { label: "Shares", Icon: Share2, stats: "-" },
    { label: "Reshares", Icon: Repeat2, stats: "-" },
    { label: "Subscribers", Icon: Users, stats: "-" },
  ];

  return (
    <section className="manage-account" aria-labelledby="manage-account-title">
      <header className="manage-account__hero">
        <div className="manage-account__hero-copy">
          <p className="manage-account__eyebrow">Social workspace</p>
          <h1 id="manage-account-title">Manage your account</h1>
          <p>Review how your posts are reaching and engaging your community.</p>
        </div>
        <div className="manage-account__summary" aria-label="Account overview">
          <span className="manage-account__summary-icon">
            <UserRound size={19} aria-hidden="true" />
          </span>
          <span className="manage-account__summary-copy">
            <strong>{displayName}</strong>
            <small>Your social account</small>
          </span>
        </div>
      </header>

      <section
        className="manage-account__panel manage-account__overview"
        aria-labelledby="manage-account-overview-title"
      >
        <div className="manage-account__panel-heading">
          <div>
            <p className="manage-account__eyebrow">At a glance</p>
            <h2 id="manage-account-overview-title">Total statistics</h2>
            <p>Combined performance across your posts.</p>
          </div>
          <span className="manage-account__heading-icon">
            <BarChart3 size={19} aria-hidden="true" />
          </span>
        </div>

        <div className="manage-account__stat-grid">
          {totalMetrics.map(({ label, Icon, stats }) => (
            <article className="manage-account__stat" key={label}>
              <span className="manage-account__stat-icon">
                <Icon size={18} aria-hidden="true" />
              </span>
              <span className="manage-account__stat-copy">
                <span>{label}</span>
                <strong aria-label={`${label}: not available`}>{stats}</strong>
              </span>
            </article>
          ))}
        </div>
      </section>

      <section
        className="manage-account__panel manage-account__analysis"
        aria-labelledby="manage-account-analysis-title"
      >
        <div className="manage-account__panel-heading">
          <div>
            <p className="manage-account__eyebrow">Trends</p>
            <h2 id="manage-account-analysis-title">Analysis</h2>
            <p>Track how views and subscribers change over time.</p>
          </div>
          <span className="manage-account__heading-icon">
            <BarChart3 size={19} aria-hidden="true" />
          </span>
        </div>

        <div className="manage-account__chart-grid">
          {analysisCharts.map(({ id, label, Icon }) => (
            <article className="manage-account__chart-card" key={id}>
              <div className="manage-account__chart-heading">
                <span
                  className={`manage-account__chart-icon manage-account__chart-icon--${id}`}
                >
                  <Icon size={17} aria-hidden="true" />
                </span>
                <h3>{label}</h3>
              </div>
              <div
                className="manage-account__chart-plot"
                role="img"
                aria-label={`${label}: time-based analytics are not available yet`}
              >
                <span className="manage-account__chart-y-label">Count</span>
                <div className="manage-account__chart-area">
                  <span className="manage-account__chart-empty">
                    No time-series data yet
                  </span>
                </div>
              </div>
              <div className="manage-account__chart-x-axis">
                <span>Time</span>
                <span aria-hidden="true">Earlier</span>
                <span aria-hidden="true">Later</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section
        className="manage-account__panel manage-account__post-panel"
        aria-labelledby="manage-account-posts-title"
      >
        <div className="manage-account__panel-heading">
          <div>
            <p className="manage-account__eyebrow">Post performance</p>
            <h2 id="manage-account-posts-title">Per-post statistics</h2>
            <p>Compare views and engagement on each post.</p>
          </div>
          <span className="manage-account__heading-icon">
            <FileText size={19} aria-hidden="true" />
          </span>
        </div>

        <div className="manage-account__table-wrap">
          <table className="manage-account__table">
            <thead>
              <tr>
                <th scope="col">Post</th>
                {totalMetrics.map(({ label, Icon }) => (
                  <th scope="col" key={label}>
                    <Icon size={15} aria-hidden="true" />
                    <span>{label}</span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td colSpan={totalMetrics.length + 1}>
                  <div className="manage-account__post-empty">
                    <span className="manage-account__empty-icon">
                      <BarChart3 size={20} aria-hidden="true" />
                    </span>
                    <h3>Post statistics aren’t available yet</h3>
                    <p>
                      Per-post views, likes, shares, reshares, and subscribers
                      will appear here when the statistics are available.
                    </p>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </section>
  );
};

export default ManageYourAccount;
