// Public Gateway aggregates from https://tritonai.ucsd.edu/developer-apis/index.html#gateway-usage.
// January–November 2026; November source reviewed December 2, 2026.
// Keep exact counts for geometry; round only presentation labels.
const monthly = [
  {
    "month": "2026-01",
    "label": "January",
    "selfHostedTokens": 43823578111,
    "cloudTokens": 461275717
  },
  {
    "month": "2026-02",
    "label": "February",
    "selfHostedTokens": 48256624512,
    "cloudTokens": 707140348
  },
  {
    "month": "2026-03",
    "label": "March",
    "selfHostedTokens": 43712369023,
    "cloudTokens": 1047427888
  },
  {
    "month": "2026-04",
    "label": "April",
    "selfHostedTokens": 48662696509,
    "cloudTokens": 1402041712
  },
  {
    "month": "2026-05",
    "label": "May",
    "selfHostedTokens": 42809512637,
    "cloudTokens": 5283859803
  },
  {
    "month": "2026-06",
    "label": "June",
    "selfHostedTokens": 68314520505,
    "cloudTokens": 4877858185
  },
  {
    "month": "2026-07",
    "label": "July",
    "selfHostedTokens": 61460517438,
    "cloudTokens": 5614002890
  },
  {
    "month": "2026-08",
    "label": "August",
    "selfHostedTokens": 64536316586,
    "cloudTokens": 14325943611
  },
  {
    "month": "2026-09",
    "label": "September",
    "selfHostedTokens": 55691559415,
    "cloudTokens": 16040063953
  },
  {
    "month": "2026-10",
    "label": "October",
    "selfHostedTokens": 58970967701,
    "cloudTokens": 12327787313
  },
  {
    "month": "2026-11",
    "label": "November",
    "selfHostedTokens": 129416732360,
    "cloudTokens": 23776435525
  }
];

const billions = (tokens) => (tokens / 1e9).toFixed(1);

export const gatewayUsageDashboard = {
  type: 'content',
  layout: 'data-dashboard',
  compact: true,
  title: 'TritonAI LLM Gateway Usage',
  subtitle: 'Aggregate API activity across UC San Diego, January 1–November 30, 2026. No user-level records.',
  backgroundColor: '#F5F0E6',
  dashboardSections: [
    {
      type: 'metric-grid',
      variant: 'strip',
      items: [
        { value: '751.5B', label: 'Tokens processed', icon: 'Database', color: '#00629B' },
        { value: '173.2M', label: 'API request records', icon: 'BarChart3', color: '#00C6D7' },
        { value: '88.6%', label: 'Tokens on self-hosted and internal routes', icon: 'Server', color: '#6E963B' },
        { value: '153.2B', label: 'Tokens in November', icon: 'TrendingUp', color: '#FC8900' }
      ]
    },
    {
      type: 'stacked-columns',
      sectionTitle: 'Monthly token volume · billions, 2026',
      series: [
        { key: 'selfHosted', label: 'Self-hosted and internal', color: '#00629B' },
        { key: 'cloud', label: 'Cloud', color: '#FFCD00' }
      ],
      items: monthly.map((row) => ({
        label: `${row.label.slice(0, 3)} 2026`,
        selfHosted: row.selfHostedTokens / 1e9,
        cloud: row.cloudTokens / 1e9,
        displayValue: `${billions(row.selfHostedTokens + row.cloudTokens)}B`,
        annotation: `${billions(row.selfHostedTokens)}B / ${billions(row.cloudTokens)}B cloud`,
        highlight: row.month === '2026-11'
      })),
      caption: 'November volume rose 115% from October, reaching the highest monthly total this year.'
    },
    {
      type: 'stat-callouts',
      compact: true,
      items: [
        {
          icon: 'Server',
          stat: 'November route mix',
          detail: '129.4B tokens on self-hosted and internal routes and 23.8B on cloud routes.',
          color: '#00629B'
        },
        {
          icon: 'CheckCircle',
          stat: 'How to read these numbers',
          detail: 'Gateway-recorded input plus output tokens. Request records include successful and failed calls.',
          color: '#6E963B'
        }
      ]
    }
  ],
  sourceUrl: 'https://tritonai.ucsd.edu/developer-apis/index.html#gateway-usage',
  claimNote: 'Source: TritonAI Gateway usage · Jan–Nov 2026 · source reviewed Dec 2, 2026',
  speakerNotes: 'The gateway recorded 751,519,231,742 tokens and 173,227,645 requests from January through November. November accounted for 153,193,167,885 tokens and 6,396,160 requests across 30 days. The hosting report classified 129,416,732,059 tokens as self-hosted and 23,776,435,525 as cloud. The chart groups the remaining 301 unclassified tokens with internal routes, consistent with earlier months. The 88.6% year-to-date share covers self-hosted and internal routes. Requests include successful and failed calls. Tokens include recorded input and output without adding cache fields separately. These figures measure shared gateway traffic across applications. Source reviewed December 2, 2026.'
};

export const gatewayMonthly = monthly;
