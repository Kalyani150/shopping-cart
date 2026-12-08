export const formatPrice = (amount) =>
  amount.toLocaleString('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  })

// Fallback shown if a remote product image fails to load.
export const fallbackImage = (label) =>
  `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="#e2e8f0"/><text x="50%" y="50%" font-family="sans-serif" font-size="22" fill="#64748b" text-anchor="middle" dominant-baseline="middle">${label}</text></svg>`,
  )}`
