import omnidriveLogo from '../assets/Uploads/omnidrive-logo.svg';

/**
 * Crisp, Retina-ready macOS window preview of OmniDrive's Unified Cloud Filesystem.
 * Uses Apple semantic surfaces so it looks native in both Light and Dark mode.
 */
function OmniDrivePreview({ compact = false }) {
  const drives = [
    { name: 'Google Drive · Work', used: '11.4 GB', total: '15 GB', pct: 76, color: '#0071E3' },
    { name: 'Google Drive · Personal', used: '4.2 GB', total: '15 GB', pct: 28, color: '#30D158' },
    { name: 'Google Drive · Archive', used: '8.9 GB', total: '15 GB', pct: 59, color: '#FF9F0A' },
  ];

  const files = [
    { name: 'architecture-spec.md', mount: 'Personal', size: '18 KB', badge: 'Monaco' },
    { name: 'quarterly-dataset.parquet', mount: 'Work', size: '412 MB', badge: 'SSE Stream' },
    { name: 'product-demo-4k.mp4', mount: 'Archive', size: '1.2 GB', badge: 'Range 206' },
  ];

  return (
    <div
      className={`w-full h-full flex items-center justify-center overflow-hidden select-none ${
        compact ? 'p-4' : 'p-5 sm:p-8'
      }`}
      style={{
        background:
          'radial-gradient(120% 100% at 15% 0%, rgba(0, 113, 227, 0.16) 0%, rgba(48, 209, 88, 0.08) 52%, transparent 100%), var(--bg-tertiary)',
      }}
    >
      <div
        className="w-full max-w-[540px] rounded-2xl overflow-hidden"
        style={{
          backgroundColor: 'var(--bg-elevated)',
          border: '1px solid var(--separator-strong)',
          boxShadow: '0 20px 50px rgba(0, 0, 0, 0.16)',
        }}
      >
        {/* macOS Window Chrome */}
        <div
          className="flex items-center justify-between px-4 py-2.5"
          style={{ borderBottom: '1px solid var(--separator)' }}
        >
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F57]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#FEBC2E]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#28C840]" />
          </div>
          <div className="flex items-center gap-2">
            <img src={omnidriveLogo} alt="" className="w-4 h-4" />
            <span
              className="text-xs font-medium apple-mono"
              style={{ color: 'var(--label-secondary)' }}
            >
              omnidrive://root/
            </span>
          </div>
          <span
            className="text-[11px] font-medium px-2 py-0.5 rounded-full apple-mono"
            style={{
              backgroundColor: 'var(--apple-blue-tint)',
              color: 'var(--apple-blue)',
            }}
          >
            most_free
          </span>
        </div>

        {/* Unified Storage Pool */}
        <div className={`${compact ? 'p-3.5 space-y-3' : 'p-4 sm:p-5 space-y-4'}`}>
          <div className="grid grid-cols-3 gap-2.5">
            {drives.map((drive) => (
              <div
                key={drive.name}
                className="rounded-xl p-2.5"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--separator)',
                }}
              >
                <div
                  className="text-[11px] font-medium truncate"
                  style={{ color: 'var(--label-primary)' }}
                >
                  {drive.name.replace('Google Drive · ', '')}
                </div>
                <div
                  className="text-[10px] mt-0.5 apple-mono"
                  style={{ color: 'var(--label-secondary)' }}
                >
                  {drive.used} / {drive.total}
                </div>
                <div
                  className="w-full h-1.5 rounded-full mt-2 overflow-hidden"
                  style={{ backgroundColor: 'var(--bg-tertiary)' }}
                >
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${drive.pct}%`, backgroundColor: drive.color }}
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Virtual Merged Catalog */}
          {!compact && (
            <div
              className="rounded-xl overflow-hidden"
              style={{
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--separator)',
              }}
            >
              {files.map((file, idx) => (
                <div
                  key={file.name}
                  className="flex items-center justify-between px-3.5 py-2 text-xs"
                  style={{
                    borderTop: idx > 0 ? '1px solid var(--separator)' : 'none',
                  }}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{
                        backgroundColor:
                          idx === 0 ? '#30D158' : idx === 1 ? '#0071E3' : '#FF9F0A',
                      }}
                    />
                    <span
                      className="font-medium truncate apple-mono"
                      style={{ color: 'var(--label-primary)' }}
                    >
                      {file.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0 ml-2">
                    <span
                      className="hidden sm:inline text-[11px]"
                      style={{ color: 'var(--label-tertiary)' }}
                    >
                      {file.size}
                    </span>
                    <span
                      className="text-[10px] font-medium px-2 py-0.5 rounded-full"
                      style={{
                        backgroundColor: 'var(--bg-tertiary)',
                        color: 'var(--label-secondary)',
                      }}
                    >
                      {file.badge}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default OmniDrivePreview;
