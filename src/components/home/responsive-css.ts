// Included in the server document so the first paint uses the correct breakpoint.
export const responsiveCss = `
#home-top { padding-top: 8px; padding-bottom: 8px; align-items: flex-start; }
#home-top-links { display: none; align-self: stretch; align-items: flex-start; flex-direction: column; padding-top: 8px; }
#home-top-links-open { display: flex; align-self: stretch; align-items: flex-start; flex-direction: column; padding-top: 8px; }
[id^='home-product-'] { width: 50% !important; }
@media (min-width: 576px) {
  #invoice-header { flex-direction: row; justify-content: space-between; }
  #home-top { padding-top: 0; padding-bottom: 0; align-items: stretch; }
  #home-nav-toggle { display: none; }
  #home-top-links, #home-top-links-open { display: flex; flex-direction: row; align-items: center; padding-top: 0; }
}
@media (min-width: 768px) {
  #checkout-layout { flex-direction: row; align-items: flex-start; }
  #checkout-main { flex: 2; }
  #checkout-summary { flex: 1; }
  #dashboard-layout, #dashboard-details { flex-direction: row; align-items: flex-start; }
  #dashboard-sidebar { flex: 1; }
  #dashboard-order { flex: 3; }
  #product-detail-card { flex-direction: row; }
  #product-detail-gallery, #product-detail-info { flex: 1; }
  #product-detail-info { border-top-width: 0; border-left-width: 1px; }
  #product-detail-reviews { width: 75%; }
  #store-layout { flex-direction: row; align-items: flex-start; }
  #store-filters { flex: 1; }
  #store-results { flex: 3; }
  [id^='store-product-'] { width: 33.333% !important; }
  #signin-footer-content { flex-direction: row; justify-content: space-between; }
  [id^='home-product-'] { width: 25% !important; }
  #home-footer-content { flex-direction: row; align-items: center; justify-content: space-between; }
  #home-footer-contact { flex: 1; text-align: center; }
}
@media (min-width: 992px) {
  #cart-layout { flex-direction: row; align-items: flex-start; }
  #cart-items { flex: 3; }
  #cart-summary { flex: 1; }
  #home-main { flex-direction: row; align-items: center; gap: 20px; }
  #home-brand-row { justify-content: flex-start; gap: 30px; }
  #home-content-row { flex: 1; flex-wrap: nowrap; }
}
`;
