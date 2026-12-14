export function PaymentIcons() {
  return (
    <div aria-label="Visa, PayPal, Mastercard" style={{ display: 'flex', gap: 8 }}>
      <svg aria-hidden="true" width="36" height="24" viewBox="0 0 36 24"><rect x=".5" y=".5" width="35" height="23" rx="3" fill="#fff" stroke="#bbb" /><text x="18" y="16" textAnchor="middle" fill="#173b87" fontFamily="Arial, sans-serif" fontWeight="bold" fontStyle="italic" fontSize="10">VISA</text></svg>
      <svg aria-hidden="true" width="36" height="24" viewBox="0 0 36 24"><rect x=".5" y=".5" width="35" height="23" rx="3" fill="#fff" stroke="#bbb" /><text x="18" y="15" textAnchor="middle" fill="#1765a9" fontFamily="Arial, sans-serif" fontWeight="bold" fontStyle="italic" fontSize="7">PayPal</text></svg>
      <svg aria-hidden="true" width="36" height="24" viewBox="0 0 36 24"><rect x=".5" y=".5" width="35" height="23" rx="3" fill="#fff" stroke="#bbb" /><circle cx="14" cy="12" r="7" fill="#eb001b" /><circle cx="22" cy="12" r="7" fill="#f79e1b" fillOpacity=".9" /></svg>
    </div>
  );
}
