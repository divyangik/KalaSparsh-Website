# KalaSparsh — Security guide

## Kya-kya lock hai (supabase/security.sql)

| Cheez          | Rule                                                                                                                                           |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| Default        | anon/authenticated ke saare table privileges pehle hata diye, phir sirf zaroori wapas                                                          |
| Products       | Public sirf `products_public` view padhta hai (**cost_price nahi**). Asli `products` table sirf admin                                          |
| Order items    | Customer `my_order_items` view dekhta hai (**unit_cost nahi**). Asli table sirf admin                                                          |
| Orders         | Customer sirf apne dekhe. Insert/delete kisi ko nahi. Admin sirf `status, payment_status, tracking` badal sakta hai (total/user_id kabhi nahi) |
| Order banana   | Sirf `place_order()` — price/shipping/stock DB se, client ka bheja price ignore. 5 orders/ghanta limit                                         |
| Payment status | Customer `paid` nahi kar sakta. Sirf admin                                                                                                     |
| Profiles       | Apni row. `role`, `email`, `id` API se badle hi nahi ja sakte. Signup metadata se admin nahi ban sakte                                         |
| Returns/refund | Sirf RPC. Customer apna return approve/refund nahi kar sakta. Refund item value se zyada nahi. Double restock nahi                             |
| Settings       | Public ko sirf shipping/return keys. `upi_id` sirf admin                                                                                       |
| Storage        | Public read, **sirf admin upload**, sirf jpg/png/webp, max 2 MB, file listing band                                                             |

## Admin bananaa

Signup karo, phir Supabase SQL Editor mein:
update public.profiles set role = 'admin' where email = 'aap@example.com';

## Deploy order

1. NAYE/staging Supabase project pe `supabase/security.sql` chalao. Phir ek test order + return + cancel try karo.
2. Tests: `supabase/tests/` (apna Postgres pe: 00-stub -> security.sql -> 01-attack-tests). Expected: `FAIL: 0`.
3. Sab theek ho to live pe chalao (pehle backup/export lo).
4. Frontend deploy karo (`public/_headers` = CSP + security headers; Vercel pe `vercel.json` mein copy karo).

## Supabase Dashboard checklist (code se nahi hota)

- [ ] Auth > Email: **Confirm email ON**, min password 8+, leaked-password protection (agar plan mein hai)
- [ ] Auth > URL Configuration: Site URL = aapka domain; Redirect URLs mein sirf aapka domain
- [ ] Auth: Anonymous sign-ins OFF, unused providers OFF
- [ ] Admin account: bahut strong unique password + **MFA (TOTP)**
- [ ] `service_role` key kabhi frontend/GitHub mein nahi (is project mein sirf anon key hai — sahi)
- [ ] Backups / PITR ON
- [ ] Advisors > Security Advisor chalao. `products_public` / `my_order_items` ke liye "Security Definer View" warning AAYEGI — ye jaan-bujh ke hai (cost columns chhupane ke liye)
- [ ] GitHub repo private, aur `.env` / `node_modules` git history se hatao
- [ ] CAPTCHA (Turnstile/hCaptcha): dashboard mein ON karne se PEHLE frontend mein captcha token bhejna padega, warna login/signup toot jayega

## Payment

Abhi koi card/online gateway nahi hai (COD + manual UPI), isliye card data aapke system se kabhi nahi guzarta.

- `payment_status = paid` sirf admin set karta hai. **UPI screenshot pe bharosa mat karo — bank app mein paisa aaya ya nahi dekh ke hi "Paid" karo.**
- Online payment (Razorpay/Cashfree) jodna ho to: order amount DB se, gateway order **Supabase Edge Function** se (secret key sirf Edge secrets mein), "paid" sirf **webhook signature verify** karke. Browser ke "success" callback pe kabhi nahi.

## Jo abhi bhi baaki hai (honest)

- `react-router` v6 ki 2 advisories (SSR/`redirect()` wali) npm audit mein dikhti hain; ye SPA mein use nahi hoti, ?next= redirect alag se lock hai. Poora fix = React Router v7 (major upgrade, alag se).
- Admin account hack = sab kuch. Isiliye strong password + MFA.
- CSP badalne ke baad site ek baar poori check karo (fonts/images/animations).
