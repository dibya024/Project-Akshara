import { useEffect, useMemo, useState } from "react";
import {
  File,
  FileText,
  Grid2X2,
  Image,
  List,
  Search,
  Video,
} from "lucide-react";

import { fetchContacts } from "../api/contacts";
import "../CSS/commonCSS/mediaFiles.css";

const categories = ["All files", "Images", "Videos", "Documents", "Others"];

const fileIcons = {
  image: Image,
  video: Video,
  document: FileText,
  other: File,
};

const formatBytes = (bytes) => {
  if (!Number.isFinite(bytes) || bytes <= 0) return "0 B";

  const units = ["B", "KB", "MB", "GB", "TB"];
  const unitIndex = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1,
  );
  const value = bytes / 1024 ** unitIndex;

  return `${value >= 10 || unitIndex === 0 ? value.toFixed(0) : value.toFixed(1)} ${units[unitIndex]}`;
};

const parseFileSize = (file) => {
  const numericSize = Number(file.sizeBytes ?? file.bytes ?? file.size);
  if (Number.isFinite(numericSize) && numericSize >= 0) return numericSize;

  const match = String(file.size ?? "").trim().match(/^([\d.]+)\s*(B|KB|MB|GB|TB)?$/i);
  if (!match) return 0;

  const factors = {
    B: 1,
    KB: 1024,
    MB: 1024 ** 2,
    GB: 1024 ** 3,
    TB: 1024 ** 4,
  };
  return Number(match[1]) * (factors[match[2]?.toUpperCase()] ?? 1);
};

const getFileKind = (file) => {
  const mimeType = String(file.mimeType ?? file.type ?? "").toLowerCase();
  const name = String(file.name ?? file.filename ?? "").toLowerCase();

  if (mimeType.startsWith("image/") || /\.(png|jpe?g|gif|webp|svg|bmp|avif)$/.test(name)) {
    return "image";
  }
  if (mimeType.startsWith("video/") || /\.(mp4|mov|avi|mkv|webm|mpeg|m4v)$/.test(name)) {
    return "video";
  }
  if (
    mimeType.startsWith("text/")
    || mimeType === "application/pdf"
    || /\.(pdf|doc|docx|xls|xlsx|ppt|pptx|txt|csv|rtf)$/.test(name)
  ) {
    return "document";
  }
  return "other";
};

const normalizeFile = (file, index) => {
  const kind = getFileKind(file);
  const category =
    kind === "image"
      ? "Images"
      : kind === "video"
        ? "Videos"
        : kind === "document"
          ? "Documents"
          : "Others";
  const name = String(file.name ?? file.filename ?? file.title ?? `Shared file ${index + 1}`);
  const dateValue = file.date ?? file.createdAt ?? file.uploadedAt ?? file.updatedAt;
  const date = dateValue ? new Date(dateValue) : null;
  const sizeBytes = parseFileSize(file);
  const url = file.url ?? file.src ?? file.downloadUrl ?? file.href ?? "";

  return {
    id: file.id ?? file._id ?? `${name}-${index}`,
    name,
    category,
    sizeBytes,
    size: formatBytes(sizeBytes),
    date:
      date && !Number.isNaN(date.getTime())
        ? date.toLocaleDateString(undefined, {
            month: "short",
            day: "numeric",
            year: "numeric",
          })
        : "Date unavailable",
    dateTime:
      date && !Number.isNaN(date.getTime()) ? date.toISOString() : undefined,
    kind,
    color:
      kind === "image"
        ? "cyan"
        : kind === "video"
          ? "violet"
          : kind === "document"
            ? "orange"
            : "green",
    url,
  };
};

const MediaAndFiles = ({
  files: providedFiles,
  mediaFiles,
  storedFiles,
  loading: providedLoading,
  error: providedError,
  storageLimitBytes,
}) => {
  const [fetchedFiles, setFetchedFiles] = useState([]);
  const [isLoading, setIsLoading] = useState(
    providedFiles == null && storedFiles == null && mediaFiles == null,
  );
  const [loadError, setLoadError] = useState("");
  const [activeCategory, setActiveCategory] = useState("All files");
  const [search, setSearch] = useState("");
  const [view, setView] = useState("grid");

  useEffect(() => {
    const suppliedFiles = providedFiles ?? mediaFiles ?? storedFiles;
    if (suppliedFiles != null) {
      setFetchedFiles(Array.isArray(suppliedFiles) ? suppliedFiles : []);
      setIsLoading(providedLoading === true);
      setLoadError(providedError ?? "");
      return;
    }

    let active = true;
    setIsLoading(true);
    setLoadError("");

    fetchContacts()
      .then((contacts) => {
        if (!active) return;
        if (!Array.isArray(contacts)) {
          throw new Error("Invalid media response.");
        }

        const sharedFiles = contacts.flatMap((contact) => {
          if (Array.isArray(contact.sharedFiles)) return contact.sharedFiles;
          if (Array.isArray(contact.photosAndFiles)) return contact.photosAndFiles;
          if (Array.isArray(contact.media)) return contact.media;
          return [];
        });
        setFetchedFiles(sharedFiles);
      })
      .catch((error) => {
        if (active) {
          setLoadError(
            error instanceof Error
              ? error.message
              : "Unable to load media and files.",
          );
        }
      })
      .finally(() => {
        if (active) setIsLoading(false);
      });

    return () => {
      active = false;
    };
  }, [providedFiles, mediaFiles, storedFiles, providedLoading, providedError]);

  const files = useMemo(
    () => fetchedFiles.map(normalizeFile),
    [fetchedFiles],
  );

  const visibleFiles = useMemo(() => {
    const query = search.trim().toLowerCase();

    return files.filter((file) => {
      const matchesCategory =
        activeCategory === "All files" || file.category === activeCategory;
      const matchesSearch =
        !query ||
        file.name.toLowerCase().includes(query) ||
        file.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, files, search]);

  const totalSize = files.reduce((total, file) => total + file.sizeBytes, 0);
  const categorySizes = {
    Images: files
      .filter((file) => file.category === "Images")
      .reduce((total, file) => total + file.sizeBytes, 0),
    Videos: files
      .filter((file) => file.category === "Videos")
      .reduce((total, file) => total + file.sizeBytes, 0),
    Files: files
      .filter(
        (file) =>
          file.category !== "Images" && file.category !== "Videos",
      )
      .reduce((total, file) => total + file.sizeBytes, 0),
  };
  const validStorageLimit =
    Number.isFinite(Number(storageLimitBytes)) && Number(storageLimitBytes) > 0
      ? Number(storageLimitBytes)
      : null;
  const storagePercent = validStorageLimit
    ? Math.min(Math.round((totalSize / validStorageLimit) * 100), 100)
    : null;

  return (
    <section className="media-page">
      <header className="media-header">
        <div>
          <p className="media-eyebrow">Your library</p>
          <h1 className="media-title">Media &amp; Files</h1>
          <p className="media-description">
            A home for the photos, videos, and files you share.
          </p>
        </div>
        <div className="media-total">
          <span className="media-total-icon">
            <File size={18} aria-hidden="true" />
          </span>
          <span>
            <strong>
              {isLoading
                ? "Loading..."
                : `${files.length} ${files.length === 1 ? "file" : "files"}`}
            </strong>
            <small>in your library</small>
          </span>
        </div>
      </header>

      <section className="media-storage-card" aria-label="Storage usage">
        <div className="media-storage-top">
          <div className="media-storage-icon">
            <File size={20} aria-hidden="true" />
          </div>
          <div className="media-storage-copy">
            <h2>Storage</h2>
            <p>Keep track of your shared files.</p>
          </div>
          <p className="media-storage-amount">
            <strong>{formatBytes(totalSize)}</strong>
            {validStorageLimit ? (
              <span> of {formatBytes(validStorageLimit)} used</span>
            ) : (
              <span> used</span>
            )}
          </p>
        </div>
        {storagePercent != null && (
          <div
            className="media-storage-progress"
            role="progressbar"
            aria-label="Storage used"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={storagePercent}
          >
            <span style={{ width: `${storagePercent}%` }} />
          </div>
        )}
        <div className="media-storage-legend">
          <span>
            <i className="media-legend-images" /> Images · {formatBytes(categorySizes.Images)}
          </span>
          <span>
            <i className="media-legend-videos" /> Videos · {formatBytes(categorySizes.Videos)}
          </span>
          <span>
            <i className="media-legend-files" /> Files · {formatBytes(categorySizes.Files)}
          </span>
          {validStorageLimit && (
            <span className="media-storage-free">
              {formatBytes(Math.max(validStorageLimit - totalSize, 0))} available
            </span>
          )}
        </div>
      </section>

      <section className="media-library">
        <div className="media-library-heading">
          <div>
            <h2>Your files</h2>
            <p>Browse everything you have shared.</p>
          </div>
          <label className="media-search">
            <Search size={17} aria-hidden="true" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search files"
              aria-label="Search files"
            />
          </label>
        </div>

        <div className="media-toolbar">
          <div className="media-category-list" aria-label="Filter by file type">
            {categories.map((category) => (
              <button
                type="button"
                key={category}
                className={`media-category ${
                  activeCategory === category ? "is-active" : ""
                }`}
                aria-pressed={activeCategory === category}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="media-view-switch" role="group" aria-label="File layout">
            <button
              type="button"
              className={view === "grid" ? "is-active" : ""}
              aria-label="Grid view"
              aria-pressed={view === "grid"}
              onClick={() => setView("grid")}
            >
              <Grid2X2 size={17} aria-hidden="true" />
            </button>
            <button
              type="button"
              className={view === "list" ? "is-active" : ""}
              aria-label="List view"
              aria-pressed={view === "list"}
              onClick={() => setView("list")}
            >
              <List size={18} aria-hidden="true" />
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="media-empty-state" role="status">
            <span><Search size={22} aria-hidden="true" /></span>
            <h3>Loading files</h3>
          </div>
        ) : loadError ? (
          <div className="media-empty-state" role="alert">
            <span><Search size={22} aria-hidden="true" /></span>
            <h3>Files unavailable</h3>
            <p>{loadError}</p>
          </div>
        ) : visibleFiles.length > 0 ? (
          <div className={`media-file-grid ${view === "list" ? "is-list" : ""}`}>
            {visibleFiles.map((file) => {
              const Icon = fileIcons[file.kind];

              return (
                <article className="media-file-card" key={file.id}>
                  {file.url ? (
                    <a
                      className={`media-file-preview is-${file.color}`}
                      href={file.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${file.name}`}
                    >
                      <span className="media-preview-icon">
                        <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
                      </span>
                      <span className="media-file-type">{file.category}</span>
                    </a>
                  ) : (
                    <div className={`media-file-preview is-${file.color}`}>
                      <span className="media-preview-icon">
                        <Icon size={28} strokeWidth={1.6} aria-hidden="true" />
                      </span>
                      <span className="media-file-type">{file.category}</span>
                    </div>
                  )}
                  <div className="media-file-info">
                    <div className="media-file-name-wrap">
                      <h3 title={file.name}>{file.name}</h3>
                      <p>{file.size}</p>
                    </div>
                    <time dateTime={file.dateTime}>{file.date}</time>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="media-empty-state">
            <span><Search size={22} aria-hidden="true" /></span>
            <h3>{search || activeCategory !== "All files" ? "No files found" : "No media or files yet"}</h3>
            <p>
              {search || activeCategory !== "All files"
                ? "Try a different search or choose another file category."
                : "Shared photos and files will appear here."}
            </p>
          </div>
        )}
      </section>
    </section>
  );
};

export default MediaAndFiles;
