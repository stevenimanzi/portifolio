import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Document, Page, pdfjs } from 'react-pdf';
import 'react-pdf/dist/Page/AnnotationLayer.css';
import 'react-pdf/dist/Page/TextLayer.css';
import cert1 from '../assets/Certificate/5th Kyu Karate Certificate.pdf';
import cert2 from '../assets/Certificate/ChatGPT as Your Assistant.pdf';
import cert3 from '../assets/Certificate/Critical Thinking in the AI Era.pdf';
import cert4 from '../assets/Certificate/DTP Welcome to the Academy.pdf';
import cert5 from '../assets/Certificate/Data Analysis Fundamentals.pdf';
import cert6 from '../assets/Certificate/Exploratory Data Analysis with Python & GenAI.pdf';
import cert7 from '../assets/Certificate/Google Gemini Academy Certificate.pdf';
import cert8 from '../assets/Certificate/Programming Fundamentals.pdf';
import cert9 from '../assets/Certificate/Generative_AI_Foundations.pdf';

pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString();

const certificatesData = [
  { id: 1, name: 'Google Gemini Academy', file: cert7, type: 'AI Certification', desc: 'Official certification from Google Gemini Academy for mastering AI workflows.' },
  { id: 2, name: 'ChatGPT as Your Assistant', file: cert2, type: 'AI Certification', desc: 'Mastered leveraging ChatGPT for productivity and advanced development tasks.' },
  { id: 3, name: 'Data Analysis Fundamentals', file: cert5, type: 'Data Science', desc: 'Core concepts of data analysis and statistics for driving business decisions.' },
  { id: 4, name: 'EDA with Python & GenAI', file: cert6, type: 'Data & AI', desc: 'Exploratory Data Analysis utilizing Python and Generative AI for deep insights.' },
  { id: 5, name: 'Generative AI Foundations', file: cert9, type: 'AI Certification', desc: 'Comprehensive understanding of Generative AI models, architectures, and real-world applications.' },
  { id: 6, name: 'Critical Thinking in AI Era', file: cert3, type: 'Professional Skill', desc: 'Applying rigorous critical thinking to validate AI-generated solutions.' },
  { id: 7, name: 'Programming Fundamentals', file: cert8, type: 'Software Dev', desc: 'Strong foundation in software engineering principles and architectures.' },
  { id: 8, name: 'DTP Academy', file: cert4, type: 'Academy', desc: 'Digital Transformation Professionals Academy induction and coursework.' },
  { id: 9, name: '5th Kyu Karate', file: cert1, type: 'Martial Arts', desc: 'Discipline, focus, and continuous self-improvement in traditional Karate.' },
];

type CertificateItem = (typeof certificatesData)[number];

function CertificatePreview({ certificate, index, onOpen }: { certificate: CertificateItem; index: number; onOpen: () => void }) {
  const previewRef = useRef<HTMLDivElement>(null);
  const [isNearViewport, setIsNearViewport] = useState(() => typeof IntersectionObserver === 'undefined');

  useEffect(() => {
    const element = previewRef.current;
    if (!element || typeof IntersectionObserver === 'undefined') return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry?.isIntersecting) {
        setIsNearViewport(true);
        observer.disconnect();
      }
    }, { rootMargin: '320px' });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <article className="certificate-card">
      <div className="certificate-preview" ref={previewRef}>
        <span className="certificate-number">{String(index + 1).padStart(2, '0')}</span>
        <div className="certificate-preview-frame">
          {isNearViewport ? (
            <Document
              file={certificate.file}
              suspense={false}
              loading={<span className="certificate-preview-status">Loading preview…</span>}
              error={<span className="certificate-preview-status">Preview unavailable</span>}
              onLoadError={error => console.error(`Unable to load ${certificate.name} preview`, error)}
            >
              <Page pageNumber={1} width={280} renderTextLayer={false} renderAnnotationLayer={false} />
            </Document>
          ) : (
            <span className="certificate-preview-status">Preview loads as you scroll</span>
          )}
        </div>
        <button
          type="button"
          className="certificate-preview-button"
          onClick={onOpen}
          aria-label={`Preview ${certificate.name} certificate`}
        >
          <span className="certificate-preview-hint">Open certificate <span aria-hidden="true">↗</span></span>
        </button>
      </div>

      <div className="certificate-card-content">
        <span className="certificate-type">{certificate.type}</span>
        <h3 className="certificate-name">{certificate.name}</h3>
        <p className="certificate-description">{certificate.desc}</p>
        <button type="button" className="certificate-view-button" onClick={onOpen}>
          View certificate <span aria-hidden="true">→</span>
        </button>
      </div>
    </article>
  );
}

export default function SkillsCertificates() {
  const [activeCertId, setActiveCertId] = useState<number | null>(null);

  return (
    <>
      <div className="certificates-grid">
        {certificatesData.map((certificate, index) => (
          <CertificatePreview
            key={certificate.id}
            certificate={certificate}
            index={index}
            onOpen={() => setActiveCertId(certificate.id)}
          />
        ))}
      </div>

      {activeCertId !== null && (() => {
        const certIndex = certificatesData.findIndex(c => c.id === activeCertId);
        const cert = certificatesData[certIndex];
        if (!cert) return null;
        const hasPrev = certIndex > 0;
        const hasNext = certIndex < certificatesData.length - 1;
        return createPortal(
          <div className="cert-modal-overlay" onClick={() => setActiveCertId(null)}>
            <div
              className="cert-modal"
              role="dialog"
              aria-modal="true"
              aria-labelledby="cert-modal-title"
              onClick={event => event.stopPropagation()}
            >
              <div className="cert-modal-header">
                <div>
                  <h2 className="cert-modal-title" id="cert-modal-title">{cert.name}</h2>
                  <p className="cert-modal-type">{cert.type} · {certIndex + 1} / {certificatesData.length}</p>
                </div>
                <div className="cert-modal-actions">
                  <a href={cert.file} download className="cert-download-btn">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                      <polyline points="7 10 12 15 17 10"></polyline>
                      <line x1="12" y1="15" x2="12" y2="3"></line>
                    </svg>
                    Download
                  </a>
                  <button type="button" className="cert-close-btn" onClick={() => setActiveCertId(null)} aria-label="Close certificate preview">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="18" y1="6" x2="6" y2="18"></line>
                      <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                  </button>
                </div>
              </div>
              <div className="cert-modal-body">
                <button
                  type="button"
                  className={`cert-nav-btn cert-nav-prev ${!hasPrev ? 'disabled' : ''}`}
                  disabled={!hasPrev}
                  onClick={() => { if (hasPrev) setActiveCertId(certificatesData[certIndex - 1].id); }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="15 18 9 12 15 6"></polyline>
                  </svg>
                </button>

                <Document
                  file={cert.file}
                  suspense={false}
                  loading={<div className="cert-loading">Loading certificate…</div>}
                  error={<div className="cert-loading">Certificate preview unavailable.</div>}
                  onLoadError={error => console.error(`Unable to load ${cert.name} certificate`, error)}
                >
                  <Page pageNumber={1} width={800} renderTextLayer={false} renderAnnotationLayer={false} />
                </Document>

                <button
                  type="button"
                  className={`cert-nav-btn cert-nav-next ${!hasNext ? 'disabled' : ''}`}
                  disabled={!hasNext}
                  onClick={() => { if (hasNext) setActiveCertId(certificatesData[certIndex + 1].id); }}
                >
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="9 18 15 12 9 6"></polyline>
                  </svg>
                </button>
              </div>
            </div>
          </div>,
          document.body
        );
      })()}
    </>
  );
}
