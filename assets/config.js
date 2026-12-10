/* Standalone configuration for project 57 */
const APP_CONFIG = {
  "id": 57,
  "slug": "cloud-security-drift-detection-platform",
  "title": "Cloud Security Drift Detection Platform",
  "kind": "text",
  "level": "Advanced",
  "summary": "Client-side inspection of user-supplied configuration or log text using explainable rules.",
  "terms": [
    "IAM role change",
    "Public ingress",
    "Missing encryption",
    "Security logging",
    "Resource tags",
    "Backup policy",
    "Storage access",
    "Configuration baseline"
  ],
  "audience": "Small business owners, security teams, risk analysts, and MBA cybersecurity students",
  "records": [
    {
      "id": "SAMPLE-57-01",
      "name": "IAM role change",
      "likelihood": 4,
      "impact": 3,
      "exposure": 4,
      "cost": 850,
      "benefit": 2600,
      "status": "Open",
      "owner": "Operations",
      "confidence": 0.65
    },
    {
      "id": "SAMPLE-57-02",
      "name": "Public ingress",
      "likelihood": 3,
      "impact": 4,
      "exposure": 5,
      "cost": 1200,
      "benefit": 1700,
      "status": "In progress",
      "owner": "IT",
      "confidence": 0.72
    },
    {
      "id": "SAMPLE-57-03",
      "name": "Missing encryption",
      "likelihood": 5,
      "impact": 4,
      "exposure": 4,
      "cost": 2000,
      "benefit": 5500,
      "status": "Review",
      "owner": "Leadership",
      "confidence": 0.81
    },
    {
      "id": "SAMPLE-57-04",
      "name": "Security logging",
      "likelihood": 2,
      "impact": 5,
      "exposure": 3,
      "cost": 450,
      "benefit": 4700,
      "status": "Closed",
      "owner": "Risk",
      "confidence": 0.55
    },
    {
      "id": "SAMPLE-57-05",
      "name": "Resource tags",
      "likelihood": 4,
      "impact": 5,
      "exposure": 4,
      "cost": 1350,
      "benefit": 3800,
      "status": "Open",
      "owner": "Operations",
      "confidence": 0.42
    },
    {
      "id": "SAMPLE-57-06",
      "name": "Backup policy",
      "likelihood": 3,
      "impact": 4,
      "exposure": 5,
      "cost": 650,
      "benefit": 1400,
      "status": "In progress",
      "owner": "IT",
      "confidence": 0.92
    },
    {
      "id": "SAMPLE-57-07",
      "name": "Storage access",
      "likelihood": 5,
      "impact": 2,
      "exposure": 4,
      "cost": 2100,
      "benefit": 3200,
      "status": "Review",
      "owner": "Leadership",
      "confidence": 0.77
    },
    {
      "id": "SAMPLE-57-08",
      "name": "Configuration baseline",
      "likelihood": 2,
      "impact": 3,
      "exposure": 3,
      "cost": 400,
      "benefit": 2300,
      "status": "Closed",
      "owner": "Risk",
      "confidence": 0.35
    }
  ],
  "sources": [
    {
      "name": "NIST Cybersecurity Framework 2.0",
      "url": "https://www.nist.gov/cyberframework"
    },
    {
      "name": "CISA Cybersecurity Resources for Small Businesses",
      "url": "https://www.cisa.gov/audiences/small-and-medium-businesses"
    },
    {
      "name": "OWASP Project Resources",
      "url": "https://owasp.org/projects/"
    }
  ]
};
if (typeof window !== "undefined") window.APP_CONFIG = APP_CONFIG;
if (typeof module !== "undefined" && module.exports) module.exports = APP_CONFIG;
