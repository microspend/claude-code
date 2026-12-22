<!-- Generated from MicroSpend's own copy. Don't edit. -->

# What `estimate_change` returns, in plain words

## Status

| Status | What it means |
| --- | --- |
| `ok` | There is a range. |
| `being_rechecked` | A price behind this is being re-checked, so there is no figure right now. |
| `not_priced` | MicroSpend has no dated price for this yet, so there is no figure. |
| `over_largest_tier` | This goes past Vercel's largest Flat Rate CDN tier. Vercel then charges per unit from the next billing cycle, so there is no figure here. |

## Assumptions

| Key | Say |
| --- | --- |
| `traffic_is_a_guess` | MicroSpend can't see your traffic. It priced the figures you gave. |
| `plan_is_pro` | This is for the Pro plan. Vercel Hobby and Supabase Free limit usage instead of charging for more. |
| `region_unknown` | Vercel's prices depend on the region. The low end uses the cheapest region and the high end the dearest. |
| `credit_unknown` | Vercel Pro's monthly credit pays for usage first. The low end assumes all of it is still unused, the high end none. |
| `spend_cap_on` | Supabase's spend cap is on, so extra usage isn't charged. The limit is what the plan includes. |
| `spend_cap_unknown` | You didn't say whether Supabase's spend cap is on. The range assumes it's off. With it on, nothing is added to the bill. |
| `service_may_be_restricted` | With the spend cap on, Supabase can restrict the service once usage passes what the plan includes. |
| `billed_in_packages` | Supabase sells image transformations in packages of 1,000 images. The high end counts a started package as a whole one. |
| `flat_rate_on` | Flat Rate CDN is on. If usage passes a tier, Vercel moves you up at the start of the next billing cycle, but not for an occasional spike. That is why the low end is zero. |
| `flat_rate_unknown` | You didn't say whether Flat Rate CDN is on, so the range covers both. Vercel's Billing settings show it. |
| `other_cdn_limit_unchecked` | A Flat Rate tier limits both requests and data. This checked only one of them. |
| `memory_is_shared` | One Vercel instance can serve several calls at once, so the memory part can be lower than shown. |
| `requests_not_included` | Each of these calls also counts as a Vercel CDN request. That isn't in this figure, and it can add to the bill. |
| `schedule_requests_unknown` | Vercel's docs don't say whether a scheduled call counts as a CDN request, so requests aren't in this figure. |

## Charges (`parts` and `alsoMoves`)

| ID | In plain words |
| --- | --- |
| `supabase.egress` | Supabase egress (data sent out) |
| `supabase.egress.cached` | Supabase cached egress |
| `supabase.storage_size` | Supabase file storage |
| `supabase.storage_image_transformations` | Supabase image transformations |
| `vercel.fast_data_transfer` | Vercel data transfer |
| `vercel.cdn_requests` | Vercel CDN requests |
| `vercel.function_invocations` | Vercel function calls |
| `vercel.fluid_active_cpu` | Vercel processor time |
| `vercel.fluid_provisioned_memory` | Vercel function memory |
